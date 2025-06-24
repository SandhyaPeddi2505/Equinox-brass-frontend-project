import "./react-big-calendar.scss";

import {
  APPOINTMENT_SORTING,
  DATE_CONFIG,
  EVENTINSTANCESTATUS,
  CALENDAR_TIMINGS,
  CALENDER_VIEWS
} from "@config/app-config";
import { Badge, Box, Button, Checkbox, FormControlLabel, FormGroup, Menu, MenuItem, Typography } from "@mui/material";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import React, { lazy, useCallback, useEffect, useMemo, useState } from "react";
import { getResourcesListV2 } from "@redux/slices/universalCalendar.slice";
import { getTimeZoneAbbreviation, getEventDateInISO } from "@utils/date";
import {
  getEventServicesFormatted,
  getTimeDurationFormatted,
  getServiceByEventInstanceId,
  calculateTypographyWidth,
  eventStyleGetter,
  getUnavailableSlots,
  isTimeInSlots,
  getAllEvents,
  getByAvailableSlots
} from "@utils/calender";
import { getFullName, getInitials, getTrainerPrefColors } from "@utils/appointment";
import { isEmpty, orderBy, get as _get } from "lodash";
import { useDispatch, useSelector } from "react-redux";

import AppointmentPopover from "../staff-calendar/calendar/components/appointmentPopover";
import Backdrop from "@components/loader";
import CalendarStyles from "./calendarStyleConstants";
import CommonStyleConstants from "../../components/CommonStyleConstants";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import Popover from "@mui/material/Popover";
import ShowAddEventPopover from "./components/popover/showAddEventPopover";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";
import dayjs from "dayjs";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import flatten from "lodash.flatten";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import leftScroll from "@assets/images/svg/left-scroll-purple.svg";
import { locales } from "@translations";
import moment from "moment";
import paidFlag from "@assets/images/svg/flag-icon-green.svg";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import rightScroll from "@assets/images/svg/right-scroll-purple.svg";
import filterIcon from "@assets/images/svg/filter-icon.svg";
import { showSnackBar } from "@redux/slices/global";
import shuffleIcon from "@assets/images/svg/shuffle-icon.svg";
import sortIconBlue from "@assets/images/svg/sort-icon-blue.svg";
import stretchIcon from "@assets/images/svg/stretch.svg";
import nonStretchIcon from "@assets/images/svg/non-stretch.svg";
import { useLocation, useNavigate } from "react-router-dom";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import { fetchPractitionersAvailability } from "@redux/slices/practitioner.slice";

const FilterDialogTabs = lazy(() => import("./components/filter/filterDialog"));
const CustomFirstFlag = lazy(() => import("./components/customFirstFlag"));
const ClientCancelAppointment = lazy(() => import("./components/dialog/clientCancelAppointment"));
const DragAndDropCalendar = withDragAndDrop(Calendar);
const localizer = momentLocalizer(moment);

const CalenderView = ({
  isAppointmentOpen,
  setAppointmentOpen,
  isOpenSuccessPopup,
  setIsOpenSuccessPopup,
  selectedService,
  setSelectedService,
  successData,
  setSuccessData
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigate = useNavigate();
  const location = useLocation();
  const selectedDate = location?.state?.selectedDate;
  const staffCalendarView = location?.state?.calendarView;
  const [calendarView, setCalendarView] = useState(staffCalendarView || CALENDER_VIEWS.DAY);
  const navigations = useSelector((state) => state.navigationMenus);
  const isPractitionerAvailabilitiesLoading = useSelector((state) => state.practitioner?.loading);
  const loggedinUserId = navigations?.data?.userId;
  const currentUserId = navigations?.data?.practitionerId;
  const [practitionerEvents, setPractitionerEvents] = useState([]);
  const [resourceMap, setResourceMap] = useState([]);
  const [isPopOver, setIsPopOver] = useState(null);
  const [defaultDate, setDefaultDate] = useState(selectedDate || new Date());
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [popOverPosition, setPopOverPosition] = useState({});
  const [selectedEmptySlot, setSelectedEmptySlot] = useState({});
  const [isReschuduled, setIsReschuduled] = useState(false);
  const [isCheckInUpdated, setIsCheckInUpdated] = useState(false);
  const [scrollToLeft, setScrollToLeft] = useState(0);
  const [scrollWidth, setScrollWidth] = useState();
  const [cancelledEvents, setCancelledEvents] = useState([]);
  const [showCancelEventPopup, setShowCancelEventPopup] = useState(false);
  const [cancelEventDialogData, setCancelEventDialogData] = useState([]);
  const [practitionerSelected, setPractitionerSelected] = useState("");
  const [expanded, setExpanded] = useState([]);
  const [rightArrowClick, setRightArrowClick] = useState(0);
  const [createAppointmentAvailableDates, setCreateAppointmentAvailableDates] = useState([]);
  const [selectedPractitionerSlots, setSelectedPractitionerSlots] = useState(null);
  const [isStretchEnable, setIsStretchEnable] = useState(false);
  const [showAllPractitioner, setShowAllPractitioner] = useState(false);

  let selectedSPALocation = {};
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    selectedSPALocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }

  const fetchAvailableSlots = async (date) => {
    setIsLoading(true);
    const practitionerSlotAvailabilities = await dispatch(
      fetchPractitionersAvailability({
        locationId: selectedSPALocation?.locationId,
        startDate: moment(date).format(DATE_CONFIG.YEAR_DATE_FORMAT)
      })
    )
      .unwrap()
      .then((resp) => {
        setPractitionerAvailabilities(resp?.result);
        return resp?.result;
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
    return practitionerSlotAvailabilities;
  };
  const fetchEventsList = async (date) => {
    setIsLoading(true);
    const tempEvents = [];
    const calenderDate = date || defaultDate;
    const params = {
      date: moment(calenderDate).format(DATE_CONFIG.YEAR_DATE_FORMAT),
      locationId: selectedSPALocation?.locationId
    };
    const resp = await dispatch(getResourcesListV2(params))
      .unwrap()
      .then((resp) => {
        return resp;
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
    const practitionerSlotAvailabilities = await fetchAvailableSlots(calenderDate);
    resp?.createAppointmentAvailableDates?.length > 0
      ? setCreateAppointmentAvailableDates(resp?.createAppointmentAvailableDates)
      : setCreateAppointmentAvailableDates([]);
    if (resp?.result?.length) {
      setScrollWidth(resp?.result?.length > 5 ? 1 : 0);
      setScrollToLeft(0);
      setRightArrowClick(0);
      let reso = [];
      const resoIds = [];
      const resoMap = {};
      const tempCancelledEvents = [];
      resp?.result?.forEach((resource) => {
        resource.employees.forEach((employee) => {
          if (!resoMap[employee?.employeeId]) {
            resoMap[employee?.employeeId] = {
              ...employee,
              count:
                resource?.eventInstanceId !== 0 &&
                (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
                  resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN) &&
                resource?.otherAppointmentTypeId === 0
                  ? (resoMap[employee?.employeeId]?.count || 0) + 1
                  : resoMap[employee?.employeeId]?.count,
              fName: employee?.firstName.toLowerCase(),
              lName: employee?.lastName.toLowerCase()
            };
            resoIds.push(employee?.employeeId);
          } else {
            resoMap[employee?.employeeId].count =
              resource?.eventInstanceId !== 0 &&
              (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
                resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN) &&
              resource?.otherAppointmentTypeId === 0
                ? (resoMap[employee?.employeeId]?.count || 0) + 1
                : resoMap[employee?.employeeId]?.count;
          }
        });
        if (
          resource.eventInstanceId !== 0 &&
          (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.LATECANCELWITHPENALTY ||
            resource.eventInstanceStatus === EVENTINSTANCESTATUS.LATECANCELWITHOUTPENALTY)
        ) {
          const tempResourceObj = {
            startTime: resource.startTime,
            start: moment(resource.startTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
            endTime: resource.endTime,
            end: moment(resource.endTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
            eventInstanceId: resource.eventInstanceId,
            locationId: resource.locationId,
            locationName: resource.locationName,
            isRecurring: resource.isRecurring,
            sendReminder: resource?.sendReminder,
            sendConfirmation: resource?.sendConfirmation,
            isRebookEvent: resource?.isRebookEvent || false,
            otherAppointmentTypeId: resource.otherAppointmentTypeId || 0,
            eventInstanceStatus: resource.eventInstanceStatus,
            eventNote: resource?.eventNote || ""
          };
          if (resource?.clients) {
            resource?.clients?.map((client) => {
              tempResourceObj.resourceId = client?.employeeId;
              delete tempResourceObj.employeeId;
              tempCancelledEvents.push(Object.assign(client, tempResourceObj));
            });
          } else {
            tempResourceObj.resourceId = resource?.employees[0]?.employeeId;
            delete tempResourceObj.employeeId;
            tempCancelledEvents.push(tempResourceObj);
          }
        }
        if (
          resource.eventInstanceId !== 0 &&
          (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
            resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN)
        ) {
          const tempResourceObj = {
            startTime: resource.startTime,
            start: moment(resource.startTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
            endTime: resource.endTime,
            end: moment(resource.endTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
            eventInstanceId: resource.eventInstanceId,
            locationId: resource.locationId,
            locationName: resource.locationName,
            isRecurring: resource.isRecurring,
            sendReminder: resource?.sendReminder,
            sendConfirmation: resource?.sendConfirmation,
            isRebookEvent: resource?.isRebookEvent || false,
            otherAppointmentTypeId: resource.otherAppointmentTypeId || 0,
            otherAppointmentName: resource.otherAppointmentName,
            eventNote: resource?.eventNote || ""
          };
          if (resource?.clients) {
            resource?.clients?.map((client) => {
              tempResourceObj.resourceId = client?.employeeId;
              delete tempResourceObj.employeeId;
              tempEvents.push(Object.assign(client, tempResourceObj));
            });
          } else {
            tempResourceObj.resourceId = resource?.employees[0]?.employeeId;
            delete tempResourceObj.employeeId;
            tempEvents.push(tempResourceObj);
          }
        }
      });
      reso = resoIds.map((resoId) => resoMap[resoId]);
      // reso.sort((a, b) => a.firstName.localeCompare(b.firstName));
      const availableSlotEmployeeIds = Array.from(
        new Set(getByAvailableSlots(practitionerSlotAvailabilities).map((item) => item.employeeId))
      );
      const resourceWithAvailability = reso.filter(
        (itemA) =>
          availableSlotEmployeeIds.includes(parseInt(itemA.employeeId)) && itemA.stretchTechnician === isStretchEnable
      );
      setResourceMap(resourceWithAvailability);
      setPractitionerEvents(flatten(tempEvents));
      setCancelledEvents(flatten(tempCancelledEvents));
    } else {
      setPractitionerEvents([]);
      setCancelledEvents([]);
      setResourceMap([]);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (filters) {
      fetchFilteredEvents(filters);
    } else if (defaultDate || isReschuduled) {
      fetchEventsList(defaultDate || isReschuduled);
    }
  }, [isReschuduled, isStretchEnable]);

  const isAppointmentUpdated = () => {
    setIsReschuduled(true);
    fetchEventsList();
    handleClose();
  };

  const isAppointmentCheckedIn = () => {
    setIsCheckInUpdated(true);
  };
  // filter changes
  const [anchorElMenu, setAnchorElMenu] = useState(null);
  const [openFilter, setOpenFilter] = useState(false);

  const idSlotPopover = "simple-popover-slot";
  const [unAvailableDummyEvents, setUnAvailableDummyEvents] = useState([]);
  const [availabilityData, setAvailabilityData] = useState({});
  const [practitionerAvailabilities, setPractitionerAvailabilities] = useState(null);

  const handleSelectSlot = (event) => {
    if (event) {
      const employeeData = availabilityData[Number(event.resourceId)];
      if (calendarView !== CALENDER_VIEWS.WEEK) {
        setSelectedPractitionerSlots(_get(employeeData.availability, "[0].slots"));
      } else {
        const slotsForDate = employeeData?.availability.find(
          (availability) => availability.date === moment(event?.start).format(DATE_CONFIG.YEAR_FORMAT)
        )?.slots;
        setSelectedPractitionerSlots(slotsForDate);
      }
      if (employeeData?.availability?.length) {
        const slotData = employeeData.availability.find((item) =>
          moment(item?.date).isSame(moment(event?.start), "day")
        )?.slots;
        if (slotData?.length) {
          const startTime = moment(event.start).format(DATE_CONFIG.HOUR_MINUTE);
          const endTime = moment(event.end).format(DATE_CONFIG.HOUR_MINUTE);
          if (isTimeInSlots(startTime, slotData) && isTimeInSlots(endTime, slotData)) {
            if (createAppointmentAvailableDates?.length > 0) {
              const doesExist = createAppointmentAvailableDates?.includes(getEventDateInISO(event.start));
              doesExist ? setShowAddEvent(true) : setShowAddEvent(false);
            }
            const position = {
              x: event?.box?.x || event?.bounds?.x,
              y: event?.box?.y || event?.bounds?.y
            };
            setPopOverPosition(position);
            setSelectedEmptySlot(event);
          }
        }
      }
    }
  };
  const handleCloseShowAddEvent = () => {
    setShowAddEvent(false);
  };

  // this event we will be used for drag and drop
  // const moveEvent = useCallback(
  //   ({ event, start, end, resourceId, isAllDay: droppedOnAllDaySlot = false }) => {
  //     const { allDay } = event;
  //     if (!allDay && droppedOnAllDaySlot) {
  //       event.allDay = true;
  //     }

  //     setPractitionerEvents((prev) => {
  //       const existing = prev.find((ev) => ev.id === event.id) ?? {};
  //       const filtered = prev.filter((ev) => ev.id !== event.id);
  //       return [...filtered, { ...existing, start, end, resourceId, allDay }];
  //     });
  //   },
  //   [setPractitionerEvents, copyEvent]
  // );

  const resizeEvent = useCallback(
    ({ event, start, end }) => {
      setPractitionerEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end }];
      });
    },
    [setPractitionerEvents]
  );

  const { views, formats } = useMemo(
    () => ({
      views: {
        month: true,
        day: true,
        week: true
      },
      formats: {
        // the 'date' on each day cell of the 'month' view
        dateFormat: "D",
        // the day of the week header in the 'month' view
        // weekdayFormat: (date, culture, localizer) => localizer.format(date, "dddd", culture),
        // the day header in the 'week' and 'day' (Time Grid) views
        dayFormat: (date, culture, localizer) => localizer.format(date, "dddd", culture),
        // the time in the gutter in the Time Grid views
        timeGutterFormat: (date, culture, localizer) => localizer.format(date, "h A", culture)
      }
    }),
    []
  );

  const handleScrollLeft = () => {
    const element = document.querySelector(".rbc-time-content");
    if (element) {
      element.scrollLeft -= 200;
      setScrollToLeft(element.scrollLeft);
      setScrollWidth(element.scrollWidth - element.clientWidth);
    }
  };

  const handleScrollRight = () => {
    const element = document.querySelector(".rbc-time-content");
    setRightArrowClick((prev) => prev + 1);
    if (element) {
      if (rightArrowClick >= 3) {
        element.scrollLeft += 200;
      } else {
        element.scrollLeft += 205;
      }
      setScrollToLeft(element.scrollLeft);
      setScrollWidth(element.scrollWidth - element.clientWidth);
    }
  };

  const handleCancelAppointment = (resource, cancelled) => {
    const filteredCancelEvent = cancelledEvents?.filter((item) => item.employeeId === resource.employeeId);
    if (filteredCancelEvent.length === 1) {
      navigate("/appointment-details", { state: { selectedEvent: filteredCancelEvent[0] } });
    } else {
      setCancelEventDialogData(filteredCancelEvent);
      setShowCancelEventPopup(true);
      setPractitionerSelected(resource);
    }
  };

  const resourceTitleAccessor = (resource) => {
    // Return a JSX element with the custom resource title component
    return (
      <>
        <Box sx={CalendarStyles().resourceHeader}>
          <Badge
            badgeContent={resource?.count}
            sx={{
              "& .MuiBadge-badge": {
                color: "#fff",
                backgroundColor: getTrainerPrefColors(resource?.gender).secondaryColor,
                lineHeight: 0
              }
            }}
          >
            <Box
              sx={{
                width: "35px",
                height: "35px",
                background: "#fff",
                color: getTrainerPrefColors(resource?.gender).secondaryColor,
                borderRadius: "18px",
                lineHeight: "34px",
                marginLeft: "14px",
                border: `1px solid ${getTrainerPrefColors(resource?.gender).secondaryColor}`
              }}
            >
              {getInitials(`${resource?.firstName} ${resource?.lastName}`)}
            </Box>
          </Badge>

          <Box sx={{ marginLeft: "14px" }}>
            <Typography component="div" sx={CalendarStyles().resourceTitle}>
              {resource?.firstName}
            </Typography>
            <Typography sx={CalendarStyles().resourceSkills}>{resource?.resourceSkill}</Typography>
          </Box>
        </Box>
        {cancelledEvents?.filter((item) => item.employeeId === resource.employeeId)?.length > 0 && (
          <Box sx={CalendarStyles().cancelBarBox} onClick={() => handleCancelAppointment(resource, cancelledEvents)}>
            <Typography component="div" sx={(CalendarStyles().resourceTitle, CalendarStyles().cancelCountText)}>
              {cancelledEvents?.filter((item) => item.employeeId === resource.employeeId)?.length}{" "}
              {locales[language].CANCELLED}
              {/* translation */}
            </Typography>
          </Box>
        )}
      </>
    );
  };

  const CustomEvent = ({ event }) => {
    const service = getServiceByEventInstanceId(event.services, event.eventInstanceId);
    const otherServiceName = !isEmpty(event?.otherAppointmentName) ? event?.otherAppointmentName : "-";
    const widths = calculateTypographyWidth(event.trainerPref);
    return (
      <>
        <Box
        /* For Hover Effect
            // component="div"
            // onMouseOver={(e) => {
            //   setSelectedEvent(event);
            //   setIsPopOver(e.target);
            // }}
          */
        >
          {!event.dummyEvent && (
            <>
              <Box
                component="div"
                sx={
                  event?.isPaid && event?.otherAppointmentTypeId === 0
                    ? CalendarStyles().paidClientDetailsBox
                    : CalendarStyles().clientDetailsBox
                }
              >
                {event?.isCheckedIn && <Box component="div" sx={CalendarStyles().isCheckedInOverlay} />}
                {event?.isPaid && event?.otherAppointmentTypeId === 0 && (
                  <img src={paidFlag} alt="Paid Flag" style={CalendarStyles().paidFlag} />
                )}
                {event?.isFirstAppointment && event?.otherAppointmentTypeId === 0 ? (
                  <Box sx={CalendarStyles().redFlag}>
                    <CustomFirstFlag color={getTrainerPrefColors(event?.trainerPref).secondaryColor} />
                  </Box>
                ) : (
                  ""
                )}
                <Box sx={CalendarStyles().clientNameText}>
                  <Typography
                    component="span"
                    sx={{
                      fontWeight: "600",
                      fontSize: "13px",
                      lineHeight: "18px",
                      paddingTop: "5px",
                      width: {
                        doublelg: widths.doublelg,
                        lg: widths.lg,
                        tripplelg: widths.tripplelg,
                        xxl: widths.xxl,
                        xxxl: widths.xxxl
                      },
                      textIndent: 0,
                      color: getTrainerPrefColors(event?.trainerPref, event.otherAppointmentTypeId).secondaryColor
                    }}
                  >
                    {!event?.otherAppointmentTypeId ? getFullName(event?.firstName, event?.lastName) : otherServiceName}
                  </Typography>
                  {event?.trainerPref && event?.otherAppointmentTypeId === 0 ? (
                    <Typography
                      component="span"
                      sx={CalendarStyles().trainerPrefText}
                      className={sortedData.length > 7 ? "hideTrainerPrefText" : ""}
                    >
                      {event?.trainerPref.replace(/_/g, " ").toLowerCase().toUpperCase()}
                    </Typography>
                  ) : (
                    ""
                  )}
                </Box>
                {event?.otherAppointmentTypeId === 0 && (
                  <>
                    <Typography component="span" sx={CalendarStyles().clientTypeText}>
                      {event?.clientType}
                    </Typography>
                    <Typography sx={CalendarStyles().eventServiceText}>
                      {getEventServicesFormatted(
                        event?.services?.filter((x) => x.eventInstanceId === event.eventInstanceId),
                        language,
                        event?.services?.filter((x) => x.eventInstanceId === event.eventInstanceId)[0]
                          ?.parentServiceName
                      )}
                    </Typography>
                    <Typography sx={CalendarStyles().eventServiceText}>{event?.locationName || ""}</Typography>
                  </>
                )}
                <Typography sx={CalendarStyles().eventDurationText}>
                  {getTimeDurationFormatted(event?.start, event?.end, service?.cleanupTime)}
                </Typography>
                {event?.otherAppointmentTypeId && event?.eventNote ? (
                  <Typography sx={{ ...CalendarStyles().eventDurationText, lineHeight: "normal" }}>
                    Note: {event?.eventNote || ""}
                  </Typography>
                ) : (
                  ""
                )}
                <Typography sx={CalendarStyles().eventServiceText}>
                  {event?.timezone ? getTimeZoneAbbreviation(event?.timezone) : ""}
                </Typography>
              </Box>
              <>
                {" "}
                {event?.isRecurring && event?.otherAppointmentTypeId === 0 && (
                  <Box sx={CalendarStyles().shuffelIcon}>
                    <img style={CalendarStyles().recurringIcon} src={shuffleIcon} />
                  </Box>
                )}
              </>
            </>
          )}
        </Box>
      </>
    );
  };

  const [selectedEvent, setSelectedEvent] = useState({});
  const handleSelectedEvent = (event, e) => {
    setSelectedEvent(event);
    setIsPopOver(e.target);
  };
  const open = Boolean(isPopOver);
  const popOverId = open ? "simple-popover" : undefined;
  const handleClose = () => {
    if (isCheckInUpdated) {
      fetchEventsList();
    }
    setIsPopOver(null);
    setSelectedEvent(null);
    setIsCheckInUpdated(null);
  };
  const handleBeforeDay = () => {
    const lastDate = new Date(moment(defaultDate).add(-1, "days"));
    setDefaultDate(lastDate);
    selectedFilter.date = dayjs(lastDate);
    setSelectedFilter(selectedFilter);
    if (filterApplied) {
      const data = filters;
      data.date = moment(lastDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
      setFilters(data);
      fetchFilteredEvents(data);
    } else fetchEventsList(lastDate);
  };

  const handleNextDay = () => {
    const nextDate = new Date(moment(defaultDate).add(1, "days"));
    setDefaultDate(nextDate);
    selectedFilter.date = dayjs(nextDate);
    setSelectedFilter(selectedFilter);
    if (filterApplied) {
      const data = filters;
      data.date = moment(nextDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
      setFilters(data);
      fetchFilteredEvents(data);
    } else fetchEventsList(nextDate);
  };

  const [dateAnchorEl, setDateAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setDateAnchorEl(event.currentTarget);
  };

  const handleCloseDatePicker = () => {
    setDateAnchorEl(null);
  };

  const openDatePicker = Boolean(dateAnchorEl);
  const idCalendar = openDatePicker ? "simple-popover-date" : undefined;
  const setValue = (val) => {
    const date = new Date(val);
    setDefaultDate(date);
    selectedFilter.date = dayjs(date);
    setSelectedFilter(selectedFilter);
    if (filterApplied) {
      const data = filters;
      data.date = moment(date).format(DATE_CONFIG.YEAR_DATE_FORMAT);
      setFilters(data);
      fetchFilteredEvents(data);
    } else fetchEventsList(date);
    setDateAnchorEl(null);
  };
  const [filteredData, setFilteredData] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const calendarFilter =
    location?.state?.filters && Object.keys(location?.state?.filters)?.length ? location?.state?.filters : null;
  const selectedFilterOptions = location?.state?.selectedFilter;
  const [filters, setFilters] = useState(calendarFilter || null);
  const [filterApplied, setFilterApplied] = useState(Boolean(filters));
  const [selectedFilter, setSelectedFilter] = useState(
    selectedFilterOptions || {
      cust: null,
      date: filters?.date ? dayjs(filters?.date) : dayjs(new Date(defaultDate)),
      service: [],
      genders: [],
      practitioner: []
    }
  );
  const filterData = (req) => {
    setDefaultDate(req.date.$d);
    req.date = moment(req.date.$d).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    setFilters(req);
    fetchFilteredEvents(req);
  };
  function areAllAvailabilitiesEmpty(data) {
    return Object.values(data).every((entry) => Array.isArray(entry.availability) && entry.availability.length === 0);
  }
  useEffect(() => {
    const modifiedData = {};
    if (filteredResources?.length || resourceMap?.length) {
      const resources = filterApplied ? filteredResources : resourceMap;
      resources.forEach((item) => {
        const employeeId = Number(item.employeeId);
        if (
          !practitionerAvailabilities?.length ||
          practitionerAvailabilities.findIndex((e) => e.employeeId === employeeId) === -1
        ) {
          modifiedData[employeeId] = { employeeId, availability: [] };
        } else {
          modifiedData[employeeId] = practitionerAvailabilities.find((e) => e.employeeId === employeeId);
        }
      });
    } else if (currentUserId) {
      const currentUserPractitionerId = Number(currentUserId);
      if (
        !practitionerAvailabilities?.length ||
        practitionerAvailabilities.findIndex((e) => e.employeeId === currentUserPractitionerId) === -1
      ) {
        modifiedData[currentUserPractitionerId] = { employeeId: currentUserPractitionerId, availability: [] };
      } else if (practitionerAvailabilities?.length) {
        modifiedData[currentUserPractitionerId] = practitionerAvailabilities.find(
          (e) => e.employeeId === currentUserPractitionerId
        );
      }
    }
    if (isStretchEnable && areAllAvailabilitiesEmpty(modifiedData)) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].NO_STRETCH_TECHNICIANS_AVAILABLE,
          type: "info"
        })
      );
    }
    setAvailabilityData(modifiedData);
  }, [practitionerAvailabilities, filteredResources, resourceMap, currentUserId]);
  useEffect(() => {
    let unavailableTimeSlots = [];
    if (!isEmpty(availabilityData)) {
      Object.keys(availabilityData).forEach((element) => {
        unavailableTimeSlots.push(...getUnavailableSlots(availabilityData[element], defaultDate));
      });
    }
    if (unavailableTimeSlots?.length) {
      let dummyEvents = [];
      unavailableTimeSlots.forEach((item) => {
        dummyEvents.push({
          resourceId: item.employeeId?.toString(),
          employeeId: item.employeeId?.toString(),
          dummyEvent: true,
          start: moment(`${item.date} ${item.startTime}`, "YYYY-MM-DD HH:mm").toDate(),
          end: moment(`${item.date} ${item.endTime}`, "YYYY-MM-DD HH:mm").toDate()
        });
      });
      setUnAvailableDummyEvents(dummyEvents);
    } else {
      setUnAvailableDummyEvents([]);
    }
  }, [defaultDate, availabilityData]);

  const fetchFilteredEvents = (request) => {
    const calenderDate = moment(request.date).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    const reqParam = {
      date: calenderDate,
      locationId: request.locationId,
      payload: {
        customerId: request?.customerId?.externalId,
        gender: request.gender,
        practitionerIds: request.practitionerIds,
        serviceIds: [...new Set(request.service)],
        isMostPreferred: selectedSortId && selectedSortId == 2
      }
    };
    setIsLoading(true);
    const tempEvents = [];
    const tempCancelledEvents = [];
    dispatch(getResourcesListV2(reqParam))
      .unwrap()
      .then((resp) => {
        fetchAvailableSlots(calenderDate);
        resp?.createAppointmentAvailableDates?.length > 0
          ? setCreateAppointmentAvailableDates(resp?.createAppointmentAvailableDates)
          : setCreateAppointmentAvailableDates([]);
        if (resp?.result?.length) {
          setScrollWidth(resp?.result?.length > 5 ? 1 : 0);
          let reso = [];
          const resoIds = [];
          const resoMap = {};
          resp?.result?.forEach((resource) => {
            resource.employees.forEach((employee) => {
              if (!resoMap[employee?.employeeId]) {
                resoMap[employee?.employeeId] = {
                  ...employee,
                  count:
                    resource?.eventInstanceId !== 0 &&
                    (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
                      resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN) &&
                    resource?.otherAppointmentTypeId === 0
                      ? (resoMap[employee?.employeeId]?.count || 0) + 1
                      : resoMap[employee?.employeeId]?.count,
                  fName: employee?.firstName.toLowerCase(),
                  lName: employee?.lastName.toLowerCase()
                };
                resoIds.push(employee?.employeeId);
              } else {
                resoMap[employee?.employeeId].count =
                  resource?.eventInstanceId !== 0 &&
                  (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
                    resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN) &&
                  resource?.otherAppointmentTypeId === 0
                    ? (resoMap[employee?.employeeId]?.count || 0) + 1
                    : resoMap[employee?.employeeId]?.count;
              }
            });
            if (
              resource.eventInstanceId !== 0 &&
              (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.LATECANCELWITHPENALTY ||
                resource.eventInstanceStatus === EVENTINSTANCESTATUS.LATECANCELWITHOUTPENALTY)
            ) {
              const tempResourceObj = {
                startTime: resource.startTime,
                start: moment(resource.startTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
                endTime: resource.endTime,
                end: moment(resource.endTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
                eventInstanceId: resource.eventInstanceId,
                locationId: resource.locationId,
                locationName: resource.locationName,
                isRecurring: resource.isRecurring,
                sendReminder: resource?.sendReminder,
                sendConfirmation: resource?.sendConfirmation,
                isRebookEvent: resource?.isRebookEvent || false,
                otherAppointmentTypeId: resource.otherAppointmentTypeId || 0,
                eventInstanceStatus: resource.eventInstanceStatus,
                eventNote: resource?.eventNote || ""
              };
              if (resource?.clients) {
                resource?.clients?.map((client) => {
                  tempResourceObj.resourceId = client?.employeeId;
                  delete tempResourceObj.employeeId;
                  tempCancelledEvents.push(Object.assign(client, tempResourceObj));
                });
              } else {
                tempResourceObj.resourceId = resource?.employees[0]?.employeeId;
                delete tempResourceObj.employeeId;
                tempCancelledEvents.push(tempResourceObj);
              }
            }
            if (
              resource.eventInstanceId !== 0 &&
              (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
                resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN)
            ) {
              const tempResourceObj = {
                startTime: resource.startTime,
                start: moment(resource.startTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
                endTime: resource.endTime,
                end: moment(resource.endTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
                eventInstanceId: resource.eventInstanceId,
                locationId: resource.locationId,
                locationName: resource.locationName,
                isRecurring: resource.isRecurring,
                sendReminder: resource?.sendReminder,
                sendConfirmation: resource?.sendConfirmation,
                isRebookEvent: resource?.isRebookEvent || false,
                otherAppointmentTypeId: resource.otherAppointmentTypeId || 0,
                otherAppointmentName: resource.otherAppointmentName,
                eventNote: resource?.eventNote || ""
              };
              if (resource?.clients) {
                resource?.clients?.map((client) => {
                  tempResourceObj.resourceId = client?.employeeId;
                  delete tempResourceObj.employeeId;
                  tempEvents.push(Object.assign(client, tempResourceObj));
                });
              } else {
                tempResourceObj.resourceId = resource?.employees[0]?.employeeId;
                delete tempResourceObj.employeeId;
                tempEvents.push(tempResourceObj);
              }
            }
          });
          reso = resoIds.map((resoId) => resoMap[resoId]).filter((item) => item?.stretchTechnician === isStretchEnable);
          setFilteredResources(reso);
        } else {
          setFilteredResources([]);
        }
        setOpenFilter(false);
        setFilteredData(flatten(tempEvents));
        setCancelledEvents(flatten(tempCancelledEvents));
        setFilterApplied(true);
        setIsLoading(false);
      })
      .catch((err) => {
        setOpenFilter(false);
        setIsLoading(false);
      });
  };

  const [selectedSortId, setSelectedSortId] = useState(null);

  const handleCheckboxChange = (event, id) => {
    const isChecked = event.target.checked;
    if (isChecked) {
      setSelectedSortId(id);
    } else {
      setSelectedSortId(null);
    }
    setAnchorElMenu(null);
  };
  const getSortedData = () => {
    const data = filterApplied ? filteredResources : resourceMap;
    const tempData = [];
    data.map((dt) => {
      const rec = dt;
      if (!dt.count) {
        rec.count = 0;
      }
      tempData.push(rec);
    });
    let dataSorted = data;
    if (selectedSortId === 1) {
      dataSorted = orderBy(tempData, ["fName", "lName"], ["asc", "asc"]);
    } else if (selectedSortId === 2) {
      dataSorted = data;
    }
    if (selectedSortId === 3) {
      dataSorted = orderBy(tempData, ["count"], ["desc"]);
    }
    if (selectedSortId === null) {
      dataSorted = orderBy(tempData, ["sortOrder"], ["asc"]);
    }
    dataSorted = dataSorted.sort((a, b) => {
      if (a.employeeId === currentUserId) return -1;
      if (b.employeeId === currentUserId) return 1;
      return 0;
    });
    return dataSorted;
  };
  const sortedData = getSortedData();
  const showStretchTechnician = () => {
    setIsStretchEnable(!isStretchEnable);
  };
  const showAllTechnician = () => {
    setShowAllPractitioner(!showAllPractitioner);
    if (showAllPractitioner) {
      setScrollToLeft(0);
      setScrollWidth(1);
    }
  };
  const [serviceSelection, setServiceSelection] = useState([]);
  const calendarEvents = filterApplied
    ? getAllEvents(filteredData, unAvailableDummyEvents)
    : getAllEvents(practitionerEvents, unAvailableDummyEvents);
  return isLoading || isPractitionerAvailabilitiesLoading ? (
    <Backdrop open={isLoading || isPractitionerAvailabilitiesLoading} />
  ) : (
    <>
      {!unAvailableDummyEvents?.length && <Backdrop open={!unAvailableDummyEvents?.length} />}

      <FilterDialogTabs
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        practitionersData={resourceMap}
        filterData={filterData}
        setOpenFilter={setOpenFilter}
        setFilterApplied={setFilterApplied}
        filters={filters}
        fetchEventsList={fetchEventsList}
        setFilters={setFilters}
        defaultDate={defaultDate}
        setSelectedFilter={setSelectedFilter}
        selectedFilter={selectedFilter}
        serviceSelection={serviceSelection}
        setServiceSelection={setServiceSelection}
        expanded={expanded}
        setExpanded={setExpanded}
      />
      <ClientCancelAppointment
        open={showCancelEventPopup}
        closeDialog={() => setShowCancelEventPopup(false)}
        cancelEventDialogData={cancelEventDialogData}
        selectedDate={defaultDate}
        practitionerDetails={practitionerSelected}
      />
      <Box sx={CalendarStyles().calendarHeaderContainer}>
        <Typography sx={CalendarStyles().totalAppointmentsText}>
          {filterApplied
            ? filteredData?.filter((item) => item?.otherAppointmentTypeId === 0)?.length
            : practitionerEvents?.filter((item) => item?.otherAppointmentTypeId === 0)?.length}{" "}
          {locales[language].APPOINTMENTS_TODAY}
        </Typography>
        <Box sx={CalendarStyles().calendarDateContainer}>
          <img
            src={leftArrowPurple}
            onClick={() => {
              handleBeforeDay();
            }}
            style={CalendarStyles().leftArrowImg}
          />
          <Box onClick={(e) => handleClick(e)}>
            <Box sx={{ display: "flex", cursor: "pointer" }}>
              <img src={calendarIcon} style={CalendarStyles().leftArrowImg} />
              {moment(defaultDate).format(DATE_CONFIG.DAY_MONTH_DATE_FORMAT)}
              {", "}
              <span style={CalendarStyles().yearText}>{moment(defaultDate).format(DATE_CONFIG.DATE_YEAR_FORMAT)}</span>
            </Box>
          </Box>
          <img
            src={rightArrowPurple}
            onClick={() => {
              handleNextDay();
            }}
            style={CalendarStyles().RightArrowImg}
          />
        </Box>
        <Popover
          id={idCalendar}
          open={openDatePicker}
          anchorEl={dateAnchorEl}
          onClose={handleCloseDatePicker}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left"
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left"
          }}
          sx={CalendarStyles().datePickerPopoverBox}
        >
          <DateCalendar
            value={dayjs(defaultDate)}
            onChange={(newValue) => setValue(newValue)}
            sx={{
              "& .MuiPickersDay-root": {
                "&.Mui-selected": {
                  border: "1px solid #A4A4A4",
                  color: "black",
                  borderRadius: "50%",
                  backgroundColor: "#fafafa",
                  "&:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.04)"
                  }
                }
              }
            }}
          />
        </Popover>
        <Box sx={CalendarStyles().filterContainer}>
          <Box sx={CalendarStyles().filterContainer}>
            <Button
              id="basic-button"
              size="medium"
              sx={
                isStretchEnable
                  ? CommonStyleConstants().stretchCalendarButton
                  : CalendarStyles().stretchCalendarButtonUnselected
              }
              onClick={() => showStretchTechnician()}
            >
              {locales[language].STRETCH}
              <img
                src={isStretchEnable ? stretchIcon : nonStretchIcon}
                style={CalendarStyles().tuneIcon}
                alt="stretch-img"
              />
            </Button>
            <Button
              id="basic-button"
              size="medium"
              sx={
                showAllPractitioner
                  ? CommonStyleConstants().stretchCalendarButton
                  : CalendarStyles().stretchCalendarButtonUnselected
              }
              onClick={() => showAllTechnician()}
            >
              {locales[language].VIEW_ALL}
            </Button>

            <Button
              id="basic-button"
              size="medium"
              aria-controls=""
              aria-haspopup="true"
              aria-expanded=""
              onClick={(e) => setAnchorElMenu(e.currentTarget)}
              sx={CommonStyleConstants().filterButtonCalendar}
            >
              {locales[language].SORT_BY} <img src={sortIconBlue} style={CalendarStyles().tuneIcon} />
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorElMenu}
              open={anchorElMenu}
              onClose={() => setAnchorElMenu(null)}
              MenuListProps={{
                "aria-labelledby": "basic-button"
              }}
              sx={{
                ".MuiMenu-paper": {
                  backgroundColor: "#fff"
                }
              }}
            >
              <MenuItem
                sx={
                  (CalendarStyles().filterListBg,
                  { display: "flex-root", "&.MuiMenuItem-root": { "&:hover": { backgroundColor: "#fff" } } })
                }
              >
                <FormGroup>
                  {APPOINTMENT_SORTING?.map(({ id, name }) => (
                    <FormControlLabel
                      key={id}
                      control={
                        <Checkbox
                          disableRipple
                          disableElevation
                          sx={CalendarStyles().checkboxStyle}
                          checked={id === selectedSortId}
                          onChange={(event) => handleCheckboxChange(event, id)}
                        />
                      }
                      label={name}
                    />
                  ))}
                </FormGroup>
              </MenuItem>
            </Menu>
            <Button
              id="basic-button"
              size="medium"
              aria-controls=""
              aria-haspopup="true"
              aria-expanded=""
              onClick={() => setOpenFilter(!openFilter)}
              sx={CommonStyleConstants().filterButtonCalendar}
            >
              {locales[language].FILTER}
              <img src={filterIcon} style={{ marginLeft: "8px" }} />
            </Button>
          </Box>
        </Box>
      </Box>
      <Box sx={CalendarStyles().calendarContainer}>
        {scrollToLeft > 0 && (
          <Button
            className="left"
            onClick={handleScrollLeft}
            disableRipple
            disableElevation
            sx={CalendarStyles().leftScrollButton}
            style={{
              display: showAllPractitioner && sortedData.length <= 15 ? "none" : "block"
            }}
          >
            <img src={leftScroll} />
          </Button>
        )}
        {Math.ceil(scrollToLeft) < scrollWidth && (
          <Button
            onClick={handleScrollRight}
            disableRipple
            disableElevation
            sx={CalendarStyles().rightScrollButton}
            style={{
              display: showAllPractitioner && sortedData.length <= 15 ? "none" : "block"
            }}
          >
            <img src={rightScroll} />
          </Button>
        )}
        <div className={`universalCalendar${showAllPractitioner ? " viewAllCalendar" : ""}`}>
          {calendarEvents.length > 0 ? (
            <DragAndDropCalendar
              defaultDate={defaultDate}
              defaultView={Views.DAY}
              // onEventDrop={moveEvent} // this event we will be used for drag and drop
              onEventResize={resizeEvent}
              views={views}
              events={
                filterApplied
                  ? getAllEvents(filteredData, unAvailableDummyEvents)
                  : getAllEvents(practitionerEvents, unAvailableDummyEvents)
              }
              localizer={localizer}
              resourceIdAccessor={"employeeId"}
              resources={getSortedData()}
              resourceTitleAccessor={resourceTitleAccessor}
              startAccessor="start"
              endAccessor="end"
              toolbar={false}
              formats={formats}
              scrollToTime={new Date()}
              min={CALENDAR_TIMINGS.MIN}
              max={CALENDAR_TIMINGS.MAX}
              selectable
              resizable
              onSelectSlot={(event) => handleSelectSlot(event)}
              onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
              components={{
                event: CustomEvent // Override the default Event component
              }}
              step={30}
              eventPropGetter={eventStyleGetter}
            />
          ) : (
            <DragAndDropCalendar
              defaultDate={defaultDate}
              defaultView={Views.DAY}
              // onEventDrop={moveEvent} // this event we will be used for drag and drop
              onEventResize={resizeEvent}
              views={views}
              events={
                filterApplied
                  ? getAllEvents(filteredData, unAvailableDummyEvents)
                  : getAllEvents(practitionerEvents, unAvailableDummyEvents)
              }
              localizer={localizer}
              startAccessor="start"
              endAccessor="end"
              toolbar={false}
              formats={formats}
              scrollToTime={new Date()}
              min={CALENDAR_TIMINGS.MIN}
              max={CALENDAR_TIMINGS.MAX}
              selectable
              resizable
              onSelectSlot={(event) => handleSelectSlot(event)}
              onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
              components={{
                event: CustomEvent // Override the default Event component
              }}
              step={30}
              eventPropGetter={eventStyleGetter}
            />
          )}
        </div>
        <Popover
          PaperProps={{
            style: {
              backgroundColor: "transparent",
              boxShadow: "none",
              borderRadius: 0
            }
          }}
          id={popOverId}
          open={open}
          anchorEl={isPopOver}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "center",
            horizontal: "right"
          }}
          transformOrigin={{
            vertical: "center",
            horizontal: "left"
          }}
          sx={CalendarStyles().appointmentPopoverBox}
        >
          <AppointmentPopover
            selectedEvent={selectedEvent}
            onClose={handleClose}
            isAppointmentUpdated={isAppointmentUpdated}
            isAppointmentCheckedIn={isAppointmentCheckedIn}
            currentUserId={loggedinUserId}
            fetchEvents={fetchEventsList}
            filters={filters}
            selectedFilter={selectedFilter}
          />
        </Popover>
        {/* For Showing ADD Event and Other */}
        <Popover
          open={showAddEvent}
          id={idSlotPopover}
          // anchorEl={slotAnchorEl}
          onClose={handleCloseShowAddEvent}
          anchorOrigin={{
            vertical: popOverPosition?.y,
            horizontal: popOverPosition?.x
          }}
          sx={{
            ".MuiPaper-root": { borderRadius: "4px", boxShadow: "none" }
          }}
        >
          <ShowAddEventPopover
            event={selectedEmptySlot}
            onClose={handleCloseShowAddEvent}
            handleCloseShowAddEvent={handleCloseShowAddEvent}
            fetchEvents={fetchEventsList}
            selectedLocation={selectedSPALocation?.locationId}
            isAppointmentOpen={isAppointmentOpen}
            setAppointmentOpen={setAppointmentOpen}
            isOpenSuccessPopup={isOpenSuccessPopup}
            setIsOpenSuccessPopup={setIsOpenSuccessPopup}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            successData={successData}
            setSuccessData={setSuccessData}
            setDate={setDefaultDate}
            selectedPractitionerSlots={selectedPractitionerSlots}
          />
        </Popover>
      </Box>
    </>
  );
};

export default CalenderView;

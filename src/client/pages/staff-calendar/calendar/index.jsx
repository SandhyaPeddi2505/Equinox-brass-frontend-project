import "@pages/staff-calendar/react-big-staff-calendar.scss";

import { Badge, Box, Button, Checkbox, Menu, MenuItem, Select, Typography } from "@mui/material";
import { CALENDER_VIEWS, DATE_CONFIG, EVENTINSTANCESTATUS, CALENDAR_TIMINGS } from "@config/app-config";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import CustomPickersDay, {
  CustomHeaderWeek,
  HeaderDateDayView,
  HeaderDateWeekView
} from "./components/customPickersDay";
import React, { lazy, useCallback, useEffect, useMemo, useState } from "react";
import {
  getEventServicesFormatted,
  getServiceByEventInstanceId,
  getTimeDurationFormatted,
  calculateTypographyWidth,
  eventStyleGetter,
  get7DaysFromDate,
  getUnavailableSlots,
  isTimeInSlots,
  getAllEvents,
  getByAvailableSlots
} from "@utils/calender";
import { getFullName, getInitials, getTrainerPrefColors } from "@utils/appointment";
import { getMomentDate, getTimeZoneAbbreviation, getEventDateInISO } from "@utils/date";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import AppointmentPopover from "./components/appointmentPopover";
import Backdrop from "@components/loader";
import CalendarStyles from "./calendarStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { PickersDay } from "@mui/x-date-pickers/PickersDay";
import Popover from "@mui/material/Popover";
import ShowAddEventPopover from "@pages/calendar/components/popover/showAddEventPopover";
import calendarIconBlue from "@assets/images/svg/calendar-blue-icon.svg";
import dayjs from "dayjs";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import filterIcon from "@assets/images/svg/filter-icon.svg";
import flatten from "lodash.flatten";
import { getResourcesListV2 } from "@redux/slices/universalCalendar.slice";
import { isEmpty, first as _first, get as _get } from "lodash";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import leftScroll from "@assets/images/svg/left-scroll-purple.svg";
import { locales } from "@translations";
import moment from "moment";
import paidFlag from "@assets/images/svg/flag-icon-green.svg";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import rightScroll from "@assets/images/svg/right-scroll-purple.svg";
import { showSnackBar } from "@redux/slices/global";
import shuffleIcon from "@assets/images/svg/shuffle-icon.svg";
import stretchIcon from "@assets/images/svg/stretch.svg";
import nonStretchIcon from "@assets/images/svg/non-stretch.svg";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import { fetchPractitionersAvailability } from "@redux/slices/practitioner.slice";
import PropTypes from "prop-types";

const CustomFirstFlag = lazy(() => import("@pages/calendar/components/customFirstFlag"));
const DragAndDropCalendar = withDragAndDrop(Calendar);
const localizer = momentLocalizer(moment);
const FilterDialogTabs = lazy(() => import("@pages/calendar/components/filter/filterDialog"));
const ClientCancelAppointment = lazy(() => import("@pages/calendar/components/dialog/clientCancelAppointment"));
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
  const navigations = useSelector((state) => state.navigationMenus);
  const isPractitionerAvailabilitiesLoading = useSelector((state) => state.practitioner?.loading);
  const currentUserId = navigations?.data?.practitionerId;
  const loggedinUserId = navigations?.data?.userId;
  const [myEvents, setMyEvents] = useState([]);
  const [resourceMap, setResourceMap] = useState([]);
  const [isPopOver, setIsPopOver] = useState(null);
  const location = useLocation();
  const selectedDate = location?.state?.selectedDate;
  const staffCalenderState = location?.state ? location?.state?.showMyCalendar : true;
  const staffCalendarView = location?.state?.calendarView;
  const [defaultDate, setDefaultDate] = useState(selectedDate || new Date());
  const dispatch = useDispatch();
  const [isRescheduled, setIsRescheduled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showMyCalendar, setShowMyCalendar] = useState(staffCalenderState);
  const [onlyMyAppointments, setOnlyMyAppointments] = useState([]);
  const [isCheckInUpdated, setIsCheckInUpdated] = useState(false);
  const [calendarView, setCalendarView] = useState(staffCalendarView || CALENDER_VIEWS.DAY);
  const [scrollToLeft, setScrollToLeft] = useState(0);
  const [scrollWidth, setScrollWidth] = useState();
  const [cancelledEvents, setCancelledEvents] = useState([]);
  const [showCancelEventPopup, setShowCancelEventPopup] = useState(false);
  const [cancelEventDialogData, setCancelEventDialogData] = useState([]);
  const [practitionerSelected, setPractitionerSelected] = useState("");
  const [isShowMyCalendarButton, setIsShowMyCalendarButton] = useState(false);
  const [createAppointmentAvailableDates, setCreateAppointmentAvailableDates] = useState([]);
  const [weekStartDate, setWeekStartDate] = useState(() => {
    const initialState = selectedDate || new Date();
    return moment(initialState).startOf("week").format();
  });
  const [unAvailableDummyEvents, setUnAvailableDummyEvents] = useState([]);
  const [availabilityData, setAvailabilityData] = useState({});
  const [practitionerAvailabilities, setPractitionerAvailabilities] = useState(null);
  const [selectedPractitionerSlots, setSelectedPractitionerSlots] = useState(null);
  const [availablePractitioners, setAvailablePractitioners] = useState([]);
  const navigate = useNavigate();
  let selectedLocation = {};
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    selectedLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }
  const [expanded, setExpanded] = useState([]);
  const [rightArrowClick, setRightArrowClick] = useState(0);

  // filter utils
  const [openFilter, setOpenFilter] = useState(false);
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
  const [onlyMyFilteredEvents, setOnlyMyFilteredEvents] = useState([]);
  const [showAllPractitioner, setShowAllPractitioner] = useState(false);
  const [isStretchEnable, setIsStretchEnable] = useState(false);
  const showStretchTechnician = () => {
    setIsStretchEnable(!isStretchEnable);
  };
  useEffect(() => {
    if (staffCalenderState !== undefined) {
      setShowMyCalendar(staffCalenderState);
    }
  }, [staffCalenderState]);
  useEffect(() => {
    if (isRescheduled) {
      if (calendarView === CALENDER_VIEWS.WEEK) {
        const momentWeekStartDate = moment(isRescheduled).startOf("week").format();
        setWeekStartDate(momentWeekStartDate);
        fetchWeekEvents(momentWeekStartDate);
      } else {
        fetchDayEvents(isRescheduled);
      }
      setIsRescheduled(false);
    }
  }, [isRescheduled]);

  useEffect(() => {
    if (filters) {
      fetchFilteredEvents(filters);
    } else if (staffCalendarView === CALENDER_VIEWS.WEEK) {
      fetchWeekEvents();
    } else {
      fetchDayEvents();
    }
  }, [isStretchEnable]);

  useEffect(() => {
    if (!showMyCalendar || staffCalendarView !== CALENDER_VIEWS.WEEK) {
      fetchDayEvents();
    }
  }, [staffCalendarView, showMyCalendar]);
  const isAppointmentUpdated = (date) => {
    setIsRescheduled(date);
    setDefaultDate(date);
    handleClose();
  };
  const showAllTechnician = () => {
    setShowAllPractitioner(!showAllPractitioner);
    if (showAllPractitioner) {
      setScrollToLeft(0);
      setScrollWidth(1);
    }
  };
  const calculateCount = (selectedLocation, resource, employee, resoMap) => {
    const isLocationMatch = selectedLocation?.locationId === resource?.locationId || showMyCalendar;
    const isEventScheduled =
      resource?.eventInstanceId !== 0 &&
      (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
        resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN) &&
      resource?.otherAppointmentTypeId === 0;
    const employeeId = employee?.employeeId;
    const employeeCount = resoMap[employeeId]?.count || 0;

    return isLocationMatch && isEventScheduled ? employeeCount + 1 : employeeCount;
  };
  const isFromSelectedLocation = (resource, selectedLocation) => {
    return showMyCalendar || Number(selectedLocation?.locationId) === Number(resource.locationId);
  };
  const fetchAvailableSlots = async (startDate, endDate) => {
    const payload = {
      locationId: selectedLocation?.locationId,
      startDate: moment(startDate).format(DATE_CONFIG.YEAR_DATE_FORMAT)
    };
    if (endDate) {
      payload.endDate = moment(endDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    }
    setIsLoading(true);
    const practitionerSlotAvailabilities = await dispatch(fetchPractitionersAvailability(payload))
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
  const fetchDayEvents = async (date) => {
    setIsShowMyCalendarButton(false);
    setIsLoading(true);
    const tempEvents = [];
    const calenderDate = date || defaultDate;
    const params = {
      date: moment(calenderDate).format(DATE_CONFIG.YEAR_DATE_FORMAT),
      employeeId: currentUserId,
      locationId: selectedLocation?.locationId,
      payload: {}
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
      let reso = [];
      const resoIds = [];
      const resoMap = {};
      const tempCancelledEvents = [];
      setScrollToLeft(0);
      resp?.result?.forEach((resource) => {
        resource.employees.forEach((employee) => {
          if (!resoMap[employee?.employeeId]) {
            resoMap[employee?.employeeId] = {
              ...employee,
              count: calculateCount(selectedLocation, resource, employee, resoMap),
              fName: employee?.firstName.toLowerCase(),
              lName: employee?.lastName.toLowerCase()
            };
            resoIds.push(employee?.employeeId);
          } else {
            resoMap[employee?.employeeId].count = calculateCount(selectedLocation, resource, employee, resoMap);
          }
        });
        if (selectedLocation?.locationId === resource?.locationId || showMyCalendar) {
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
              eventNote: resource?.eventNote || ""
            };

            if (isFromSelectedLocation(resource, selectedLocation)) {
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
          }
          if (
            resource.eventInstanceId !== 0 &&
            (resource?.eventInstanceStatus === EVENTINSTANCESTATUS.SCHEDULED ||
              resource?.eventInstanceStatus === EVENTINSTANCESTATUS.CHECKEDIN)
          ) {
            const tempResourceObj = {
              startTime: resource.startTime,
              start: moment(resource.startTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
              end: moment(resource.endTime, DATE_CONFIG.DATETIME_FORMAT).toDate(),
              endTime: resource.endTime,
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
            if (isFromSelectedLocation(resource, selectedLocation)) {
              if (resource?.clients) {
                resource?.clients?.map((client) => {
                  tempResourceObj.resourceId = client?.employeeId;
                  delete tempResourceObj.employeeId;
                  tempEvents.push(Object.assign(client, tempResourceObj));
                });
              } else {
                tempResourceObj.resourceId = _first(resource?.employees)?.employeeId;
                delete tempResourceObj.employeeId;
                tempEvents.push(tempResourceObj);
              }
            }
          }
        }
      });
      reso = resoIds.map((resoId) => resoMap[resoId]);
      const availableSlotEmployeeIds = Array.from(
        new Set(getByAvailableSlots(practitionerSlotAvailabilities).map((item) => item.employeeId))
      );
      const resourceWithAvailability = reso.filter(
        (itemA) =>
          availableSlotEmployeeIds.includes(parseInt(itemA.employeeId)) && itemA.stretchTechnician === isStretchEnable
      );
      const flattenEvents = flatten(tempEvents);
      setResourceMap(resourceWithAvailability);
      setMyEvents(flattenEvents);
      const onlyMyAppointments = flattenEvents?.filter((eve) => {
        if (eve?.resourceId === currentUserId) return eve;
      });
      setCancelledEvents(flatten(tempCancelledEvents));
      setOnlyMyAppointments(onlyMyAppointments);
      const isLoggedInUserHasAvailability = availableSlotEmployeeIds.includes(Number(currentUserId));
      if (!isLoggedInUserHasAvailability) {
        setShowMyCalendar(false);
        setIsShowMyCalendarButton(true);
      }
    } else {
      setCancelledEvents([]);
      setOnlyMyAppointments([]);
      setMyEvents([]);
      setResourceMap([]);
    }
    setIsLoading(false);
  };

  const fetchWeekEvents = (weekStart) => {
    const data = {};
    const date = weekStart
      ? moment(weekStart).endOf("week").format(DATE_CONFIG.YEAR_DATE_FORMAT)
      : moment(weekStartDate).endOf("week").format(DATE_CONFIG.YEAR_DATE_FORMAT);
    setIsLoading(true);
    data.endDate = date;
    data.startDate = weekStart
      ? moment(weekStart).format(DATE_CONFIG.YEAR_DATE_FORMAT)
      : moment(weekStartDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    data.employeeId = currentUserId;
    data.locationId = selectedLocation?.locationId;
    data.date = data.startDate;
    data.payload = {};
    const tempEvents = [];
    const tempCancelledEvents = [];
    dispatch(getResourcesListV2(data))
      .then((resp) => {
        fetchAvailableSlots(data.startDate, data.endDate);
        resp?.payload?.createAppointmentAvailableDates?.length > 0
          ? setCreateAppointmentAvailableDates(resp?.payload?.createAppointmentAvailableDates)
          : setCreateAppointmentAvailableDates([]);
        if (resp?.payload?.result?.length) {
          setScrollWidth(resp?.payload?.result?.length > 5 ? 1 : 0);
          resp?.payload?.result?.forEach((resource) => {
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
                delete tempResourceObj?.employeeId;
                tempCancelledEvents.push(tempResourceObj);
              }
            }
          });
          setOnlyMyAppointments(flatten(tempEvents));
          setCancelledEvents(flatten(tempCancelledEvents));
        } else {
          setCancelledEvents([]);
          setOnlyMyAppointments([]);
        }
        setIsLoading(false);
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
  };

  // this event we will be used for drag and drop
  // const moveEvent = useCallback(
  //   ({ event, start, end, resourceId, isAllDay: droppedOnAllDaySlot = false }) => {
  //     const { allDay } = event;
  //     if (!allDay && droppedOnAllDaySlot) {
  //       event.allDay = true;
  //     }

  //     setMyEvents((prev) => {
  //       const existing = prev.find((ev) => ev.id === event.id) ?? {};
  //       const filtered = prev.filter((ev) => ev.id !== event.id);
  //       return [...filtered, { ...existing, start, end, resourceId, allDay }];
  //     });
  //   },
  //   [setMyEvents, copyEvent]
  // );
  const resizeEvent = useCallback(
    ({ event, start, end }) => {
      setMyEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end }];
      });
    },
    [setMyEvents]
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

  const handleCancelAppointment = (employeeId, resource) => {
    const filteredCancelEvent = cancelledEvents?.filter((item) => item.employeeId === employeeId);
    if (filteredCancelEvent.length === 1) {
      navigate("/appointment-details", {
        state: { selectedEvent: filteredCancelEvent[0], showMyCalendar, calendarView }
      });
    } else {
      setCancelEventDialogData(filteredCancelEvent);
      setShowCancelEventPopup(true);
      setPractitionerSelected(resource);
    }
  };

  const resourceTitleAccessor = (resource) => {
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
          <Box
            sx={CalendarStyles().cancelBarBox}
            onClick={() => handleCancelAppointment(resource.employeeId, resource)}
          >
            <Typography component="div" sx={(CalendarStyles().resourceTitle, CalendarStyles().cancelCountText)}>
              {cancelledEvents?.filter((item) => item.employeeId === resource.employeeId)?.length}{" "}
              {locales[language].CANCELLED}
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
              {!event?.isWaiverSigned && event?.otherAppointmentTypeId === 0 ? (
                <Box sx={CalendarStyles().redFlag}>
                  <CustomFirstFlag color={CalendarStyles().waiverFlag.color} />                  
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
                    textIndent: 0,

                    width: {
                      doublelg: widths.doublelg,
                      lg: widths.lg,
                      tripplelg: widths.tripplelg,
                      xxl: widths.xxl,
                      xxxl: widths.xxxl
                    },
                    color: getTrainerPrefColors(event?.trainerPref, event.otherAppointmentTypeId).secondaryColor
                  }}
                >
                  {!event?.otherAppointmentTypeId ? getFullName(event?.firstName, event?.lastName) : otherServiceName}
                </Typography>
                {event?.trainerPref && event?.otherAppointmentTypeId === 0 ? (
                  <Typography
                    component="span"
                    sx={CalendarStyles().trainerPrefText}
                    className={sortedResourcesData.length > 7 ? "hideTrainerPrefText" : ""}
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
                      event?.services?.filter((x) => x.eventInstanceId === event.eventInstanceId)[0]?.parentServiceName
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

            {event?.isRecurring && event?.otherAppointmentTypeId === 0 && (
              <Box sx={CalendarStyles().shuffelIcon}>
                <img style={CalendarStyles().recurringIcon} src={shuffleIcon} />
              </Box>
            )}
          </>
        )}
      </Box>
    );
  };

  const isAppointmentCheckedIn = () => {
    setIsCheckInUpdated(true);
  };
  const [selectedEvent, setSelectedEvent] = useState({});
  const handleSelectedEvent = (event, e) => {
    setSelectedEvent(event);
    setIsPopOver(e.target);
  };
  const open = Boolean(isPopOver);
  const popOverId = open ? "simple-popover" : undefined;
  const handleClose = () => {
    setIsPopOver(null);
    if (isCheckInUpdated) {
      if (calendarView === CALENDER_VIEWS.WEEK) {
        fetchWeekEvents();
      } else {
        fetchDayEvents();
      }
    }
    setIsCheckInUpdated(null);
  };
  const handleBeforeDay = () => {
    const lastDate = getMomentDate(moment(defaultDate).add(-1, "days"));
    setDefaultDate(lastDate);
    selectedFilter.date = dayjs(lastDate);
    setSelectedFilter(selectedFilter);
    setUnAvailableDummyEvents([]);
    setAvailabilityData({});
    if (filterApplied) {
      const data = filters;
      data.date = moment(lastDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
      setFilters(data);
      fetchFilteredEvents(data);
    } else fetchDayEvents(lastDate);
    setWeekStartDate(moment(lastDate).startOf("week").format());
  };

  const handleNextDay = () => {
    const nextDate = getMomentDate(moment(defaultDate).add(1, "days"));
    setDefaultDate(nextDate);
    selectedFilter.date = dayjs(nextDate);
    setSelectedFilter(selectedFilter);
    setUnAvailableDummyEvents([]);
    setAvailabilityData({});
    if (filterApplied) {
      const data = filters;
      data.date = moment(nextDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
      setFilters(data);
      fetchFilteredEvents(data);
    } else fetchDayEvents(nextDate);
    setWeekStartDate(moment(nextDate).startOf("week").format());
  };

  const showOnlyMyCalendar = () => {
    setShowMyCalendar(!showMyCalendar);
    setAvailabilityData({});
    setUnAvailableDummyEvents([]);
    if (calendarView === CALENDER_VIEWS.WEEK) {
      setCalendarView(CALENDER_VIEWS.DAY);
    }
    // fetchDayEvents();
  };
  const changeCalendarView = (e) => {
    setCalendarView(e.target.value.toString());
    if (e.target.value === "week") {
      fetchWeekEvents();
    } else {
      fetchDayEvents();
    }
  };

  const endOfWeek = moment(weekStartDate).endOf("week").format();

  const Day = (props) => {
    const { day, selectedDay, ...other } = props;

    if (selectedDay == null) {
      return <PickersDay day={day} {...other} />;
    }

    const dayIsBetween = day.isBetween(moment(weekStartDate), moment(endOfWeek), null, "[]");
    const isFirstDay = day.isSame(moment(weekStartDate), "day");
    const isLastDay = day.isSame(moment(endOfWeek), "day");
    return (
      <CustomPickersDay
        {...other}
        day={day}
        sx={dayIsBetween ? { px: 2.5, mx: 0 } : {}}
        dayIsBetween={dayIsBetween}
        isFirstDay={isFirstDay}
        isLastDay={isLastDay}
      />
    );
  };

  const handleBeforeWeek = () => {
    const prevWeek = getMomentDate(moment(weekStartDate).add(-7, "days"));
    setWeekStartDate(prevWeek);
    fetchWeekEvents(prevWeek);
  };
  const handleNextWeek = () => {
    const nextWeek = getMomentDate(moment(weekStartDate).add(7, "days"));
    setWeekStartDate(nextWeek);
    fetchWeekEvents(nextWeek);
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
    const date = getMomentDate(val?.$d);
    setDefaultDate(date);
    selectedFilter.date = dayjs(date);
    setSelectedFilter(selectedFilter);
    setWeekStartDate(moment(date).startOf("week").format());
    if (filterApplied) {
      if (calendarView === CALENDER_VIEWS.WEEK) setCalendarView(CALENDER_VIEWS.DAY);
      const data = filters;
      data.date = moment(date).format(DATE_CONFIG.YEAR_DATE_FORMAT);
      setFilters(data);
      fetchFilteredEvents(data);
    } else if (calendarView === CALENDER_VIEWS.WEEK) {
      fetchWeekEvents(moment(date).startOf("week").format());
    } else {
      fetchDayEvents(date);
    }
    setDateAnchorEl(null);
  };

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [popOverPosition, setPopOverPosition] = useState({});
  const [selectedEmptySlot, setSelectedEmptySlot] = useState({});
  const idSlotPopover = "simple-popover-slot";

  const handleSelectSlot = (event) => {
    if (event) {
      const employeeData = !event.resourceId
        ? availabilityData[Number(currentUserId)]
        : availabilityData[Number(event.resourceId)];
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
          const [startTime, endTime] = [event.start, event.end].map((time) =>
            moment(time).format(DATE_CONFIG.HOUR_MINUTE)
          );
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

  // Scrolling Functionality
  const handleScrollLeft = () => {
    const element = document.querySelector(".rbc-time-content");
    if (element) {
      element.scrollLeft -= 200;
    }
    setScrollToLeft(element.scrollLeft);
    setScrollWidth(element.scrollWidth - element.clientWidth);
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

  const filterData = (req) => {
    setDefaultDate(req.date.$d);
    req.date = moment(req.date.$d).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    setFilters(req);
    fetchFilteredEvents(req);
  };

  const fetchFilteredEvents = (request) => {
    // utc
    const reqParam = {
      date: moment(request.date).format(DATE_CONFIG.YEAR_DATE_FORMAT),
      locationId: request.locationId || selectedLocation?.locationId,
      payload: {
        customerId: request?.customerId?.externalId,
        gender: request.gender,
        practitionerIds: request.practitionerIds,
        serviceIds: [...new Set(request.service)],
        isMostPreferred: false
      }
    };
    setIsLoading(true);
    const tempEvents = [];
    dispatch(getResourcesListV2(reqParam))
      .unwrap()
      .then((resp) => {
        resp?.result?.createAppointmentAvailableDates?.length > 0
          ? setCreateAppointmentAvailableDates(resp?.result?.createAppointmentAvailableDates)
          : setCreateAppointmentAvailableDates([]);
        if (resp?.result?.length) {
          let reso = [];
          const resoIds = [];
          const resoMap = {};
          const tempCancelledEvents = [];
          resp?.result?.forEach((resource) => {
            resource.employees.forEach((employee) => {
              if (!resoMap[employee?.employeeId]) {
                resoMap[employee?.employeeId] = {
                  ...employee,
                  count: calculateCount(selectedLocation, resource, employee, resoMap),
                  fName: employee?.firstName.toLowerCase(),
                  lName: employee?.lastName.toLowerCase()
                };
                resoIds.push(employee?.employeeId);
              } else {
                resoMap[employee?.employeeId].count = calculateCount(selectedLocation, resource, employee, resoMap);
              }
            });
            if (selectedLocation?.locationId === resource?.locationId || showMyCalendar) {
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
            }
          });
          reso = resoIds.map((resoId) => resoMap[resoId]).filter((item) => item?.stretchTechnician === isStretchEnable);
          setFilteredResources(reso);
          const onlyMyAppointments = flatten(tempEvents).filter((eve) => {
            if (Number(eve.resourceId) === Number(currentUserId)) return eve;
          });
          setCancelledEvents(flatten(tempCancelledEvents));
          setOnlyMyFilteredEvents(onlyMyAppointments);
        } else {
          setFilteredResources([]);
        }
        setOpenFilter(false);
        setFilteredData(flatten(tempEvents));
        setFilterApplied(true);
        setIsLoading(false);
        if (calendarView === CALENDER_VIEWS.WEEK) setCalendarView(CALENDER_VIEWS.DAY);
      })
      .catch((err) => {
        setOpenFilter(false);
        setIsLoading(false);
      });
  };
  useEffect(() => {
    if (currentUserId && showMyCalendar) {
      setAvailabilityData({
        [currentUserId]:
          practitionerAvailabilities?.length > 0
            ? practitionerAvailabilities.find((e) => Number(e.employeeId) === Number(currentUserId))
            : {
                employeeId: Number(currentUserId),
                availability: []
              }
      });
      setAvailablePractitioners([]);
    } else if (!showMyCalendar) {
      const resources = filterApplied ? filteredResources : resourceMap;
      const modifiedData = {};
      if (isStretchEnable && isEmpty(resourceMap)) {
        setAvailablePractitioners([]);
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].NO_STRETCH_TECHNICIANS_AVAILABLE,
            type: "info"
          })
        );
      } else if (!isEmpty(resources)) {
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
        setAvailablePractitioners([]);
      } else if (practitionerAvailabilities?.length) {
        let resources = [];
        practitionerAvailabilities.forEach((item) => {
          if (item?.availability?.filter((e) => e.slots)?.length) {
            resources.push({
              ...item,
              count: 0,
              employeeId: item.employeeId?.toString(),
              resourceId: item.employeeId?.toString(),
              fName: item?.firstName.toLowerCase(),
              lName: item?.lastName.toLowerCase()
            });
          }
          modifiedData[item.employeeId] = {
            employeeId: item.employeeId,
            availability: item.availability
          };
          setAvailablePractitioners(resources);
        });
      }
      setAvailabilityData(modifiedData);
    }
  }, [currentUserId, showMyCalendar, filterApplied, filteredResources, resourceMap, practitionerAvailabilities]);
  useEffect(() => {
    let unavailableTimeSlots = [];
    if (!isEmpty(availabilityData)) {
      const employeeData = showMyCalendar ? availabilityData[currentUserId] : availabilityData;
      if (showMyCalendar && calendarView === CALENDER_VIEWS.WEEK && weekStartDate) {
        const sevenDays = get7DaysFromDate(weekStartDate);
        sevenDays.forEach((element) => {
          unavailableTimeSlots.push(...getUnavailableSlots(employeeData, element));
        });
      } else if (calendarView === CALENDER_VIEWS.DAY && defaultDate) {
        if (!showMyCalendar) {
          Object.keys(employeeData).forEach((element) => {
            unavailableTimeSlots.push(...getUnavailableSlots(employeeData[element], defaultDate));
          });
        } else {
          unavailableTimeSlots = getUnavailableSlots(employeeData, defaultDate, showMyCalendar);
        }
      }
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
  }, [defaultDate, showMyCalendar, weekStartDate, calendarView, availabilityData]);
  const [serviceSelection, setServiceSelection] = useState([]);
  const calendarEvents = filterApplied
    ? getAllEvents(filteredData, unAvailableDummyEvents)
    : getAllEvents(myEvents, unAvailableDummyEvents);
  const resourcesData = filterApplied
    ? filteredResources
    : (resourceMap?.length && resourceMap) || availablePractitioners;
  const sortedResourcesData = resourcesData.sort((a, b) => {
    if (a.employeeId === currentUserId) return -1;
    if (b.employeeId === currentUserId) return 1;
    if (a.sortOrder && b.sortOrder) {
      return a.sortOrder - b.sortOrder; // Numeric comparison
    }
    if (a.sortOrder) return -1;
    if (b.sortOrder) return 1;
    return 0;
  });
  return isLoading || isPractitionerAvailabilitiesLoading ? (
    <Backdrop open={isLoading || isPractitionerAvailabilitiesLoading} />
  ) : (
    <>
      {!unAvailableDummyEvents?.length ? "" : <Backdrop open={!unAvailableDummyEvents?.length} />}
      <FilterDialogTabs
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        practitionersData={resourceMap?.length ? resourceMap : availablePractitioners}
        filterData={filterData}
        setOpenFilter={setOpenFilter}
        setFilterApplied={setFilterApplied}
        filters={filters}
        fetchEventsList={calendarView === CALENDER_VIEWS.WEEK ? fetchWeekEvents : fetchDayEvents}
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
        endOfWeek={endOfWeek}
        weekStartDate={weekStartDate}
        calendarView={calendarView}
        showMyCalendar={showMyCalendar}
      />
      <Box sx={CalendarStyles().calendarHeaderContainer}>
        <Typography sx={CalendarStyles().totalAppointmentsText}>
          {filterApplied &&
            (!showMyCalendar
              ? filteredData?.filter((item) => item?.otherAppointmentTypeId === 0)?.length
              : onlyMyFilteredEvents?.filter((item) => item?.otherAppointmentTypeId === 0)?.length)}
          {!filterApplied &&
            (!showMyCalendar
              ? myEvents?.filter((item) => item?.otherAppointmentTypeId === 0)?.length
              : onlyMyAppointments?.filter((item) => item?.otherAppointmentTypeId === 0)?.length)}{" "}
          {locales[language].APPOINTMENTS_TODAY}
        </Typography>
        <Box sx={CalendarStyles().calendarDateContainer}>
          <img
            src={leftArrowPurple}
            onClick={() => {
              calendarView === CALENDER_VIEWS.DAY && handleBeforeDay();
              calendarView === CALENDER_VIEWS.WEEK && handleBeforeWeek();
            }}
            style={CalendarStyles().leftArrowImg}
          />
          <Box onClick={(e) => handleClick(e)}>
            {showMyCalendar && calendarView === CALENDER_VIEWS.WEEK
              ? HeaderDateWeekView(weekStartDate, endOfWeek, false)
              : HeaderDateDayView(defaultDate, false)}
          </Box>
          <img
            src={rightArrowPurple}
            onClick={() => {
              calendarView === CALENDER_VIEWS.DAY && handleNextDay();
              calendarView === CALENDER_VIEWS.WEEK && handleNextWeek();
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
          {calendarView === CALENDER_VIEWS.DAY && (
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
          )}
          {calendarView === CALENDER_VIEWS.WEEK && (
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateCalendar
                sx={{
                  "& .MuiPickersDay-root": {
                    "&.Mui-selected": {
                      border: "1px solid #A4A4A4",
                      color: "#000",
                      backgroundColor: "rgba(220, 212, 242, 1)",
                      "&:hover": {
                        backgroundColor: "rgba(0, 0, 0, 0.04)"
                      }
                    }
                  }
                }}
                value={dayjs(defaultDate)}
                onChange={(newValue) => setValue(newValue)}
                slots={{ day: Day }}
                slotProps={{
                  day: {
                    selectedDay: dayjs(defaultDate)
                  }
                }}
              />
            </LocalizationProvider>
          )}
        </Popover>
        <Box sx={CalendarStyles().filterContainer}>
          {!showMyCalendar && (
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
          )}
          <Button
            id="basic-button"
            size="medium"
            aria-controls=""
            aria-haspopup="true"
            aria-expanded=""
            sx={
              showMyCalendar
                ? CommonStyleConstants().onlyMyCalendarButton
                : CalendarStyles().onlyMyCalendarButtonUnselected
            }
            disabled={isShowMyCalendarButton}
            onClick={() => showOnlyMyCalendar()}
          >
            {locales[language].ONLY_MY_CALENDAR} <img src={calendarIconBlue} style={CalendarStyles().tuneIcon} />
          </Button>
          {calendarEvents?.length > 0 && !showMyCalendar && (
            <Button
              id="basic-button"
              size="medium"
              sx={showAllPractitioner ? CalendarStyles().viewAllSelected : CalendarStyles().viewAllUnSelected}
              onClick={() => showAllTechnician()}
            >
              {locales[language].VIEW_ALL}
            </Button>
          )}
          <Box sx={CalendarStyles().filterContainer}>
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
              <img src={filterIcon} style={{ marginLeft: "4px" }} />
            </Button>
            <Menu
              id="basic-menu"
              anchorEl=""
              open=""
              onClose=""
              MenuListProps={{
                "aria-labelledby": "basic-button"
              }}
              sx={{
                ".MuiMenu-paper": {
                  backgroundColor: "#fff"
                }
              }}
            >
              <MenuItem sx={CalendarStyles().filterListBg}>
                <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>
                  <Checkbox
                    sx={{
                      borderRadius: 0,
                      color: "#E4E4E4",
                      "&.Mui-checked": { color: "#8C71DF" }
                    }}
                  />
                  {locales[language].NAME}
                </Box>
              </MenuItem>
            </Menu>
          </Box>

          <Select
            sx={{
              backgroundColor: "#F5F6FA",
              width: { xl: "145px", lg: "145px", md: "79px", sm: "65px" },
              height: "38px",
              justifyContent: "space-between",
              alignItems: "center",
              textTransform: "capitalize",
              border: "none !important",
              color: "#565656",
              fontSize: "12px",
              fontWeight: "600",
              "&.MuiMenu-paper": {
                backgroundColor: "#fff"
              }
            }}
            disabled={!showMyCalendar}
            value={calendarView}
            onChange={changeCalendarView}
          >
            <MenuItem
              disableRipple
              value={CALENDER_VIEWS.DAY}
              sx={{
                color: "#232429",
                fontSize: "12px",
                fontWeight: "700",
                "&.Mui-selected": {
                  color: (theme) => theme.palette.primary.main,
                  bgcolor: "transparent",
                  "&:hover": { bgcolor: "transparent" }
                },
                "&:hover": { bgcolor: "transparent" }
              }}
            >
              {locales[language].DAY_VIEW}
            </MenuItem>
            <MenuItem
              disableRipple
              value={"week"}
              sx={{
                color: "#232429",
                fontSize: "12px",
                fontWeight: "700",
                "&.Mui-selected": {
                  color: (theme) => theme.palette.primary.main,
                  bgcolor: "transparent",
                  "&:hover": { bgcolor: "transparent" }
                },
                "&:hover": { bgcolor: "transparent" }
              }}
            >
              {locales[language].WEEK_VIEW}
            </MenuItem>
          </Select>
        </Box>
      </Box>
      {showMyCalendar && (
        <>
          {cancelledEvents?.filter((item) => item.employeeId === currentUserId)?.length > 0 && (
            <Box
              sx={CalendarStyles().cancelBarBox}
              onClick={() => handleCancelAppointment(currentUserId, cancelledEvents)}
            >
              <Typography component="div" sx={(CalendarStyles().resourceTitle, CalendarStyles().cancelCount)}>
                {`${cancelledEvents?.filter((item) => item.employeeId === currentUserId)?.length} ${
                  locales[language].CANCELLED
                }`}
              </Typography>
            </Box>
          )}
        </>
      )}
      <Box sx={CalendarStyles().calendarContainer}>
        {!showMyCalendar && (
          <div className={calendarView === CALENDER_VIEWS.DAY ? "staffDayView" : "staffWeekView"}>
            <Box>
              {scrollToLeft > 0 && (
                <Button
                  className="left"
                  onClick={handleScrollLeft}
                  disableRipple
                  disableElevation
                  sx={CalendarStyles().leftScrollButton}
                  style={{
                    display: showAllPractitioner && sortedResourcesData.length <= 15 ? "none" : "block"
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
                    display: showAllPractitioner && sortedResourcesData.length <= 15 ? "none" : "block"
                  }}
                >
                  <img src={rightScroll} />
                </Button>
              )}
            </Box>
            {calendarEvents.length > 0 ? (
              <div className={showAllPractitioner ? "viewAllCalendar" : ""}>
                <DragAndDropCalendar
                  defaultDate={defaultDate}
                  defaultView={Views.DAY}
                  // onEventDrop={moveEvent} // this event we will be used for drag and drop
                  onEventResize={resizeEvent}
                  views={views}
                  events={calendarEvents}
                  localizer={localizer}
                  resourceIdAccessor={"employeeId"}
                  resources={sortedResourcesData}
                  resourceTitleAccessor={resourceTitleAccessor}
                  startAccessor="start"
                  endAccessor="end"
                  toolbar={false}
                  formats={formats}
                  scrollToTime={new Date()}
                  selectable
                  resizable
                  onSelectSlot={(event) => handleSelectSlot(event)}
                  onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
                  components={{
                    event: CustomEvent // Override the default Event component
                  }}
                  step={30}
                  eventPropGetter={eventStyleGetter}
                  min={CALENDAR_TIMINGS.MIN}
                  max={CALENDAR_TIMINGS.MAX}
                />
              </div>
            ) : (
              <DragAndDropCalendar
                defaultDate={defaultDate}
                defaultView={Views.DAY}
                // onEventDrop={moveEvent} // this event we will be used for drag and drop
                onEventResize={resizeEvent}
                views={views}
                events={calendarEvents}
                localizer={localizer}
                startAccessor="start"
                endAccessor="end"
                toolbar={false}
                formats={formats}
                scrollToTime={new Date()}
                selectable
                resizable
                onSelectSlot={(event) => handleSelectSlot(event)}
                onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
                components={{
                  event: CustomEvent // Override the default Event component
                }}
                step={30}
                eventPropGetter={eventStyleGetter}
                min={CALENDAR_TIMINGS.MIN}
                max={CALENDAR_TIMINGS.MAX}
              />
            )}
          </div>
        )}
        {showMyCalendar && (
          <div className={calendarView === CALENDER_VIEWS.DAY ? "staffDayView" : "staffWeekView"}>
            <DragAndDropCalendar
              defaultDate={calendarView === CALENDER_VIEWS.DAY ? defaultDate : getMomentDate(weekStartDate)}
              date={calendarView === CALENDER_VIEWS.DAY ? defaultDate : getMomentDate(weekStartDate)}
              defaultView={Views.DAY}
              view={calendarView}
              // onEventDrop={moveEvent} // this event we will be used for drag and drop
              onEventResize={resizeEvent}
              views={views}
              events={
                filterApplied
                  ? getAllEvents(onlyMyFilteredEvents, unAvailableDummyEvents)
                  : getAllEvents(onlyMyAppointments, unAvailableDummyEvents)
              }
              localizer={localizer}
              startAccessor="start"
              endAccessor="end"
              toolbar={false}
              formats={formats}
              scrollToTime={new Date()}
              selectable
              resizable
              onSelectSlot={(event) => handleSelectSlot(event)}
              onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
              components={{
                event: CustomEvent, // Override the default Event component

                week: {
                  header: CustomHeaderWeek
                }
              }}
              step={30}
              eventPropGetter={eventStyleGetter}
              min={CALENDAR_TIMINGS.MIN}
              max={CALENDAR_TIMINGS.MAX}
            />
          </div>
        )}
        <Popover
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
          sx={{
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.3)",
            "&.MuiPaper-root": {
              backgroundColor: "transparent",
              boxShadow: "none"
            },
            "&.MuiPopover-root": {
              backgroundColor: "rgba(0,0,0,0.3)"
            }
          }}
        >
          <AppointmentPopover
            sx={{ left: "1000" }}
            selectedEvent={selectedEvent}
            onClose={handleClose}
            isAppointmentCheckedIn={isAppointmentCheckedIn}
            fetchEvents={calendarView === CALENDER_VIEWS.WEEK ? fetchWeekEvents : fetchDayEvents}
            currentUserId={loggedinUserId}
            showMyCalendar={showMyCalendar}
            calendarView={calendarView}
            isAppointmentUpdated={isAppointmentUpdated}
            filters={filters}
            selectedFilter={selectedFilter}
          />
        </Popover>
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
            trainerId={currentUserId}
            handleCloseShowAddEvent={handleCloseShowAddEvent}
            fetchEvents={calendarView === CALENDER_VIEWS.WEEK ? fetchWeekEvents : fetchDayEvents}
            selectedLocation={selectedLocation?.locationId}
            isAppointmentOpen={isAppointmentOpen}
            setAppointmentOpen={setAppointmentOpen}
            isOpenSuccessPopup={isOpenSuccessPopup}
            setIsOpenSuccessPopup={setIsOpenSuccessPopup}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            successData={successData}
            setSuccessData={setSuccessData}
            setDate={calendarView === "week" ? setWeekStartDate : setDefaultDate}
            isWeekView={calendarView === "week"}
            selectedPractitionerSlots={selectedPractitionerSlots}
          />
        </Popover>
      </Box>
    </>
  );
};

CalenderView.propTypes = {
  event: PropTypes.shape({
    bounds: PropTypes.shape({
      x: PropTypes.number,
      y: PropTypes.number
    }),
    box: PropTypes.shape({
      x: PropTypes.number,
      y: PropTypes.number
    }),
    otherAppointmentTypeId: PropTypes.string
  })
};

export default CalenderView;

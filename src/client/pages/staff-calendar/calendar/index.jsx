import "@pages/calendar/react-big-calendar.css";
import React, { lazy, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Badge, Box, Button, Checkbox, Menu, MenuItem, Select, Typography } from "@mui/material";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import CustomPickersDay, {
  CustomHeaderWeek,
  HeaderDateDayView,
  HeaderDateWeekView
} from "./components/customPickersDay";
import { PickersDay, PickersDayProps } from "@mui/x-date-pickers/PickersDay";
import { getFullName, getInitials, getTrainerPrefColors } from "@utils/appointment";
import { getResourcesList, getWeeklyEventsList, calendarFilter } from "@redux/slices/universalCalendar.slice";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Backdrop from "@components/loader";
import CalendarStyles from "./calendarStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";

import { DATE_CONFIG } from "@config/app-config";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import Popover from "@mui/material/Popover";
import TuneIcon from "@mui/icons-material/Tune";
import calendarIconBlue from "@assets/images/svg/calendar-blue-icon.svg";
import dayjs from "dayjs";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import flatten from "lodash.flatten";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import { locales } from "@translations";
import moment from "moment";
import paidFlag from "@assets/images/svg/flag-icon-green.svg";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import { showSnackBar } from "@redux/slices/global";
import shuffleIcon from "@assets/images/svg/shuffle-icon.svg";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";

const AppointmentPopover = lazy(() => import("./components/appointmentPopover"));
const CustomFirstFlag = lazy(() => import("@pages/calendar/components/customFirstFlag"));
const DragAndDropCalendar = withDragAndDrop(Calendar);
const localizer = momentLocalizer(moment);
const FilterDialogTabs = lazy(() => import("@pages/calendar/components/filter/filterDialog"));
const CalenderView = () => {
  const currentRoute = window.location.pathname;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const currentUserId = navigations?.data?.employeeId;
  const [myEvents, setMyEvents] = useState([]);
  const [copyEvent, setCopyEvent] = useState(true);
  const [resourceMap, setResourceMap] = useState([]);
  const [isPopOver, setIsPopOver] = useState(null);
  const [defaultDate, setDefaultDate] = useState(new Date());
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [showMyCalendar, setShowMyCalendar] = useState(true);
  const [onlyMyAppointments, setOnlyMyAppointments] = useState([]);
  const [calendarView, setView] = useState("day");
  const [weekStartDate, setWeekStart] = useState(() => {
    const initialState = new Date();
    return moment(initialState).startOf("week").format();
  });
  const selectedLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));

  useEffect(() => {
    //   if (calendarView === "day") {
    //     setIsLoading(true);
    //     const tempEvents = [];
    //     const params = {
    //       date: moment(defaultDate).format(DATE_CONFIG.YEAR_DATE_FORMAT),
    //       locationId: selectedLocation?.locationId
    //     };
    //     dispatch(getResourcesList(params))
    //       .unwrap()
    //       .then((resp) => {
    //         if (resp?.length) {
    //           setResourceMap(resp);
    //           resp?.forEach((resource) => tempEvents?.push(resource?.appointments));
    //           tempEvents?.flat().forEach((event) => {
    //             event.resourceId = event?.practitionerId;
    //             delete event?.practitionerId;
    //             event.start = new Date(event?.timeSlot?.startTime);
    //             event.end = new Date(event?.timeSlot?.endTime);
    //           });
    //           setMyEvents(flatten(tempEvents));
    //           const onlyMyAppointments = flatten(tempEvents).filter((eve) => {
    //             if (eve.resourceId === Number(currentUserId)) return eve;
    //           });
    //           setOnlyMyAppointments(onlyMyAppointments);
    //         }
    //         setIsLoading(false);
    //       })
    //       .catch((err) => {
    //         dispatch(
    //           showSnackBar({
    //             open: true,
    //             message: err.message,
    //             type: "error"
    //           })
    //         );
    //         setIsLoading(false);
    //       });
    //   }
    fetchDayEvents();
  }, []);

  const fetchDayEvents = (date) => {
    // if (calendarView === "day") {
    setIsLoading(true);
    const tempEvents = [];
    const params = {
      date: date
        ? moment(date).format(DATE_CONFIG.YEAR_DATE_FORMAT)
        : moment(defaultDate).format(DATE_CONFIG.YEAR_DATE_FORMAT),
      locationId: selectedLocation?.locationId
    };
    dispatch(getResourcesList(params))
      .unwrap()
      .then((resp) => {
        if (resp?.length) {
          setResourceMap(resp);
          resp?.forEach((resource) => tempEvents?.push(resource?.appointments));
          tempEvents?.flat().forEach((event) => {
            event.resourceId = event?.practitionerId;
            delete event?.practitionerId;
            event.start = new Date(event?.timeSlot?.startTime);
            event.end = new Date(event?.timeSlot?.endTime);
          });
          setMyEvents(flatten(tempEvents));
          const onlyMyAppointments = flatten(tempEvents).filter((eve) => {
            if (eve.resourceId === Number(currentUserId)) return eve;
          });
          setOnlyMyAppointments(onlyMyAppointments);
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
    // }
  };

  const fetchWeekEvents = (weekStart) => {
    if (calendarView === "week") {
      setIsLoading(true);
      const data = {};
      data.endDate = moment(weekStartDate).endOf("week").format(DATE_CONFIG.YEAR_DATE_FORMAT);
      data.startDate = moment(weekStartDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
      data.employeeId = navigations?.data?.employeeId;
      data.locationId = selectedLocation?.locationId;
      const tempEvents = [];
      dispatch(getWeeklyEventsList(data))
        .then((resp) => {
          if (resp?.payload?.length) {
            resp?.payload?.forEach((resource) => tempEvents?.push(resource?.appointments));
            tempEvents?.flat().forEach((event) => {
              event.resourceId = event?.practitionerId;
              delete event?.practitionerId;
              event.start = new Date(event?.timeSlot?.startTime);
              event.end = new Date(event?.timeSlot?.endTime);
            });
            setOnlyMyAppointments(flatten(tempEvents));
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
    }
  };

  // useEffect(() => {
  //   if (calendarView === "week") {
  //     setIsLoading(true);
  //     const data = {};
  //     data.endDate = moment(weekStartDate).endOf("week").format(DATE_CONFIG.YEAR_DATE_FORMAT);
  //     data.startDate = moment(weekStartDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
  //     data.employeeId = navigations?.data?.employeeId;
  //     data.locationId = defaulLocation[0]?.locationId;
  //     const tempEvents = [];
  //     dispatch(getWeeklyEventsList(data))
  //       .then((resp) => {
  //         if (resp?.payload?.length) {
  //           resp?.payload?.forEach((resource) => tempEvents?.push(resource?.appointments));
  //           tempEvents?.flat().forEach((event) => {
  //             event.resourceId = event?.practitionerId;
  //             delete event?.practitionerId;
  //             event.start = new Date(event?.timeSlot?.startTime);
  //             event.end = new Date(event?.timeSlot?.endTime);
  //           });
  //           setOnlyMyAppointments(flatten(tempEvents));
  //         }
  //         setIsLoading(false);
  //       })
  //       .catch((err) => {
  //         dispatch(
  //           showSnackBar({
  //             open: true,
  //             message: err.message,
  //             type: "error"
  //           })
  //         );
  //         setIsLoading(false);
  //       });
  //   }
  // }, [weekStartDate, calendarView]);

  const eventStyleGetter = (event, start, end, isSelected) => {
    const style = {
      background: getTrainerPrefColors(event.trainerPref).primaryColor,
      borderRadius: "4px",
      border: "none",
      margin: "3px",
      padding: "0px 6px 4px 22px",
      borderLeft: `3px solid ${getTrainerPrefColors(event.trainerPref).secondaryColor}`
    };

    return {
      style
    };
  };

  const moveEvent = useCallback(
    ({ event, start, end, resourceId, isAllDay: droppedOnAllDaySlot = false }) => {
      const { allDay } = event;
      if (!allDay && droppedOnAllDaySlot) {
        event.allDay = true;
      }

      setMyEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end, resourceId, allDay }];
      });
    },
    [setMyEvents, copyEvent]
  );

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

  const getEventServicesFormatted = (services) => {
    return services?.map((item) => {
      const serviceName = item?.name;
      const addOnsLength = item?.addOn ? item?.addOn?.length : 0;
      return `${serviceName} + ${addOnsLength}  ${locales[language].ADDONS}`;
    });
  };

  const getTimeDurationFormatted = (startDate, endDate) => {
    // Format start time
    const startTime = startDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    // Format end time
    const endTime = endDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    // Calculate duration in minutes
    const duration = Math.round((endDate - startDate) / 1000 / 60);

    // Construct the final output string
    return `${startTime.toUpperCase()} - ${endTime.toUpperCase()} | ${duration} Min`;
  };

  const resourceTitleAccessor = (resource) => {
    // Return a JSX element with the custom resource title component
    return (
      <Box sx={CalendarStyles().resourceHeader}>
        <Badge
          badgeContent={resource?.appointments?.length}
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
            {getInitials(`${resource?.trainerFirstName} ${resource?.trainerLastName}`)}
          </Box>
        </Badge>

        <Box sx={{ marginLeft: "14px" }}>
          <Typography component="div" sx={CalendarStyles().resourceTitle}>
            {resource?.trainerFirstName}
          </Typography>
          <Typography sx={CalendarStyles().resourceSkills}>{resource?.resourceSkill}</Typography>
        </Box>
      </Box>
    );
  };

  const CustomEvent = ({ event }) => {
    return (
      <>
        <Box
          component="div"
          onMouseOver={(e) => {
            setSelectedEvent(event);
            setIsPopOver(e.target);
          }}
          sx={{ position: "relative" }}
        >
          <Box component="div">
            {event?.isPaid && <img src={paidFlag} alt="Paid Flag" style={CalendarStyles().paidFlag} />}
            {event?.isFirstAppointment ? (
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
                  marginLeft: "8px",
                  fontWeight: "600",
                  fontSize: "12px",
                  lineHeight: "18px",
                  textIndent: 0, // Adjust this value based on the desired leading
                  color: getTrainerPrefColors(event?.trainerPref).secondaryColor
                }}
              >
                {getFullName(event?.clientFirstName, event?.clientLastName)}
              </Typography>
              {event?.trainerPref ? (
                <Typography component="span" sx={CalendarStyles().trainerPrefText}>
                  {event?.trainerPref}
                </Typography>
              ) : (
                ""
              )}
            </Box>

            <Typography component="span" sx={CalendarStyles().clientTypeText}>
              {event?.clientType}
            </Typography>
            <Typography sx={CalendarStyles().eventServiceText}>{getEventServicesFormatted(event?.services)}</Typography>
            <Typography sx={CalendarStyles().eventDurationText}>
              {getTimeDurationFormatted(event?.start, event?.end)}
            </Typography>
          </Box>
          <Box sx={CalendarStyles().shuffelIcon}>
            <img src={shuffleIcon} />
          </Box>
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
    setIsPopOver(null);
  };
  const handleBeforeDay = () => {
    const lastDate = new Date(moment(defaultDate).add(-1, "days"));
    setDefaultDate(lastDate);
    fetchDayEvents(lastDate);
    setWeekStart(moment(lastDate).startOf("week").format());
  };

  const handleNextDay = () => {
    const nextDate = new Date(moment(defaultDate).add(1, "days"));
    setDefaultDate(nextDate);
    fetchDayEvents(nextDate);
    setWeekStart(moment(nextDate).startOf("week").format());
  };

  const showOnlyMyCalendar = () => {
    if (calendarView === "week") {
      setView("day");
      fetchDayEvents();
    }
    setShowMyCalendar(!showMyCalendar);
  };
  const changeCalendarView = (e) => {
    setView(e.target.value.toString());
    if (e.target.value.toString().includes("week")) {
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
    const prevWeek = new Date(moment(weekStartDate).add(-7, "days"));
    setWeekStart(prevWeek);
    fetchWeekEvents(prevWeek);
  };
  const handleNextWeek = () => {
    const nextWeek = new Date(moment(weekStartDate).add(7, "days"));
    setWeekStart(nextWeek);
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
    const date = new Date(val);
    setDefaultDate(date);
    setWeekStart(moment(date).startOf("week").format());
    if (view === "week") {
      fetchWeekEvents(moment(date).startOf("week").format());
    } else {
      fetchDayEvents(date);
    }
    setDateAnchorEl(null);
  };

  //filter functionality
  const [openFilter, setOpenFilter] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [filterApplied, setFilterApplied] = useState(false);
  const [filters, setFilters] = useState({});
  const [onlyMyFilterdEvents, setOnlyMyFilteredEvents] = useState([]);
  const filterData = (req) => {
    setDefaultDate(req.date.$d);
    req.date = moment(req.date.$d).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    setFilters(req);
    fetchFilteredEvents(req);
  };

  const fetchFilteredEvents = (requset) => {
    setIsLoading(true);
    const tempEvents = [];
    dispatch(calendarFilter(requset))
      .unwrap()
      .then((resp) => {
        if (resp?.length) {
          setFilteredResources(resp);
          resp?.forEach((resource) => tempEvents.push(resource?.appointments));
          if (tempEvents?.length > 0) {
            tempEvents?.flat().forEach((event) => {
              event.resourceId = event?.practitionerId;
              delete event?.practitionerId;
              event.start = new Date(event?.timeSlot?.startTime);
              event.end = new Date(event?.timeSlot?.endTime);
            });
          }
          const onlyMyAppointments = flatten(tempEvents).filter((eve) => {
            if (eve.resourceId === Number(currentUserId)) return eve;
          });
          setOnlyMyFilteredEvents(onlyMyAppointments);
        }
        setOpenFilter(false);
        setFilteredData(flatten(tempEvents));
        setFilterApplied(true);
        setIsLoading(false);
        if (showMyCalendar) setShowMyCalendar(false);
        if (view === "week") setView("day");
      })
      .catch((err) => {
        setOpenFilter(false);
        setIsLoading(false);
      });
  };
  return !isLoading ? (
    <>
      <FilterDialogTabs
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        practitionersData={resourceMap}
        filterData={filterData}
        setOpenFilter={setOpenFilter}
        setFilterApplied={setFilterApplied}
        filters={filters}
        fetchEventsList={fetchDayEvents}
        setFilters={setFilters}
      />
      <Box sx={CalendarStyles().calendarHeaderContainer}>
        <Typography sx={CalendarStyles().totalAppointmentsText}>
          {!showMyCalendar ? myEvents?.length : onlyMyAppointments.length} {locales[language].APPOINTMENTS_TODAY}
        </Typography>
        <Box sx={CalendarStyles().calendarDateContainer}>
          <img
            src={leftArrowPurple}
            onClick={() => {
              calendarView === "day" && handleBeforeDay();
              calendarView === "week" && handleBeforeWeek();
            }}
            style={CalendarStyles().leftArrowImg}
          />
          <Box onClick={handleClick}>
            {showMyCalendar && calendarView === "week"
              ? HeaderDateWeekView(weekStartDate, endOfWeek)
              : HeaderDateDayView(defaultDate)}
          </Box>
          <img
            src={rightArrowPurple}
            onClick={() => {
              calendarView === "day" && handleNextDay();
              calendarView === "week" && handleNextWeek();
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
          sx={{ backgroundColor: "rgba(0,0,0,0.3)", ".MuiPaper-root": { backgroundColor: "#fafafa" } }}
        >
          {calendarView === "day" && (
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
          {calendarView === "week" && (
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
            onClick={showOnlyMyCalendar}
          >
            {locales[language].ONLY_MY_CALENDAR} <img src={calendarIconBlue} style={CalendarStyles().tuneIcon} />
          </Button>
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
              <TuneIcon sx={CalendarStyles().tuneIcon} />
            </Button>
            <Menu
              id="basic-menu"
              anchorEl=""
              open=""
              onClose=""
              MenuListProps={{
                "aria-labelledby": "basic-button"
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
              width: "145px",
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
              value={"day"}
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
      <Box sx={CalendarStyles().calendarContainer}>
        {!showMyCalendar && (
          <DragAndDropCalendar
            defaultDate={defaultDate}
            defaultView={Views.DAY}
            onEventDrop={moveEvent}
            onEventResize={resizeEvent}
            views={views}
            events={filterApplied ? filteredData : myEvents}
            localizer={localizer}
            resourceIdAccessor={"practitionerId"}
            resources={filterApplied ? filteredResources : resourceMap}
            resourceTitleAccessor={resourceTitleAccessor}
            startAccessor="start"
            endAccessor="end"
            toolbar={false}
            formats={formats}
            scrollToTime={new Date()}
            selectable
            resizable
            onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
            components={{
              event: CustomEvent // Override the default Event component
            }}
            step={30}
            eventPropGetter={eventStyleGetter}
          />
        )}
        {showMyCalendar && (
          <DragAndDropCalendar
            defaultDate={calendarView === "day" ? defaultDate : new Date(weekStartDate)}
            date={calendarView === "day" ? defaultDate : new Date(weekStartDate)}
            defaultView={Views.DAY}
            view={calendarView}
            onEventDrop={moveEvent}
            onEventResize={resizeEvent}
            views={views}
            events={filterApplied ? onlyMyFilterdEvents : onlyMyAppointments}
            localizer={localizer}
            startAccessor="start"
            endAccessor="end"
            toolbar={false}
            formats={formats}
            scrollToTime={new Date()}
            selectable
            resizable
            onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
            components={{
              event: CustomEvent, // Override the default Event component

              week: {
                header: CustomHeaderWeek
              }
            }}
            step={30}
            eventPropGetter={eventStyleGetter}
          />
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
          sx={CalendarStyles().popOverMainContainer}
        >
          <AppointmentPopover selectedEvent={selectedEvent} onClose={handleClose} />
        </Popover>
      </Box>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default CalenderView;

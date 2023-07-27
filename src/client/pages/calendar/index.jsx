import "./react-big-calendar.css";
import React, { lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Badge, Box, Button, Checkbox, FormControlLabel, FormGroup, Menu, MenuItem, Typography } from "@mui/material";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import { getFullName, getInitials, getTrainerPrefColors } from "@utils/appointment";

import Backdrop from "@components/loader";
import CalendarStyles from "./calendarStyleConstants";
import CommonStyleConstants from "../../components/CommonStyleConstants";
import { DATE_CONFIG, APPOINTMENT_SORTING } from "@config/app-config";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import Popover from "@mui/material/Popover";
import TuneIcon from "@mui/icons-material/Tune";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";
import dayjs from "dayjs";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import flatten from "lodash.flatten";
import { getResourcesList, calendarFilter } from "@redux/slices/universalCalendar.slice";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import { locales } from "@translations";
import moment from "moment";
import paidFlag from "@assets/images/svg/flag-icon-green.svg";
import popoverBgImage from "@assets/images/appointment-details-popup.png";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import { showSnackBar } from "@redux/slices/global";
import shuffleIcon from "@assets/images/svg/shuffle-icon.svg";
import sortIconBlue from "@assets/images/svg/sort-icon-blue.svg";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import { useLocation } from "react-router-dom";

const AppointmentPopover = lazy(() => import("./components/popover/appointmentPopover"));
const ShowAddEventPopover = lazy(() => import("./components/popover/showAddEventPopover"));
const FilterDialogTabs = lazy(() => import("./components/filter/filterDialog"));
const CustomFirstFlag = lazy(() => import("./components/customFirstFlag"));
const DragAndDropCalendar = withDragAndDrop(Calendar);
const localizer = momentLocalizer(moment);

const CalenderView = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const location = useLocation();
  const selectedDate = location?.state?.selectedDate;

  const [pactitionerEvents, setPractitionerEvents] = useState([]);
  const [copyEvent, setCopyEvent] = useState(true);
  const [resourceMap, setResourceMap] = useState([]);
  const [isPopOver, setIsPopOver] = useState(null);
  const [defaultDate, setDefaultDate] = useState(selectedDate || new Date());
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [popOverPosition, setPopOverPosition] = useState({});
  const [selectedEmptySlot, setSelectedEmptySlot] = useState({});
  const [isReschuduled, setIsReschuduled] = useState(false);
  const userLocationRoles = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles"));
  const defaulLocation = userLocationRoles?.filter((location) => location?.isDefault === true);

  const fetchEventsList = () => {
    setIsLoading(true);
    const tempEvents = [];
    const params = {
      date: moment(defaultDate).format(DATE_CONFIG.YEAR_DATE_FORMAT),
      locationId: defaulLocation?.length && defaulLocation[0]?.locationId
    };
    dispatch(getResourcesList(params))
      .unwrap()
      .then((resp) => {
        if (resp?.length) {
          console.log(resp);
          setResourceMap(resp);
          resp.forEach((resource) => tempEvents.push(resource?.appointments));
          if (tempEvents?.length > 0) {
            tempEvents?.flat().forEach((event) => {
              event.resourceId = event?.practitionerId;
              delete event?.practitionerId;
              event.start = new Date(event?.timeSlot?.startTime);
              event.end = new Date(event?.timeSlot?.endTime);
            });
            setPractitionerEvents(flatten(tempEvents));
          }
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
  const isSkip = useRef(true);
  useEffect(() => {
    if (isSkip.current) {
      isSkip.current = false;
      return;
    }
    if (defaultDate || isReschuduled) {
      fetchEventsList();
    }
  }, [isReschuduled]);

  const isAppointmentUpdated = () => {
    setIsReschuduled(true);
    handleClose();
  };
  // filter changes
  const [anchorElMenu, setAnchorElMenu] = useState(null);
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const handleCheckboxChange = (event, id) => {
    const isChecked = event.target.checked;
    setSelectedIds((prevSelectedIds) => {
      if (isChecked) {
        return [...prevSelectedIds, id];
      } else {
        return prevSelectedIds.filter((selectedId) => selectedId !== id);
      }
    });
  };

  const handleSelectSlot = (event, e) => {
    setSelectedEmptySlot(event);
    setShowAddEvent(true);
    const position = {
      x: event?.box?.x,
      y: event?.box?.y
    };
    setPopOverPosition(position);
  };
  const handleCloseShowAddEvent = () => {
    setShowAddEvent(false);
  };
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

      setPractitionerEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end, resourceId, allDay }];
      });
    },
    [setPractitionerEvents, copyEvent]
  );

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

  const getEventServicesFormatted = (services) => {
    if (services?.length > 0) {
      return services?.map((item) => {
        const serviceName = item?.name;
        const addOnsLength = item?.addOn ? item?.addOn?.length : 0;
        return `${serviceName} + ${addOnsLength}  ${locales[language].ADDONS}`;
      });
    }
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
          {event?.isRecurring ? (
            <Box sx={CalendarStyles().shuffelIcon}>
              <img src={shuffleIcon} />
            </Box>
          ) : (
            ""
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
  const handleClose = (isCheckInUpdated) => {
    if (isCheckInUpdated) {
      fetchEventsList();
    }
    setIsPopOver(null);
    setSelectedEvent(null);
  };
  const handleBeforeDay = () => {
    const lastDate = new Date(moment(defaultDate).add(-1, "days"));
    setDefaultDate(lastDate);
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
  const [filterApplied, setFilterApplied] = useState(false);
  const [filters, setFilters] = useState({});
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
        }
        setOpenFilter(false);
        setFilteredData(flatten(tempEvents));
        setFilterApplied(true);
        setIsLoading(false);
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
        fetchEventsList={fetchEventsList}
        setFilters={setFilters}
      />
      <Box sx={CalendarStyles().calendarHeaderContainer}>
        <Typography sx={CalendarStyles().totalAppointmentsText}>
          {pactitionerEvents?.length} {locales[language].APPOINTMENTS_TODAY}
        </Typography>
        <Box sx={CalendarStyles().calendarDateContainer}>
          <img
            src={leftArrowPurple}
            onClick={() => {
              handleBeforeDay();
            }}
            style={CalendarStyles().leftArrowImg}
          />
          <Box onClick={handleClick}>
            <Box sx={{ display: "flex" }}>
              <img src={calendarIcon} style={CalendarStyles().leftArrowImg} />
              {moment(defaultDate).format(DATE_CONFIG.DATE_AND_MONTH_FORMAT)}{" "}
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
          sx={{
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.3)",
            "&.MuiPaper-root": {
              backgroundColor: "#fafafa"
            }
          }}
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
            >
              <MenuItem sx={(CalendarStyles().filterListBg, { display: "flex-root" })}>
                <FormGroup>
                  {APPOINTMENT_SORTING?.map(({ id, name }) => (
                    <FormControlLabel
                      key={id}
                      control={
                        <Checkbox
                          sx={CalendarStyles().checkboxStyle}
                          checked={selectedIds.includes(id)}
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
              <TuneIcon sx={CalendarStyles().tuneIcon} />
            </Button>
          </Box>
        </Box>
      </Box>
      <Box sx={CalendarStyles().calendarContainer}>
        <DragAndDropCalendar
          defaultDate={defaultDate}
          defaultView={Views.DAY}
          onEventDrop={moveEvent}
          onEventResize={resizeEvent}
          views={views}
          events={filterApplied ? filteredData : pactitionerEvents}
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
          onSelectSlot={(event, e) => handleSelectSlot(event, e)}
          onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
          components={{
            event: CustomEvent // Override the default Event component
          }}
          step={30}
          eventPropGetter={eventStyleGetter}
        />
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
          sx={{
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.3)",
            ".MuiPaper-root": { backgroundColor: "#fafafa" }
          }}
        >
          <AppointmentPopover
            selectedEvent={selectedEvent}
            onClose={handleClose}
            isAppointmentUpdated={isAppointmentUpdated}
          />
        </Popover>
        {/* For Showing ADD Event and Other */}
        <Popover
          open={showAddEvent}
          anchorEl={showAddEvent}
          onClose={handleCloseShowAddEvent}
          anchorOrigin={{
            vertical: popOverPosition?.y,
            horizontal: popOverPosition?.x
          }}
        >
          <ShowAddEventPopover event={selectedEmptySlot} onClose={handleCloseShowAddEvent} />
        </Popover>
      </Box>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default CalenderView;

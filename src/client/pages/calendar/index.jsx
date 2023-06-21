import "./react-big-calendar.css";

import {
  Box,
  Tooltip,
  Grid,
  Typography,
  Badge,
  Button,
  Menu,
  MenuItem,
  Checkbox,
  IconButton,
  Divider
} from "@mui/material";
import CommonStyleConstants from "../../components/CommonStyleConstants";
// import Grid from "@mui/material/Grid";
import CalendarStyles from "./calendarStyleConstants";
import { locales } from "@translations";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { DATE_CONFIG } from "@config/app-config";
import CloseIcon from "@mui/icons-material/Close";
import TuneIcon from "@mui/icons-material/Tune";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import React, { useCallback, useMemo, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Popover from "@mui/material/Popover";
import InputLabel from "@mui/material/InputLabel";
import PropTypes from "prop-types";
import moment from "moment";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";
import sortIconBlue from "@assets/images/svg/sort-icon-blue.svg";
import shuffleIcon from "@assets/images/svg/shuffle-icon.svg";
import flagIconRed from "@assets/images/svg/flag-icon-red.svg";
// import flagIconBlue from "@assets/images/svg/flag-icon-blue.svg";
import { getResourcesList, getEventList } from "../../redux/slices/universalCalendar.slice";
import { showSnackBar } from "@redux/slices/global";
import { SingleInputTimeRangeField } from "@mui/x-date-pickers-pro/SingleInputTimeRangeField";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const DragAndDropCalendar = withDragAndDrop(Calendar);

const localizer = momentLocalizer(moment);

const CalenderView = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [myEvents, setMyEvents] = useState([]);
  const [copyEvent, setCopyEvent] = useState(true);
  const [resourceMap, setResourceMap] = useState([]);
  const [isPopOver, setIsPopOver] = useState(null);
  const [defaultDate, setDefaultDate] = useState(new Date());
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(getResourcesList())
        // dispatch(fetchResourceDeteailsThunk())
        .unwrap()
        .then((resp) => {
          setResourceMap(resp);
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
        });
    };
  }, []);

  useEffect(() => {
    return () => {
      dispatch(getEventList())
        // dispatch(fetchResourceDeteailsThunk())
        .unwrap()
        .then((resp) => {
          resp.forEach((event) => {
            event.start = new Date(event.start);
            event.end = new Date(event.end);
          });
          setMyEvents(resp);
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
        });
    };
  }, [defaultDate]);

  const toggleCopyEvent = useCallback(() => setCopyEvent((val) => !val), []);

  const eventStyleGetter = (event, start, end, isSelected) => {
    const style = {
      background: getTrainerPrefColors(event.trainerPref).primaryColor,
      borderRadius: "4px",
      border: "none",
      margin: "3px",
      padding: "0px 6px 4px 8px",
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
        day: true
      },
      formats: {
        // the 'date' on each day cell of the 'month' view
        dateFormat: "D",
        // the day of the week header in the 'month' view
        // weekdayFormat: (date, culture, localizer) => localizer.format(date, "dddd", culture),
        // the day header in the 'week' and 'day' (Time Grid) views
        dayFormat: (date, culture, localizer) => localizer.format(date, "dddd", culture),
        // the time in the gutter in the Time Grid views
        timeGutterFormat: (date, culture, localizer) => localizer.format(date, "hh:mm a", culture)
      }
    }),
    []
  );

  // const { defaultDate, scrollToTime } = useMemo(
  //   () => ({
  //     defaultDate: new Date(),
  //     scrollToTime: new Date()
  //   }),
  //   []
  // );

  const getEventServicesFormatted = (services) => {
    const inputString = services.map((item) => item).join(" + ");

    // Split the input string by "+"
    const parts = inputString.split(" + ");

    // Filter out the "Bodywork" and "50 min" parts
    const mainPart = parts.filter((part) => !part.includes("Addon")).join(" + ");

    // Filter out the "Addon" parts and count them
    const addonCount = parts.filter((part) => part.includes("Addon")).length;

    return `${mainPart} ${addonCount > 0 ? `+ ${addonCount} Add ons` : ""}`;
  };

  const getTimeDurationFormatted = (startDate, endDate) => {
    // Format start time
    const startTime = startDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });

    // Format end time
    const endTime = endDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });

    // Calculate duration in minutes
    const duration = Math.round((endDate - startDate) / 1000 / 60);

    // Construct the final output string
    return `${startTime.toUpperCase()} - ${endTime.toUpperCase()} | ${duration} Min`;
  };

  const getTrainerPrefColors = (genderPreference) => {
    switch (genderPreference) {
      case "Male":
        return { primaryColor: "#EDF2FA", secondaryColor: "#4F7BD0" };
      case "Female":
        return { primaryColor: "#F9DBE2", secondaryColor: "#DF4970" };
      case "Non Binary":
        return { primaryColor: "#F3F1FC", secondaryColor: "#8C71DF" };
      case "Any":
        return { primaryColor: "#E4FAF4", secondaryColor: "#56D8B7" };
      case "Request":
        return { primaryColor: "#FFDBDC", secondaryColor: "#F26469" };
      default:
        return { primaryColor: "#FFF2DA", secondaryColor: "#FFBF45" };
    }
  };

  const getInitials = (fullName) => {
    const names = fullName.split(" ");
    let initials = "";

    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      if (name.length > 0) {
        initials += name[0].toUpperCase();
      }
    }

    return initials;
  };

  const resourceTitleAccessor = (resource) => {
    // Return a JSX element with the custom resource title component
    return (
      <Box sx={{ display: "flex" }}>
        <Badge
          badgeContent={myEvents?.filter((x) => x.resourceId === resource.resourceId)?.length}
          sx={{
            "& .MuiBadge-badge": {
              color: "#fff",
              backgroundColor: "#16D5A5"
            }
          }}
        >
          <Box
            sx={{
              width: "35px",
              height: "35px",
              background: "#F5F6FA",
              color: "#8C71DF",
              borderRadius: "18px",
              lineHeight: "34px",
              marginLeft: "14px"
            }}
          >
            {getInitials(`${resource.trainerFirstName} ${resource.trainerLastName}`)}
          </Box>
        </Badge>

        <Box sx={{ marginLeft: "14px" }}>
          <Typography
            component="div"
            sx={{
              width: "36px",
              height: "16px",
              marginTop: "3px",
              fontWeight: "700",
              fontSize: "12px",
              color: "#2C2E48"
            }}
          >
            {resource.trainerFirstName}
          </Typography>
          <Typography
            sx={{
              width: "12px",
              height: "16px",
              marginTop: "3px",
              fontWeight: "400",
              fontSize: "12px",
              color: "#A1A2AE"
            }}
          >
            {resource.resourceSkill}
          </Typography>
        </Box>
      </Box>
    );
  };

  const CustomEvent = ({ event }) => {
    return (
      <>
        <Box component="div">
          <Box sx={{ textAlign: "end" }}>
            <img src={flagIconRed} />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography
              component="span"
              sx={{
                fontWeight: "600",
                fontSize: "12px",
                lineHeight: "18px",
                textIndent: 0, // Adjust this value based on the desired leading
                color: getTrainerPrefColors(event.trainerPref).secondaryColor
              }}
            >
              {event.clientName}
            </Typography>
            <Typography
              component="span"
              sx={{
                padding: "4px 9px",
                background: "rgba(255, 255, 255, 0.5)",
                border: "0.6px solid #FFFFFF",
                borderRadius: "55px",
                height: "20px",
                color: "#737485",
                fontSize: "10px",
                fontWeight: "600",
                lineHeight: "12px",
                textTransform: "uppercase"
              }}
            >
              {event.trainerPref}
            </Typography>
          </Box>

          <Typography
            component="span"
            sx={{
              fontWeight: "400",
              fontSize: "10px",
              lineHeight: "18px",
              textIndent: 0, // Adjust this value based on the desired leading
              color: "#737485",
              marginTop: "8px"
            }}
          >
            {event.clientType}
          </Typography>
          <Typography
            sx={{
              fontWeight: "400",
              fontSize: "12px",
              lineHeight: "16px",
              textIndent: 0, // Adjust this value based on the desired leading
              color: "#232429",
              marginTop: "8px"
            }}
          >
            {getEventServicesFormatted(event.services)}
          </Typography>
          <Typography
            sx={{
              fontWeight: "400",
              fontSize: "12px",
              lineHeight: "18px",
              textIndent: 0, // Adjust this value based on the desired leading
              color: "#44455D",
              marginTop: "8px"
            }}
          >
            {getTimeDurationFormatted(event.start, event.end)}
          </Typography>
        </Box>
        <Box sx={{ textAlign: "end", marginTop: "16px" }}>
          <img src={shuffleIcon} />
        </Box>
      </>
    );
  };


  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [selectedEvent, setSelectedEvent] = useState({});
  const handleSelectedEvent = (event, e) => {
    console.log("Event Data", event);
    setSelectedEvent(event);
    setStartTime(event.start);
    setEndTime(event.end);
    setEventDate(event.start);
    // setEndTime(getMilitaryTime(end));
    // setSlotDate(getDateTime(start, false));
    // setLocationName(title);
    setIsPopOver(e.target);
  };
  const open = Boolean(isPopOver);
  const popOverId = open ? "simple-popover" : undefined;
  const handleClose = () => {
    setIsPopOver(null);
  };
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
        <Typography
          sx={{
            fontWeight: "700",
            fontSize: "18px",
            lineHeight: "22px",
            textTransform: "capitalize",
            color: "#E56D8D"
          }}
        >
          {myEvents?.length} {locales[language].APPOINTMENTS_TODAY}
        </Typography>
        <Box sx={{ fontFamily: "Poppins", fontWeight: "600", fontSize: "18px", lineHeight: "18px", color: "#39383B" }}>
          <img
            src={leftArrowPurple}
            onClick={() => setDefaultDate(moment(defaultDate).add(-1, "days"))}
            style={{ marginRight: "8px", marginTop: "8px" }}
          />
          <img src={calendarIcon} style={{ marginRight: "8px", marginTop: "8px" }} />
          {moment(defaultDate).format(DATE_CONFIG.DATE_AND_MONTH_FORMAT)}{" "}
          {/* {moment(defaultDate).format(DATE_CONFIG.DATE_MONTH_FORMAT)}{" "} */}
          <span style={{ color: "#84858F" }}>{moment(defaultDate).format(DATE_CONFIG.DATE_YEAR_FORMAT)}</span>
          <img
            src={rightArrowPurple}
            onClick={() => setDefaultDate(moment(defaultDate).add(1, "days"))}
            style={{ marginLeft: "8px", marginTop: "8px" }}
          />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
          <Button
            id="basic-button"
            size="medium"
            aria-controls=""
            aria-haspopup="true"
            aria-expanded=""
            sx={CommonStyleConstants().filterButton}
          >
            <img src={sortIconBlue} style={CalendarStyles().tuneIcon} /> Sort By{" "}
            <KeyboardArrowDownIcon sx={CalendarStyles().keyBoardArrowDown} />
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
                Name
              </Box>
            </MenuItem>
          </Menu>
          <Button
            id="basic-button"
            size="medium"
            aria-controls=""
            aria-haspopup="true"
            aria-expanded=""
            sx={CommonStyleConstants().filterButton}
          >
            <TuneIcon sx={CalendarStyles().tuneIcon} /> Filter
            <KeyboardArrowDownIcon sx={CalendarStyles().keyBoardArrowDown} />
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
                Name
              </Box>
            </MenuItem>
          </Menu>
        </Box>
      </Box>
      <Box sx={{ width: "100%", backgroundColor: "#fff" }}>
        <DragAndDropCalendar
          defaultDate={defaultDate}
          defaultView={Views.DAY}
          onEventDrop={moveEvent}
          onEventResize={resizeEvent}
          views={views}
          events={myEvents}
          localizer={localizer}
          resourceIdAccessor="resourceId"
          resources={resourceMap}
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
          step={15}
          eventPropGetter={eventStyleGetter}
        />
        <Popover
          id={popOverId}
          open={open}
          anchorEl={isPopOver}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "center",
            horizontal: "right"
          }}
          sx={{ width: "100%", height: "100%" }}
        >
          <Box sx={{ flexGrow: 1, padding: "10px" }}>
            <Grid container spacing={1}>
              <Grid item xs={1}>
                <img src="s" />
              </Grid>
              <Grid item xs={8} sx={{ textAlign: "left" }}>
                <Typography
                  component="div"
                  sx={{
                    fontWeight: "700",
                    fontSize: "12px"
                  }}
                >
                  {selectedEvent?.clientName}{" "}
                  <span style={{ color: "lightgray", fontSize: "12px", fontWeight: "300" }}>
                    ({selectedEvent?.clientType})
                  </span>
                </Typography>
              </Grid>
              <Grid item xs={3} sx={{ textAlign: "end" }}>
                <IconButton size="small" aria-label="close" color="light-gray" onClick={handleClose}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Grid>
            </Grid>

            <Divider sx={{ ml: 2, mr: 2 }}></Divider>
            <br />

            <Grid container spacing={1}>
              <Grid item xs={6}>
                <DatePicker label="Date" value={dayjs(eventDate)} onChange={(newValue) => console.log(newValue)} />
              </Grid>
              <Grid item xs={6}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <SingleInputTimeRangeField
                    label="Time Slots"
                    value={[dayjs(startTime), dayjs(endTime)]}
                    onChange={(newValue) => console.log(newValue[0].$d)}
                  />
                  {/* <div>{value.toLocaleString()}</div> */}
                </LocalizationProvider>
              </Grid>
            </Grid>
            <br />
            <Grid container spacing={1}>
              <Grid item>
                <div>{locales[language].SERVICES}</div>
                <p>{selectedEvent?.services ? selectedEvent.services[0] : ""}</p>
              </Grid>
            </Grid>
            <br />
            <Grid container spacing={1}>
              <Grid item>
                <div>{locales[language].ADD_ONS}</div>
                <p>{selectedEvent?.services?.slice(1).join(",")}</p>
              </Grid>
            </Grid>
            <br />
            <Grid container spacing={1}>
              <Grid item xs={3}>
                <div>{locales[language].NOTES}</div>
                <p>{selectedEvent?.services?.notes}</p>
              </Grid>
            </Grid>

            <Grid container spacing={1} justifyContent="flex-end" alignItems="center">
              <Grid item xs={3}>
                <Button
                  autoFocus
                  onClick={{}}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1
                  }}
                >
                  View Details
                </Button>
              </Grid>
              <Grid item xs={3}>
                <Button
                  disabled="true"
                  autoFocus
                  onClick={{}}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1
                  }}
                >
                  Save
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Popover>
      </Box>
    </>
  );
};

export default CalenderView;

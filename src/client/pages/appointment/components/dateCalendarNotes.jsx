import React, { useEffect, useRef, useState } from "react";
import Badge from "@mui/material/Badge";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { PickersDay } from "@mui/x-date-pickers/PickersDay";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
import { Paper, Typography, Divider, Grid, Box } from "@mui/material";
import map from "lodash.map";
import filter from "lodash.filter";
import { useDispatch, useSelector } from "react-redux";
import { calanderNotesList } from "@redux/slices/customAvaiablity.slice";
import { getDayFromDates, getMonthFromDate, getYearFromDate } from "@utils/date";
import { locales } from "@translations";
import PropTypes from "prop-types";
import dayjs from "dayjs";
import { DATE_CONFIG } from "@config/app-config";
import AppointmentStyles from "../AppointmentStyleConstants";
import { first as _first, isEmpty } from "lodash";
import moment from "moment";

function ServerDay(props) {
  const { highlightedDays = [], day, ...other } = props;
  const isSelected = !props.outsideCurrentMonth && highlightedDays.indexOf(props.day.date()) >= 0;
  return (
    <Badge
      key={props.day.toString()}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right"
      }}
      color="primary"
      overlap="circular"
      sx={AppointmentStyles().badgeCircle}
      variant={isSelected ? "dot" : ""}
    >
      <PickersDay {...other} day={day} />
    </Badge>
  );
}

ServerDay.propTypes = {
  /**
   * The date to show.
   */
  day: PropTypes.object.isRequired,
  highlightedDays: PropTypes.arrayOf(PropTypes.number),
  /**
   * If `true`, day is outside of month and will be hidden.
   */
  outsideCurrentMonth: PropTypes.bool.isRequired
};

export default function DateCalendarNotes({ appointmentDate, employeeId, handleAppointmentDate, locationId }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [highlightedDays, setHighlightedDays] = useState([]);
  const [notesRecord, setNotesRecord] = useState();
  const [note, setNote] = useState("");
  const [availableTimeSlot, setAvailableTimeSlot] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [showCalender, setShowCalender] = useState(false);
  const [initialValue, setInitialValue] = useState(dayjs(new Date()));
  const dispatch = useDispatch();
  useEffect(() => {
    if (appointmentDate) {
      setInitialValue(dayjs(appointmentDate));
      setNotesRecord([]);
    }
    setShowCalender(true);
  }, [appointmentDate]);

  useEffect(() => {
    if (!employeeId) {
      setHighlightedDays([]);
    }
  }, [employeeId]);

  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    if (employeeId > 0 && appointmentDate) {
      dispatch(
        calanderNotesList({
          locationId,
          employeeId,
          month: getMonthFromDate(new Date(appointmentDate)),
          year: getYearFromDate(new Date(appointmentDate))
        })
      )
        .unwrap()
        .then((response) => {
          if (!isEmpty(response)) {
            setCalenderDates(response);
          } else {
            setHighlightedDays([]);
          }
        });
    }
  }, [employeeId, appointmentDate]);

  const setCalenderDates = (calendarList) => {
    setNotesRecord(calendarList.notes);
    if (calendarList?.notes) {
      const dayArray = getDayFromDates(calendarList?.notes);
      setHighlightedDays(dayArray);
    }
  };
  const handleMonthChange = (date) => {
    setNote("");
    setAvailableTimeSlot([]);
    const month = getMonthFromDate(date.$d);
    if (employeeId > 0) {
      dispatch(calanderNotesList({ locationId, employeeId, month, year: getYearFromDate(new Date(date)) }))
        .unwrap()
        .then((response) => {
          if (!isEmpty(response)) {
            setCalenderDates(response);
          } else {
            setHighlightedDays([]);
          }
        });
    }
  };
  useEffect(() => {
    const noteRecord =
      notesRecord?.length && initialValue
        ? filter(notesRecord, (value, key) => {
            if (moment(value.date).date() === moment(initialValue?.$d).date()) {
              if (value.note || value.timeSlots?.length) {
                return { note: value.note, timeSlots: value.timeSlots };
              }
            }
          })
        : [];
    if (noteRecord.length > 0) {
      setNote(_first(noteRecord)?.note);
      setAvailableTimeSlot(_first(noteRecord)?.timeSlots);
    } else {
      setNote("");
      setAvailableTimeSlot([]);
    }
  }, [notesRecord, initialValue]);

  const handleDateClick = (newValue) => {
    setInitialValue(newValue);
    setSelectedDate(moment(newValue.$d).format(DATE_CONFIG.FORMAT));
    handleAppointmentDate(newValue.$d);
  };
  const renderTimeSlot = () => {
    return map(availableTimeSlot, (value, key) => {
      return (
        <p>
          {value.startTime} - {value.endTime}
        </p>
      );
    });
  };

  function shouldDisableDate(date) {
    // disabling date after 6 months from current date
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 6);
    return date > maxDate;
  }
  return (
    <>
      {showCalender && (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateCalendar
            defaultValue={initialValue}
            value={initialValue}
            onMonthChange={handleMonthChange}
            renderLoading={() => <DayCalendarSkeleton />}
            sx={{
              width: "276px",
              maxHeight: "322px",

              ".MuiPickersDay-root": {
                "&.Mui-selected": {
                  border: "1px solid #737485",
                  backgroundColor: "transparent",
                  color: "rgba(0, 0, 0, 0.87)"
                },
                "&:not(.Mui-selected)": {
                  borderColor: "#737485"
                },
                "&:focus.Mui-selected": {
                  backgroundColor: "transparent"
                },
                "&:hover": {
                  border: "1px solid #737485"
                }
              }
            }}
            slots={{
              day: ServerDay
            }}
            slotProps={{
              day: {
                highlightedDays
              }
            }}
            onChange={(newValue) => handleDateClick(newValue)}
            disablePast={true}
            shouldDisableDate={shouldDisableDate}
          />
        </LocalizationProvider>
      )}
      {(availableTimeSlot?.length || note) && (
        <Paper elevation={0} sx={{ padding: 1, margin: "16px", backgroundColor: "#F7F5FD" }}>
          <Box sx={{ display: "flex" }}>
            <Badge
              color="primary"
              variant="dot"
              anchorOrigin={{
                vertical: "center",
                horizontal: "center"
              }}
              sx={{ marginRight: "12px" }}
            ></Badge>
            <Typography sx={{ fontWeight: "700", fontSize: "12px" }}>{selectedDate || ""}</Typography>
          </Box>

          <Divider sx={{ mt: 1, mb: 1 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={AppointmentStyles().calendarnotesTitle}>
              {availableTimeSlot?.length ? locales[language].AVAILABLE_TIME : ""}
            </Typography>
            <Typography sx={AppointmentStyles().calendarnotesSubtitle}>
              {availableTimeSlot?.length > 0 ? renderTimeSlot() : ""}
            </Typography>
          </Box>
          <Box sx={{ display: "flex" }}>
            <Typography sx={AppointmentStyles().calendarnotesTitle}>{note ? locales[language].NOTES : ""}</Typography>
            <Typography sx={AppointmentStyles().calendarnotesSubtitle}>{note || ""}</Typography>
          </Box>
          <Grid container>
            <Grid item lg={6} md={6}></Grid>
            <Grid item lg={6} md={6}>
              <Typography sx={{ fontWeight: "500" }}></Typography>
            </Grid>
          </Grid>
        </Paper>
      )}
    </>
  );
}

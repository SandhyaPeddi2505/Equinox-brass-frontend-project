import { Box, Divider, Grid, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { getDayFromDates, getMonthFromDate, getYearFromDate } from "@utils/date";
import { useDispatch, useSelector } from "react-redux";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Badge from "@mui/material/Badge";
import { DATE_CONFIG } from "@config/app-config";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { PickersDay } from "@mui/x-date-pickers/PickersDay";
import PropTypes from "prop-types";
import { calanderNotesList } from "@redux/slices/customAvaiablity.slice";
import dayjs from "dayjs";
import filter from "lodash.filter";
import { locales } from "@translations";
import map from "lodash.map";
import { styleData } from "../../../practitionerStyles";

const moment = require("moment");

const initialValue = dayjs(new Date());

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
      sx={styleData.badgeCircle}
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

export default function DateCalendarNotes({ locationId, employeeId }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [highlightedDays, setHighlightedDays] = useState([]);
  const [notesRecord, setNotesRecord] = useState();
  const [availableTimeSlot, setAvailableTimeSlot] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(
      calanderNotesList({
        locationId,
        employeeId,
        month: getMonthFromDate(new Date()),
        year: getYearFromDate(new Date())
      })
    )
      .unwrap()
      .then((response) => {
        if (response?.notes.length > 0) {
          setCalenderDates(response.notes);
        } else {
          setHighlightedDays([]);
        }
      });
  }, []);

  const setCalenderDates = (calendarList) => {
    setNotesRecord(calendarList);
    if (calendarList) {
      const dayArray = getDayFromDates(calendarList);
      setHighlightedDays(dayArray);
    }
  };
  const handleMonthChange = (date) => {
    setAvailableTimeSlot([]);
    const month = getMonthFromDate(date.$d);
    const year = getYearFromDate(date);
    dispatch(
      calanderNotesList({
        locationId,
        employeeId,
        month,
        year
      })
    )
      .unwrap()
      .then((response) => {
        if (response?.notes.length > 0) {
          setCalenderDates(response.notes);
        } else {
          setHighlightedDays([]);
        }
      });
  };
  const handleDateClick = (newValue) => {
    setSelectedDate(moment(newValue.$d).format(DATE_CONFIG.FORMAT));

    const noteRecord = filter(notesRecord, (value, key) => {
      if (moment(value.date).date() === moment(newValue.$d).date()) {
        if (value.timeSlots) {
          return { note: value.timeSlots.note, start: value.timeSlots.startTime, end: value.timeSlots.endTime };
        }
      }
    });

    if (noteRecord.length > 0) {
      setAvailableTimeSlot(noteRecord[0]?.timeSlots);
    } else {
      setAvailableTimeSlot([]);
    }
  };
  const renderTimeSlot = () => {
    return map(availableTimeSlot, (value, key) => {
      return (
        <>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <Typography sx={styleData.calendarnotesTitle}>{value ? locales[language].AVAILABLE_TIME : ""}</Typography>
            <Typography sx={styleData.calendarnotesSubtitle}>
              {value.startTime} - {value.endTime}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <Typography sx={styleData.calendarnotesTitle}>{value.note ? locales[language].NOTE : ""}</Typography>
            <Typography sx={styleData.calendarnotesSubtitle}>{value.note || ""}</Typography>
          </Box>
        </>
      );
    });
  };
  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          defaultValue={initialValue}
          onMonthChange={handleMonthChange}
          renderLoading={() => <DayCalendarSkeleton />}
          disablePast={true}
          sx={{
            width: "290px",
            maxHeight: "290px",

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
        />
      </LocalizationProvider>
      {availableTimeSlot?.length > 0 && (
        <Paper elevation={0} sx={{ padding: "16px 30px 30px 16px", margin: "16px", backgroundColor: "#F7F5FD" }}>
          <Box sx={{ display: "flex", marginBottom: "16px" }}>
            <Badge
              color="primary"
              variant="dot"
              anchorOrigin={{
                vertical: "middle",
                horizontal: "right"
              }}
              sx={{ marginRight: "12px", alignItems: "center" }}
            ></Badge>
            <Typography sx={{ fontWeight: "700", fontSize: "12px" }}>{selectedDate || ""}</Typography>
          </Box>

          <Divider sx={{ mt: 1, mb: 1 }} />
          {availableTimeSlot?.length > 0 ? renderTimeSlot() : ""}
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

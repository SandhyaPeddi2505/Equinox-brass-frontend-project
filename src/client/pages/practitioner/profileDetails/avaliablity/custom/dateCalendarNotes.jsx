import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import dayjs from "dayjs";
import Badge from "@mui/material/Badge";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { PickersDay } from "@mui/x-date-pickers/PickersDay";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
import { Paper, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { calanderNotesList } from "@redux/slices/customAvaiablity.slice";
import { getDayFromDates, getMonthFromDate } from "@utils/date";
import map from "lodash.map";
import { locales } from "@translations";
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
      overlap="circular"
      badgeContent={isSelected ? "🌚" : undefined}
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

export default function DateCalendarNotes({ locationId }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  // daysTohighlighted={[6, 7, 8]}
  const [highlightedDays, setHighlightedDays] = useState([]);
  const [notesRecord, setNotesRecord] = useState();
  const [note, setNote] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(calanderNotesList({ locationId, month: getMonthFromDate(new Date()) }))
      .unwrap()
      .then((response) => {
        if (response.length > 0) {
          setCalenderDates(response[0]);
        } else {
          setHighlightedDays([]);
        }
      });
  }, []);

  const setCalenderDates = (calendarList) => {
    setNotesRecord(calendarList.notes);
    if (calendarList?.notes) {
      const dayArray = getDayFromDates(calendarList?.notes);
      setHighlightedDays(dayArray);
    }
  };
  const handleMonthChange = (date) => {
    setNote("");
    const month = getMonthFromDate(date.$d);
    dispatch(calanderNotesList({ locationId: 1, month }))
      .unwrap()
      .then((response) => {
        if (response.length > 0) {
          setCalenderDates(response[0]);
        } else {
          setHighlightedDays([]);
        }
      });
  };
  const handleDateClick = (newValue) => {
    const note = map(notesRecord, (value, key) => {
      if (moment(value.date).date() - 1 === moment(newValue.$d).date()) {
        return value.note;
      }
    });
    if (note) {
      setNote(note);
    }
  };
  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          sx={{ width: "100%" }}
          defaultValue={initialValue}
          onMonthChange={handleMonthChange}
          renderLoading={() => <DayCalendarSkeleton />}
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
      <Paper variant="outlined" sx={{ margin: "12px", padding: "8px" }}>
        {locales[language].NOTES}
        <Typography variant="body2" sx={{ paddingTop: "8px" }}>
          {note || ""}
        </Typography>
      </Paper>
    </>
  );
}

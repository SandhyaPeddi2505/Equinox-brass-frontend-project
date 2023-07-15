import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const DateTab = (props) => {
  const { datePref, setDatePref } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const handleDateClick = (newValue) => {
    setDatePref(newValue);
  };

  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={CalendarStyles().boxContentStyle}>
            <Box sx={CalendarStyles().boxContentChildStyle}>
              <Typography sx={CalendarStyles().profileTypography}>{locales[language].DATE}</Typography>
              <Typography variant="caption">{locales[language].DATE_CAPTION}</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                  defaultValue={datePref}
                  value={datePref}
                  renderLoading={() => <DayCalendarSkeleton />}
                  sx={CalendarStyles().dateCalender}
                  onChange={(newValue) => handleDateClick(newValue)}
                />
              </LocalizationProvider>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default DateTab;

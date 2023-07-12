import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
// import moment from "moment";

const DateTab = (props) => {
  const { datePref, setDatePref } = props;

  const handleDateClick = (newValue) => {
    setDatePref(newValue);
  };

  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
            <Box sx={{ display: "block" }}>
              <Typography sx={CalendarStyles().profileTypography}>Date</Typography>
              <Typography variant="caption">Please select date to filter scheduler</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                  defaultValue={datePref}
                  value={datePref}
                  renderLoading={() => <DayCalendarSkeleton />}
                  sx={{
                    width: "276px",
                    maxHeight: "290px",
                    "& .MuiDateCalendar-root": {}
                  }}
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

import React from "react";
import { Grid, Box, Typography, IconButton } from "@mui/material";
import FilterStyles from "../filterStyleConstant";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Close } from "@mui/icons-material";

const DateTab = (props) => {
  const { datePref, setDatePref, handleClose } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const handleDateClick = (newValue) => {
    const filter = props.selectedFilter;
    filter.date = newValue;
    props.setSelectedFilter(filter);
    setDatePref(newValue);
  };

  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={FilterStyles().boxContentStyle}>
            <Box sx={FilterStyles().boxContentChildStyle}>
              <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
                <Box>
                  <Typography sx={FilterStyles().profileTypography}>{locales[language].DATE}</Typography>
                  <Typography variant="caption" sx={FilterStyles().profileDesc}>
                    {locales[language].DATE_CAPTION}
                  </Typography>
                </Box>
                <IconButton aria-label="close" color="inherit" onClick={handleClose} sx={FilterStyles().dateIconClose}>
                  <Close sx={AppointmentStyles().appointmentClose} />
                </IconButton>
              </Box>
            </Box>
            <Box sx={FilterStyles().customerIdContainer}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                  defaultValue={datePref}
                  value={datePref}
                  renderLoading={() => <DayCalendarSkeleton />}
                  sx={FilterStyles().dateCalender}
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

import React from "react";
import { Box, Typography } from "@mui/material";
import CalendarStyles from "../calendarStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

export default function MarkAsPaidDetails() {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Box>
        <Box sx={CalendarStyles().markAsPaidBox}>
          <Box sx={CalendarStyles().markAsColumn}>
            <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
              {locales[language].ORDER_ID}
              <span style={CalendarStyles().markAsPaidDetails}>JK233333333</span>
            </Typography>
            <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
              {locales[language].NAME}
              <span style={CalendarStyles().markAsPaidDetails}>JK233333333</span>
            </Typography>
          </Box>

          <Box sx={CalendarStyles().markAsColumn}>
            <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
              {locales[language].INVOICE_NO}
              <span style={CalendarStyles().markAsPaidDetails}>JK233333333</span>
            </Typography>
            <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
              {locales[language].TIME}
              <span style={CalendarStyles().markAsPaidDetails}>09:00 AM</span>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}

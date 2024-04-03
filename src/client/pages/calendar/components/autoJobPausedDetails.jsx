import React from "react";
import { Box, Typography } from "@mui/material";
import CalendarStyles from "../calendarStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { DATE_CONFIG } from "@config/app-config";
import moment from "moment";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";

export default function AutoJobPauseDetails({ appointmentDetails }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  return (
    <>
      {appointmentDetails && (
        <Box>
          <Box sx={CalendarStyles().markAsPaidBox}>
            <Box sx={CalendarStyles().markAsColumn}>
              <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
                {locales[language].APPOINTMENT_ID}
                <span style={CalendarStyles().markAsPaidDetails}>{appointmentDetails?.appointmentId}</span>
              </Typography>
              <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
                {locales[language].JOB_PAUSED_BY}
                <span style={CalendarStyles().markAsPaidDetails}>
                  {appointmentDetails?.pausedBy}
                </span>
              </Typography>
            </Box>

            <Box sx={CalendarStyles().markAsColumn}>
              <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
                {locales[language].DATE} {locales[language].TIME}
                <span style={CalendarStyles().markAsPaidDetails}>
                  {appointmentDetails?.pausedOn && (
                    <>
                      {moment(appointmentDetails?.pausedOn).format(dateFormat)}{" "}
                      {moment(appointmentDetails?.pausedOn).format(DATE_CONFIG.TIME_FORMAT_AM_PM)}
                    </>
                  )}
                </span>
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
}

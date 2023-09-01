import { Box, Divider, Grid, Typography } from "@mui/material";
import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";

import CalendarStyles from "../../calendarStyleConstants";
import React from "react";
import { getSumOfDuration } from "@utils/appointment";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";

export default function ServiceDetails({ service, selectedEvent }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  console.log(selectedEvent, "selectedEvent");
  return (
    <>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].ADD_ONS}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {service?.addons?.length && service?.addons?.map((addOn) => addOn?.name)?.join(", ")}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].TOTAL_DURATION}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {`${service?.totalDuration ? Number(service?.totalDuration || 0) : 0} ${TIME_FORMAT.MIN}`}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].ADD_ONS} {locales[language].ADD_ON_DURATION}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {service?.addons?.length && service?.addons ? getSumOfDuration(service?.addons) : "0"} {TIME_FORMAT.MIN}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].PRACTITIONER}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {selectedEvent ? selectedEvent?.practitionerDetails?.firstName : service?.practitioner?.name}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].SERVICE_LOCATION}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {selectedEvent ? selectedEvent?.locationName : service?.serviceLocation}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Box sx={CalendarStyles().dateAndTimeText}>
              <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                {locales[language].DATE_TIME}
              </Typography>
            </Box>

            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {selectedEvent?.start &&
                moment(selectedEvent?.start).format(`${DATE_CONFIG.DATE_DAY_FORMAT} ${DATE_CONFIG.DATE_FORMAT}`)}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {selectedEvent?.start &&
                moment(selectedEvent?.start).format(TIME_FORMAT.TIME)}
              {"-"}
              {selectedEvent?.end && moment(selectedEvent?.end).format(TIME_FORMAT.TIME)}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

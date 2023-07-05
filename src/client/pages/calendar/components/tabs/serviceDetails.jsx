import React from "react";
import CalendarStyles from "../../calendarStyleConstants";
import { Box, Typography, Grid, Divider } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";

export default function ServiceDetails({ services }) {
  console.log(services)
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      {services?.map((service, key) => {
        return (
          <>
            <Grid key={key} container spacing={2} sx={{ marginBottom: "32px" }}>
              <Grid item lg={4} md={4}>
                <Box sx={CalendarStyles().profileDataContainer}>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                    {locales[language].ADD_ONS}
                  </Typography>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                    {service?.serviceName}
                  </Typography>
                </Box>
              </Grid>
              <Grid item lg={4} md={4}>
                <Box sx={CalendarStyles().profileDataContainer}>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                    {locales[language].TOTAL_DURATION}
                  </Typography>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                    {service?.totalDuration}
                  </Typography>
                </Box>
              </Grid>
              <Grid item lg={4} md={4}>
                <Box sx={CalendarStyles().profileDataContainer}>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                    {locales[language].ADD_ONS} {locales[language].ADD_ON_DURATION}
                  </Typography>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                    {service?.addOnDuration}
                  </Typography>
                </Box>
              </Grid>
              <Grid item lg={4} md={4}>
                <Box sx={CalendarStyles().profileDataContainer}>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                    {locales[language].PRACTITIONER}
                  </Typography>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                    {service?.Pracittioner}
                  </Typography>
                </Box>
              </Grid>
              <Grid item lg={4} md={4}>
                <Box sx={CalendarStyles().emailDataContainer}>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                    {locales[language].SERVICE_LOCATION}
                  </Typography>
                  <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                    {service?.serviceLocation}
                  </Typography>
                </Box>
              </Grid>
              <Grid item lg={4} md={4}>
                <Box sx={CalendarStyles().emailDataContainer}>
                  <Box sx={CalendarStyles().dateAndTimeText}>
                    <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                      {locales[language].DATE_TIME}
                    </Typography>
                    {/* <img src={EditAction} /> */}
                  </Box>

                  <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                    {service?.date_and_time}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </>
        );
      })}
    </>
  );
}

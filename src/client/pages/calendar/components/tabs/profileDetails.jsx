import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import CalendarStyles from "../../calendarStyleConstants";

export default function ProfileDetails({ profileDetails }) {
  console.log(profileDetails)
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].DEFAULT_LOCATION}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.defaultLocation}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].PHONE}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.phone}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].ALTERNATE_PHONE_NO}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.alternatePhone}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].ALTERNATE_EMAIL}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.alternateEmail}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].EMAIL}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.email}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].BIRTHDATE_SMALL}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.DOB}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].GENDER}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.gender}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={8} md={8}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].PERSONAL_ADDRESS}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {profileDetails?.personalAddress}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

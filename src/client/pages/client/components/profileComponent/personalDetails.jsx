import { Box, Grid, Typography } from "@mui/material";
import { clientGenders } from "@config/app-config";

import ClientStyles from "../../ClientStyleConstants";
import React from "react";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";

function personalDetails(props) {
  const { personalDetails, enableEdit } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;

  return (
    <>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "16px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].DEFAULT_LOCATION}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {personalDetails?.defaultLocation}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "16px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].PHONE}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {personalDetails?.phoneNo}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "16px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].ALTERNATE_PHONE_NO}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {personalDetails?.alternatePhone}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "16px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].EMAIL}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {personalDetails?.email}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].ALTERNATE_EMAIL}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {personalDetails?.alternateEmail}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].BIRTHDATE_SMALL}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {personalDetails?.birthDate ? moment(personalDetails?.birthDate).format(dateFormat) : "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].GENDER}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {
                clientGenders.find(
                  (item) => item?.value?.replaceAll(" ", "").toLowerCase() === personalDetails?.gender?.toLowerCase()
                )?.label
              }
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].PERSONAL_ADDRESS}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {personalDetails?.addressLine1}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default personalDetails;

import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import ClientStyles from "../../ClientStyleConstants";
import { DATE_CONFIG } from "@config/app-config";
import moment from "moment";
import { useSelector } from "react-redux";
import { locales } from "@translations";
function engagementInfo(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { engagementData } = props;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "32px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>{locales[language].ENGAGEMENT_INFO}</Typography>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].CHECKIN}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData.checkinEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={2} md={2}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].GROUPFIT}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData?.groupFitnessEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={2} md={2}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].PERSONALTRAINING}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData?.personalTrainingEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={2} md={2}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].PILATES}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData?.pilatesEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].ANCILLARY}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              { `$ ${engagementData?.totalAncillarySpendInDollars || "--"}`}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default engagementInfo;

import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import ClientStyles from "../../ClientStyleConstants";
import { DATE_CONFIG } from "@config/app-config";
import moment from "moment";
import { useSelector } from "react-redux";
import { locales } from "@translations";
function membershipData(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { membershipData } = props;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "32px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>{locales[language].ENGAGEMENT_INFO}</Typography>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].MEMBERSHIP_AGREEMENT}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {membershipData.agreement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].START_DATE}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {membershipData?.startDate ? moment(membershipData?.startDate).format(DATE_CONFIG.DATE_FORMAT) : "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].END_DATE}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {membershipData?.endDate ? moment(membershipData?.endDate).format(DATE_CONFIG.DATE_FORMAT) : "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].ACCESS}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {membershipData?.accesses?.map((access, index) => {
                return (
                  <>
                    <span>{access}</span>
                    {index < membershipData?.accesses?.length - 1 && <span>{", "}</span>}
                  </>
                );
              })}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default membershipData;

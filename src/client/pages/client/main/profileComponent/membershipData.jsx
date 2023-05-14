import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import moment from "moment";
function membershipData(props) {
  const { membershipData } = props;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "32px" }}>
        <Typography variant="h6">Membership Data</Typography>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Membership Agreement
            </Typography>
            <Typography variant="subtitle2">{membershipData.agreement || "--"}</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Start Date
            </Typography>
            <Typography variant="subtitle2">
              {membershipData?.startDate ? moment(membershipData?.startDate).format("MM/DD/YYYY") : "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              End Date
            </Typography>
            <Typography variant="subtitle2">
              {membershipData?.endDate ? moment(membershipData?.endDate).format("MM/DD/YYYY") : "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Access
            </Typography>
            <Typography variant="subtitle2">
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

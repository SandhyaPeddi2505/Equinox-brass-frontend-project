import React from "react";
import { Grid, Box, Typography } from "@mui/material";
function membershipData() {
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
            <Typography variant="subtitle2">Agreement 1</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Start Date
            </Typography>
            <Typography variant="subtitle2">08/20/2022</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              End Date
            </Typography>
            <Typography variant="subtitle2">08/19/2023</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Access
            </Typography>
            <Typography variant="subtitle2">Spa, PT, GF</Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default membershipData;

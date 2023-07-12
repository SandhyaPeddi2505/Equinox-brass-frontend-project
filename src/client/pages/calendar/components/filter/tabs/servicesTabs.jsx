import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";

const ServicesTab = () => {
  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
            <Box sx={{ display: "block" }}>
              <Typography sx={CalendarStyles().profileTypography}>Services</Typography>
              <Typography variant="caption">Please select customer by name, member Id, email</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}></Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default ServicesTab;

import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";

const ServicesTab = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={CalendarStyles().boxContentStyle}>
            <Box sx={CalendarStyles().boxContentChildStyle}>
              <Typography sx={CalendarStyles().profileTypography}>{locales[language].SERVICES}</Typography>
              <Typography variant="caption">{locales[language].SERVICES_CAPTION}</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}></Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default ServicesTab;

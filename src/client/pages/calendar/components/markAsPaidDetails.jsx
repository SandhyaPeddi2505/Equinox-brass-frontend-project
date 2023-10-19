import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import CalendarStyles from "../calendarStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

export default function MarkAsPaidDetails() {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Box>
        <Grid container spacing={2}>
          <Grid item lg={6} md={6}>
            <Typography sx={{ fontSize: "12px" }}>
              {locales[language].ORDER_ID}
              <b>
                <span>JK233333333</span>
              </b>
            </Typography>
          </Grid>
          <Grid item lg={6} md={6}>
            <Typography sx={{ fontSize: "12px" }}>
              {locales[language].INVOICE_NO}
              <b>
                <span>JK233333333</span>
              </b>
            </Typography>
          </Grid>
        </Grid>
        <br />
        <Grid container spacing={2}>
          <Grid item lg={6} md={6}>
            <Typography sx={{ fontSize: "12px" }}>
              {locales[language].NAME}
              <b>
                <span>JK233333333</span>
              </b>
            </Typography>
          </Grid>
          <Grid item lg={6} md={6}>
            <Typography sx={{ fontSize: "12px" }}>
              {locales[language].TIME}
              <b>
                <span>09:00 AM</span>
              </b>
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

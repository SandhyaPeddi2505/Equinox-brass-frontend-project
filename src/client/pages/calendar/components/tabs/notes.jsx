import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";

export default function Notes({ notes }) {
  return (
    <>
      <Typography sx={CalendarStyles().profileDataLabel}>{notes?.date && notes?.date}</Typography>
      <Typography sx={CalendarStyles().profileData}>{notes?.notes && notes?.notes}</Typography>
    </>
  );
}

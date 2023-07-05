import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import CalendarStyles from "../../calendarStyleConstants";

export default function Notes({ notes }) {
  return (
    <>
      <Typography sx={CalendarStyles().profileDataLabel}>{notes?.date}</Typography>
      <Typography sx={CalendarStyles().profileData}>{notes?.notes}</Typography>
    </>
  );
}

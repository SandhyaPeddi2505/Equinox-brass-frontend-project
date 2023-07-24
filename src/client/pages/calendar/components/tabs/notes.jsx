import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";

export default function Notes({ notes }) {
  return (
    <>
      {notes &&
        notes.length &&
        notes.map((note) => {
          return (
            <>
              <Typography sx={CalendarStyles().profileDataLabel}>{note?.date && note?.date}</Typography>
              <Typography sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
                {note?.notes && note?.notes}
              </Typography>
            </>
          );
        })}
    </>
  );
}

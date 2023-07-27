import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";

export default function Notes({ notes }) {
  return (
    <>
      {notes &&
        notes.length &&
        notes.map((note) => {
          return (
            <>
              <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
                {note?.date && moment(note?.date).format(`${DATE_CONFIG.DATE_FORMAT_DASH}`)}
              </Typography>
              <Typography
                sx={{
                  ...CalendarStyles().profileData,
                  ...CalendarStyles().textCaptilize,
                  ...CalendarStyles().smallFont
                }}
              >
                {note?.notes && note?.notes}
              </Typography>
              <br />
            </>
          );
        })}
    </>
  );
}

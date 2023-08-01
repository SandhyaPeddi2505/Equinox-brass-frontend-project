import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";

export default function Notes({ notes }) {
  return (
    <>
      {notes && (
        <>
          <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
            {notes?.date && moment(notes?.date).format(`${DATE_CONFIG.DATE_FORMAT_DASH}`)}
          </Typography>
          <Typography
            sx={{
              ...CalendarStyles().profileData,
              ...CalendarStyles().textCaptilize,
              ...CalendarStyles().smallFont
            }}
          >
            {notes?.notes && notes?.notes}
          </Typography>
          <br />
        </>
      )}
    </>
  );
}

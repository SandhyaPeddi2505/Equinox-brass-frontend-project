import React from "react";
import { Box, Paper, TextareaAutosize, Typography } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import NotesIcon from "@assets/images/svg/notesIcon.svg";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function Notes({ onChange, defaultNotes, notesValue }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      {" "}
      <Paper elevation={0} sx={AppointmentStyles().notesSummaryPaper}>
        <Box sx={{ margin: "24px 24px 0" }}>
          <Box sx={{ display: "flex", marginBottom: "14px", gap: 1 }}>
            <img src={NotesIcon} />
            <Typography sx={AppointmentStyles().notesTitle}>{locales[language].NOTES}</Typography>
          </Box>
          <TextareaAutosize
            fullWidth
            name="notes"
            minRows={3}
            defaultValue={defaultNotes || ""}
            placeholder={locales[language].NOTES_ENTER}
            style={AppointmentStyles().notesDescription}
            onChange={onChange}
            maxLength={300}
          />
          <Typography sx={{ fontSize: "13px", display: "flex", justifyContent: "flex-end" }}>
            {notesValue?.length > 0 ? `${notesValue?.length} / 300` : ""}
          </Typography>
        </Box>
      </Paper>
    </>
  );
}

export default Notes;

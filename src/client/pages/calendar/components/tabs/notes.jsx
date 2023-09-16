import React from "react";
import { Box, Typography, Grid, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";
import moment from "moment";
import { DATE_CONFIG, NOTE_TYPES, constants, Permission } from "@config/app-config";
import { decryptData, decryptBase64ToJSONArray } from "@utils/common";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { locales } from "@translations";
import { useSelector } from "react-redux";

export default function Notes({ notes, clientNotes }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const generalNotes = clientNotes.filter((note) => {
    return note.noteType === NOTE_TYPES.GENERAL;
  });
  const soapNotes = clientNotes.filter((note) => {
    return note.noteType === NOTE_TYPES.SOAP;
  });
  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation));
  const hasViewSOAPnotes = selectedSpaLocation?.roles.some((role) =>
    role.accessDetails?.some((access) => access.accessName === Permission?.ViewSOAPnotes)
  );
  const hasViewnotes = selectedSpaLocation?.roles.some((role) =>
    role.accessDetails?.some((access) => access.accessName === Permission?.ViewNotes)
  );
  return (
    <>
      {notes && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>Appointment Note</Typography>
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
            {notes?.notes && decryptData(notes?.notes)}
          </Typography>
          <br />
        </>
      )}

      {hasViewnotes && generalNotes.length > 0 && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>General Notes</Typography>
          {generalNotes.map((generalNote, index) => (
            <>
              <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
                {generalNote?.date && moment(generalNote?.date).format(`${DATE_CONFIG.DATE_FORMAT_DASH}`)} |{" "}
                {generalNote.noteTile}
              </Typography>
              <Typography
                key={index}
                sx={{
                  ...CalendarStyles().profileData,
                  ...CalendarStyles().textCaptilize,
                  ...CalendarStyles().smallFont,
                  ...CalendarStyles().notesDescription
                }}
                dangerouslySetInnerHTML={{ __html: decryptData(generalNote.notes) }}
              ></Typography>
            </>
          ))}
          <br />
        </>
      )}
      {hasViewnotes && hasViewSOAPnotes && soapNotes.length > 0 && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>SOAP Notes</Typography>
          {soapNotes.map((soapNote, index) => (
            <>
              <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
                {soapNote?.date && moment(soapNote?.date).format(`${DATE_CONFIG.DATE_FORMAT_DASH}`)} |{" "}
                {soapNote.noteTile}
              </Typography>
              <Typography
                key={index}
                sx={{
                  ...CalendarStyles().profileData,
                  ...CalendarStyles().textCaptilize,
                  ...CalendarStyles().smallFont,
                  ...CalendarStyles().notesDescription
                }}
                dangerouslySetInnerHTML={{ __html: decryptData(soapNote.notes) }}
              ></Typography>
            </>
          ))}
          <br />
        </>
      )}
    </>
  );
}

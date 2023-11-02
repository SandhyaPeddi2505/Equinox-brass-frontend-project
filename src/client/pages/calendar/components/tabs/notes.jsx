import { Accordion, AccordionDetails, AccordionSummary, Box, Grid, Typography } from "@mui/material";
import { DATE_CONFIG, NOTE_TYPES, Permission, constants } from "@config/app-config";
import { decryptBase64ToJSONArray, decryptData } from "@utils/common";
import get from "lodash/get";

import CalendarStyles from "../../calendarStyleConstants";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import React, { useState } from "react";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import ClientStyles from "@pages/client/ClientStyleConstants";
import AnatomicalNote from "@pages/client/main/anatomicalNote";

export default function Notes({ notes, clientNotes }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [showAnatomicalNoteView, setShowAnatomicalNoteView] = useState(false);
  const [openAnatomicalDialogInReadMode, setOpenInReadMode] = useState(true);

  const generalNotes = clientNotes?.filter((note) => {
    return note.noteType === NOTE_TYPES.GENERAL;
  });
  const soapNotes = clientNotes?.filter((note) => {
    return note.noteType === NOTE_TYPES.SOAP;
  });
  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation));
  const hasViewSOAPnotes = selectedSpaLocation?.roles.some((role) =>
    role.accessDetails?.some((access) => access.accessName === Permission?.ViewSOAPnotes)
  );
  const hasViewnotes = selectedSpaLocation?.roles.some((role) =>
    role.accessDetails?.some((access) => access.accessName === Permission?.ViewNotes)
  );

  if (showAnatomicalNoteView && soapNotes?.length > 0) {
    return (
      <AnatomicalNote
        open={true}
        onClose={() => setShowAnatomicalNoteView(false)}
        anatomicalNotes={openAnatomicalDialogInReadMode ? get(soapNotes[0], "anatomicalNote") : null}
        openInReadMode={openAnatomicalDialogInReadMode}
        setOpenInReadMode={setShowAnatomicalNoteView}
      />
    );
  }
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

      {generalNotes && generalNotes?.length > 0 && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>General Notes</Typography>
          {generalNotes?.map((generalNote, index) => (
            <>
              <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
                {generalNote?.date && moment(generalNote?.date).format(`${DATE_CONFIG.DATE_FORMAT_DASH}`)} |{" "}
                {generalNote?.noteTile}
              </Typography>
              <Typography
                key={index}
                sx={{
                  ...CalendarStyles().profileData,
                  ...CalendarStyles().textCaptilize,
                  ...CalendarStyles().smallFont,
                  ...CalendarStyles().notesDescription
                }}
                dangerouslySetInnerHTML={{ __html: decryptData(generalNote?.notes) }}
              ></Typography>
            </>
          ))}
          <br />
        </>
      )}
      {hasViewSOAPnotes && soapNotes?.length > 0 && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>SOAP Notes</Typography>
          {soapNotes?.map((soapNote, index) => (
            <>
              <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
                {soapNote?.date && moment(soapNote?.date).format(`${DATE_CONFIG.DATE_FORMAT_DASH}`)} |{" "}
                {soapNote?.noteTile}
              </Typography>
              <Typography
                key={index}
                sx={{
                  ...CalendarStyles().profileData,
                  ...CalendarStyles().textCaptilize,
                  ...CalendarStyles().smallFont,
                  ...CalendarStyles().notesDescription
                }}
                dangerouslySetInnerHTML={{ __html: decryptData(soapNote?.notes) }}
              ></Typography>
              <Typography
                onClick={() => setShowAnatomicalNoteView(true)}
                sx={{ ...ClientStyles().anatomicalNotesButton, marginTop: "20px" }}
              >
                {locales[language].VIEW_ANATOMICAL_NOTE}
              </Typography>
            </>
          ))}
          <br />
        </>
      )}
      {/* {showAnatomicalNoteView && (
        <AnatomicalNote
          open={true}
          onClose={() => setShowAnatomicalNoteView(false)}
          anatomicalNotes={openAnatomicalDialogInReadMode ? soapNotes[0].anatomicalNote : null}
          openInReadMode={openAnatomicalDialogInReadMode}
          setOpenInReadMode={setShowAnatomicalNoteView}
        />
      )} */}
    </>
  );
}

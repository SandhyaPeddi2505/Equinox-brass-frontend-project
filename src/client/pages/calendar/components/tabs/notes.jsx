import { Box, Typography } from "@mui/material";
import { DATE_CONFIG, NOTE_TYPES, Permission, constants } from "@config/app-config";
import { decryptBase64ToJSONArray, decryptData } from "@utils/common";

import CalendarStyles from "../../calendarStyleConstants";
import React, { useState } from "react";
import moment from "moment";
import EditIconBlue from "@assets/images/svg/edit-icon-blue.svg";
import EditAppointmentNotes from "./editNotes";
import { Add } from "@mui/icons-material";
import { useSelector } from "react-redux";
import { locales } from "@translations";

export default function Notes({ notes, clientNotes, fetchEventDetails, appointmentId }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [isEditNotes, setIsEditNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(null);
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

  const handleEditNotes = (notes) => {
    setIsEditNotes(!isEditNotes);
    if (notes) {
      setNotesValue(notes);
    }
  };
  return (
    <>
      {isEditNotes && (
        <EditAppointmentNotes
          isOpen={isEditNotes}
          handleClose={handleEditNotes}
          defaultNotes={notesValue}
          fetchEventDetails={fetchEventDetails}
          appointmentId={appointmentId}
          isAdd={!notes?.notes}
        />
      )}
      {notes && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>Appointment Note</Typography>
          <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
            {notes?.date && moment(notes?.date).format(`${DATE_CONFIG.DATE_FORMAT_DASH}`)}
          </Typography>
          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                ...CalendarStyles().profileData,
                ...CalendarStyles().textCaptilize,
                ...CalendarStyles().smallFont
              }}
            >
              {notes?.notes && decryptData(notes?.notes)}
            </Typography>
            {notes?.notes ? (
              <img
                src={EditIconBlue}
                alt="edit-notes"
                onClick={() => handleEditNotes(decryptData(notes?.notes))}
                style={{ marginLeft: "10px", cursor: "pointer" }}
              />
            ) : (
              <Box onClick={() => handleEditNotes("")} sx={{ display: "flex", color: "#8C71DF", cursor: "pointer" }}>
                <Add title="Add Notes" sx={{ marginLeft: "3px" }} />
                <Typography>{locales[language].ADD_NOTES}</Typography>
              </Box>
            )}
          </Box>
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
            </>
          ))}
          <br />
        </>
      )}
    </>
  );
}

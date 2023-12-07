import { Box, Typography, Divider } from "@mui/material";
import { NOTE_TYPES, Permission, constants } from "@config/app-config";
import { decryptBase64ToJSONArray, decryptData, getSelectedCountryCode } from "@utils/common";

import CalendarStyles from "../../calendarStyleConstants";
import React, { useState } from "react";
import { locales } from "@translations";
import moment from "moment";
import EditIconBlue from "@assets/images/svg/edit-icon-blue.svg";
import EditAppointmentNotes from "./editNotes";
import { Add } from "@mui/icons-material";
import { useSelector } from "react-redux";
import ClientStyles from "@pages/client/ClientStyleConstants";
import AnatomicalNote from "@pages/client/main/anatomicalNote";
import { some as _some } from "lodash";
import PropTypes from "prop-types";
import { getDateFormatByCountry } from "@utils/date";
function Notes({ notes, clientNotes, fetchEventDetails, appointmentId }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [isEditNotes, setIsEditNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(null);
  const [showAnatomicalNoteView, setShowAnatomicalNoteView] = useState(false);
  const [openAnatomicalDialogInReadMode, setOpenAnatomicalDialogInReadMode] = useState(true);
  const [selectedSoapNoteIndex, setSelectedSoapNoteIndex] = useState(null);
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const generalNotes = clientNotes?.filter((note) => {
    return note.noteType === NOTE_TYPES.GENERAL;
  });
  const soapNotes = clientNotes?.filter((note) => {
    return note.noteType === NOTE_TYPES.SOAP;
  });
  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation));
  const hasViewSOAPnotes = selectedSpaLocation?.roles.some((role) =>
    role?.accessDetails?.some((access) => access?.accessName === Permission?.ViewSOAPnotes)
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
          updatedBy={notes?.updatedBy}
        />
      )}
      {notes && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>Appointment Note</Typography>
          <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
            {notes?.date && moment(notes?.date).format(dateFormat)}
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
      {generalNotes?.length > 0 && (
        <>
          <Typography sx={CalendarStyles().notesTitle}>{locales[language].GENERAL_NOTES}</Typography>
          {generalNotes?.map((generalNote, index) => (
            <>
              <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
                {generalNote?.date && moment(generalNote?.date).format(dateFormat)} | {generalNote?.noteTile}
              </Typography>
              <Typography
                key={generalNote?.notes}
                sx={{
                  ...CalendarStyles().profileData,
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
          <Typography sx={CalendarStyles().notesTitle}>{locales[language].SOAP_NOTES}</Typography>
          {soapNotes?.map((soapNote, index) => (
            <>
              <Typography sx={{ ...CalendarStyles().profileDataLabel, ...CalendarStyles().smallFont }}>
                {soapNote?.date && moment(soapNote?.date).format(dateFormat)} | {soapNote?.noteTile}
              </Typography>
              <Typography
                key={soapNote?.notes}
                sx={{
                  ...CalendarStyles().profileData,
                  ...CalendarStyles().smallFont,
                  ...CalendarStyles().notesDescription
                }}
                dangerouslySetInnerHTML={{ __html: decryptData(soapNote?.notes) }}
              ></Typography>
              {soapNote?.anatomicalNote && _some(soapNote.anatomicalNote, (value) => value !== "") && (
                <Typography
                  onClick={() => {
                    setShowAnatomicalNoteView(true);
                    setOpenAnatomicalDialogInReadMode(true);
                    setSelectedSoapNoteIndex(index);
                  }}
                  sx={{ ...ClientStyles().anatomicalNotesButton, marginBottom: "12px" }}
                >
                  {locales[language].VIEW_ANATOMICAL_NOTE}
                </Typography>
              )}
              <Divider sx={{ marginBottom: "20px" }}></Divider>
            </>
          ))}
          <br />
        </>
      )}
      {showAnatomicalNoteView && openAnatomicalDialogInReadMode && soapNotes?.length > 0 && (
        <AnatomicalNote
          open={true}
          onClose={() => setShowAnatomicalNoteView(false)}
          anatomicalNotes={selectedSoapNoteIndex !== null ? soapNotes[selectedSoapNoteIndex]?.anatomicalNote : null}
          openInReadMode={openAnatomicalDialogInReadMode}
          setOpenInReadMode={setShowAnatomicalNoteView}
        />
      )}
    </>
  );
}
Notes.propTypes = {
  notes: PropTypes.object.isRequired,
  clientNotes: PropTypes.array.isRequired,
  fetchEventDetails: PropTypes.func.isRequired,
  appointmentId: PropTypes.string.isRequired
};
export default Notes;

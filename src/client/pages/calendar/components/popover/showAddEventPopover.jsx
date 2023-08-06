import React, { useState } from "react";

import { Box, Button } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import AddIcon from "@mui/icons-material/Add";
import AddOtherDialog from "../../../appointment/dialog/otherAppointmentDialog";
export default function ShowAddEventPopover({ event, onClose, trainerId, handleCloseShowAddEvent, fetchEvents,selectedLocation }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [showOtherAppointment, setShowOther] = useState(false);
  const handleAddAppointment = () => {};
  const handleOther = () => {
    setShowOther(true);
  };
  const handleOtherClose = () => {
    setShowOther(false);
    handleCloseShowAddEvent()
  };

  return (
    <>
      {showOtherAppointment && (
        <AddOtherDialog
          trainerId={trainerId}
          open={showOtherAppointment}
          close={handleOtherClose}
          event={event}
          handleOtherClose={handleOtherClose}
          fetchEvents={fetchEvents}
          selectedLocation={selectedLocation}
        />
      )}
      <Box>
        <Button onClick={handleAddAppointment} sx={CalendarStyles().buttonAppointment}>
          <AddIcon sx={{}} />
          {locales[language].APPOIINTMENT}
        </Button>
      </Box>
      <Box>
        <Button onClick={handleOther} sx={CalendarStyles().buttonAppointment}>
          <AddIcon sx={{}} />
          {locales[language].OTHER}
        </Button>
      </Box>
    </>
  );
}

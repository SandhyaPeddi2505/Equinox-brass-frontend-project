import React, { useState } from "react";

import { Box, Button } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import AddIcon from "@mui/icons-material/Add";
import AddOtherDialog from "../../../appointment/dialog/otherAppointmentDialog";
export default function ShowAddEventPopover({ event, onClose, trainerId }) {
  console.log(event, trainerId);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [showOtherAppointment, setShowOther] = useState(false);
  const handleAddAppointment = () => {};
  const handleOther = () => {
    setShowOther(true);
  };
  const handleOtherClose = () => {
    setShowOther(false);
  };

  return (
    <>
      {showOtherAppointment && (
        <AddOtherDialog trainerId={trainerId} open={showOtherAppointment} close={handleOtherClose} event={event} />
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

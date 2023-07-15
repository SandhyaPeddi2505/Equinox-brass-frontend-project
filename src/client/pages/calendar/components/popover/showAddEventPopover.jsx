import React from "react";

import { Box, Button } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import AddIcon from "@mui/icons-material/Add";
export default function ShowAddEventPopover({ event, onClose }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const handleAddAppointment = () => {};
  const handleOther = () => {};

  return (
    <>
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

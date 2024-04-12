import React, { useState, lazy } from "react";

import { Box, Button } from "@mui/material";
import CalendarStyles from "../../calendarStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import AddIcon from "@mui/icons-material/Add";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import AddOtherDialog from "../../../appointment/dialog/otherAppointmentDialog";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
const NewAppointmentDialog = lazy(() => import("../../../appointment/dialog/newAppointmentDialog"));
export default function ShowAddEventPopover({
  event,
  onClose,
  trainerId,
  handleCloseShowAddEvent,
  fetchEvents,
  selectedLocation,
  setDate,
  isWeekView,
  selectedPractitionerSlots
}) {
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [showOtherAppointment, setShowOther] = useState(false);
  const handleOther = () => {
    setShowOther(true);
  };
  const handleOtherClose = () => {
    setShowOther(false);
    handleCloseShowAddEvent();
  };

  const handleDialogOpen = (service) => {
    setAppointmentOpen(true);
    if (service) {
      setSelectedService(service);
    }
  };
  const handleDialogClose = () => {
    setAppointmentOpen(false);
    handleCloseShowAddEvent();
    fetchEvents();
  };
  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setAppointmentOpen(false);
  };
  const setSuccessPopup = () => {
    setIsOpenSuccessPopup(false);
    onClose();
  };
  const getEvents = (date) => {
    let selDate = date;
    if (isWeekView) {
      selDate = moment(date).startOf("week").format(DATE_CONFIG.YEAR_DATE_FORMAT);
    }
    setDate(selDate);
    fetchEvents(selDate);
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
          selectedPractitionerSlots={selectedPractitionerSlots}
        />
      )}
      {isOpenSuccessPopup && (
        <SuccessPopUp
          open={isOpenSuccessPopup}
          onClose={() => setSuccessPopup()}
          successData={successData}
          fetchCalendarEvents={getEvents}
          addEventWithTooltip={true}
        />
      )}
      {isAppointmentOpen && (
        <NewAppointmentDialog
          isOpen={isAppointmentOpen}
          onClose={handleDialogClose}
          defaultServiceGroup={selectedService}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={(data) => setSuccessData(data)}
          trainerId={event?.resourceId || trainerId}
          date={event?.start}
        />
      )}
      <Box>
        <Button onClick={handleDialogOpen} sx={CalendarStyles().buttonAppointment}>
          <AddIcon sx={{}} />
          {locales[language].APPOIINTMENT}
        </Button>
      </Box>
      <Box>
        <Button onClick={handleOther} sx={CalendarStyles().buttonAppointmentOther}>
          <AddIcon sx={{}} />
          {locales[language].OTHER}
        </Button>
      </Box>
    </>
  );
}

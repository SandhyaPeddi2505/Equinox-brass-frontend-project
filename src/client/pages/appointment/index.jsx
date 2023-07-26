import "../appointment/index.scss";

import React, { useState } from "react";
import CalendarView from "../calendar/index.jsx";
import NewAppointmentButton from "../common/newAppointmentButton";
import StaffCalendar from "../staff-calendar/calendar/index"
const Appointment = () => {
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);
  return (
    <>
      <NewAppointmentButton
        isAppointmentOpen={isAppointmentOpen}
        setAppointmentOpen={setAppointmentOpen}
        isOpenSuccessPopup={isOpenSuccessPopup}
        setIsOpenSuccessPopup={setIsOpenSuccessPopup}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
        successData={successData}
        setSuccessData={setSuccessData}
      />

      {!isAppointmentOpen && <StaffCalendar />}
    </>
  );
};

export default Appointment;

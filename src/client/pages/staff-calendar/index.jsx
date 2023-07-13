import "@pages/appointment/index.scss";

import React, { useState } from "react";
import CalendarView from "./calendar/index.jsx";
import NewAppointmentButton from "@pages/common/newAppointmentButton";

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

      {!isAppointmentOpen && <CalendarView />}
      <>ABCD</>
    </>
  );
};

export default Appointment;

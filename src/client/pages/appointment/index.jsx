import "../appointment/index.scss";

import React, { useState } from "react";
import CalendarView from "../calendar/index.jsx";
import StaffCalendar from "../staff-calendar/calendar/index";
import NewAppointmentButton from "../common/newAppointmentButton";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { get, isEmpty } from "lodash";
const Appointment = () => {
  let userLocationRoles = {};

  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    userLocationRoles = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }
  const roles = get(userLocationRoles, "roles", []);
  const isPractitioner = roles?.some((role) => {
    if (role?.roleName?.toLowerCase().includes("practitioner")) return role;
  });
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

      {!isAppointmentOpen &&
        (isPractitioner ? (
          <StaffCalendar
            isAppointmentOpen={isAppointmentOpen}
            setAppointmentOpen={setAppointmentOpen}
            isOpenSuccessPopup={isOpenSuccessPopup}
            setIsOpenSuccessPopup={setIsOpenSuccessPopup}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            successData={successData}
            setSuccessData={setSuccessData}
          />
        ) : (
          <CalendarView
            isAppointmentOpen={isAppointmentOpen}
            setAppointmentOpen={setAppointmentOpen}
            isOpenSuccessPopup={isOpenSuccessPopup}
            setIsOpenSuccessPopup={setIsOpenSuccessPopup}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            successData={successData}
            setSuccessData={setSuccessData}
          />
        ))}
    </>
  );
};

export default Appointment;

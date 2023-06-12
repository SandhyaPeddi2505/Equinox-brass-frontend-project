import "../appointment/index.scss";

import { Box, Button } from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import BookingSummaryDialog from "./dialog/bookingSummaryDialog";
import CommonStyleConstants from "../../components/CommonStyleConstants";

const NewAppointmentDialog = lazy(() => import("./dialog/newAppointmentDialog"));
const Appointment = () => {
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);

  const handleDialogOpen = () => {
    setAppointmentOpen(!isAppointmentOpen);
  };
  return (
    <>
      <Button autoFocus sx={CommonStyleConstants().saveChangesButton} onClick={() => handleDialogOpen()}>
        Add Appointment
      </Button>
      <NewAppointmentDialog isOpen={isAppointmentOpen} onClose={handleDialogOpen} />
      <br />
      <br />
      <BookingSummaryDialog />
    </>
  );
};

export default Appointment;

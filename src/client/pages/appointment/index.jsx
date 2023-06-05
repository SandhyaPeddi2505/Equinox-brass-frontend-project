import "../appointment/index.scss";

import { Box, Button } from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import AttachMoneyIcon from "@mui/icons-material/Search";
import BookingSummary from "./components/bookingSummary";
import CommonStyleConstants from "../../components/CommonStyleConstants";
import ConfirmDialog from "@components/dialog/confirmDialog";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/Edit";
import InputAdornment from "@mui/material/InputAdornment";
import { useForm } from "react-hook-form";

const NewAppointmentDialog = lazy(() => import("./dialog/newAppointmentDialog"));
const Appointment = () => {
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [bookingSummary, setBookingSummary] = useState(false);

  const openSummary = () => {
    setBookingSummary(!bookingSummary);
  };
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

      <Button autoFocus sx={CommonStyleConstants().saveChangesButton} onClick={() => openSummary()}>
        BookingSummary
      </Button>
      <BookingSummary isOpen={bookingSummary} onClose={openSummary} />
    </>
  );
};

export default Appointment;

import "../appointment/index.scss";

import { Box, Button } from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import BookingSummaryDialog from "./dialog/bookingSummaryDialog";
import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import AttachMoneyIcon from "@mui/icons-material/Search";
import CommonStyleConstants from "../../components/CommonStyleConstants";
import ConfirmDialog from "@components/dialog/confirmDialog";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/Edit";
import InputAdornment from "@mui/material/InputAdornment";
import { useForm } from "react-hook-form";
import CalendarView from "../calendar/index";
import { emitter } from "@utils/emitter";
import { locales } from "@translations";

const NewAppointmentDialog = lazy(() => import("./dialog/newAppointmentDialog"));
const Appointment = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);

  const handleDialogOpen = () => {
    setAppointmentOpen(!isAppointmentOpen);
  };

  useEffect(() => {
    const onClickMethod = () => {
      // setClientDialogopen(true);
      handleDialogOpen();
    };
    const btnAttr = {
      title: locales[language].NEW_APPOINTMENT,
      // pageHeader: locales[language].CLIENTS_LIST,
      onClickMethod,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);
  return (
    <>
      {/* <Button autoFocus sx={CommonStyleConstants().saveChangesButton} onClick={() => handleDialogOpen()}>
        Add Appointment
      </Button> */}
      <CalendarView />
      <NewAppointmentDialog isOpen={isAppointmentOpen} onClose={handleDialogOpen} />
      <br />
      <br />
      <BookingSummaryDialog />
    </>
  );
};

export default Appointment;

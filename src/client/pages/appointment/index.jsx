import React, { lazy, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Box, Button } from "@mui/material";
import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import AttachMoneyIcon from "@mui/icons-material/Search";
import ConfirmDialog from "@components/dialog/confirmDialog";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/Edit";
import InputAdornment from "@mui/material/InputAdornment";

// import RolesStyles from "./rolesStyleConstants";

const NewAppointmentDialog = lazy(() => import("./dialog/newAppointmentDialog"));
const Appointment = () => {
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const handleDialogOpen = () => {
    setAppointmentOpen(!isAppointmentOpen);
  };
  return (
    <>
      <Button
        autoFocus
        sx={{
          bgcolor: (theme) => theme.palette.button.main,
          color: (theme) => theme.palette.button.contrastText,
          "&:hover": {
            bgcolor: (theme) => theme.palette.button.main
          }
        }}
        onClick={() => handleDialogOpen()}
      >
        Add Appointment
      </Button>
      <NewAppointmentDialog isOpen={isAppointmentOpen} onClose={handleDialogOpen} />
    </>
  );
};

export default Appointment;

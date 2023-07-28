import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
  Select
} from "@mui/material";
import { REGEX, errorMessage } from "@config/app-config";
import React, { useState } from "react";
import { createUserRolesData, getUserRolesData } from "@redux/slices/userRoleData";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useDispatch, useSelector } from "react-redux";

import CloseIcon from "@mui/icons-material/Close";
import CalendarIcon from "@assets/images/svg/calendar-dark-icon.svg";
import ClockIcon from "@assets/images/svg/clock-dark-icon.svg";
import RolesStyles from "../main/rolesStyleConstants";
import TextFieldInput from "@components/textField";
import { getCachedUser } from "@config/msal-auth";
import { isUndefined } from "lodash";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";
import UserStyles from "../../users/dialog/userStyleConstants";

export default function AddNewRoleDialog(props) {
  const [age, setAge] = React.useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const { open, setopen, setIsLoading } = props;
  const [message, setMessage] = useState(false);

  const closeDialog = () => {
    setopen(false);
    reset();
    setMessage();
  };

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      roleName: "",
      roleDescription: ""
    }
  });

  const [selectedRoles, setSelectedRoles] = useState();

  const handleSelectPermission = (dt) => {
    setSelectedRoles((pdt) => [...dt]);
  };

  const onSubmit = (data) => {
    const userId = getCachedUser().username;
    const accessIds = selectedRoles.map(({ key: accessId, value: accessName }) => ({
      accessId,
      accessName,
      accessDescription: "",
      applicationId: 1,
      active: true
    }));
    const rolesData = {
      role: {
        roleId: 1,
        roleName: data.roleName,
        roleDescription: data.roleDescription,
        accessDetails: [...accessIds],
        applicationId: 1
      },
      createdBy: {
        userId,
        role: "MEMBER"
      },
      asyncRequest: true
    };

    if (selectedRoles.length === 0) return;

    setIsLoading(true);
    dispatch(createUserRolesData(rolesData))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].ROLE.concat(" ", locales[language].CREATED, " ", locales[language].SUCCESSFULLY),
            type: "success"
          })
        );
        dispatch(getUserRolesData());
        reset();
        closeDialog();
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(getUserRolesData());
        setIsLoading(false);
      });
  };

  const validationMessage = () => {
    if (isUndefined(selectedRoles)) {
      setSelectedRoles([]);
    }
  };

  return (
    <>
      <Dialog
        fullWidth
        maxWidth="sm"
        open={open}
        aria-labelledby="responsive-dialog-title"
        sx={AppointmentStyles().otherAppointmentDialog}
      >
        <Paper variant="outlined" sx={AppointmentStyles().otherAppointmentDialogPaper}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box>
              <DialogTitle id="responsive-dialog-title" sx={AppointmentStyles().otherAppointmentDialogTitleWrapper}>
                <Box sx={AppointmentStyles().otherAppointmentDialogWrapper}>
                  <Typography component="span" sx={AppointmentStyles().otherAppointmentDialogTitle}>
                    Block
                  </Typography>
                  <CloseIcon sx={AppointmentStyles().otherAppointmentDialogClose} onClick={closeDialog}></CloseIcon>
                </Box>
              </DialogTitle>
              <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
                <Divider sx={{ ml: 2, mr: 2, mb: 1 }}></Divider>
              </Box>
              <DialogContent sx={AppointmentStyles().otherAppointmentDialogContentBg}>
                <Box sx={AppointmentStyles().otherAppointmentDialogContent}>
                  <Typography sx={AppointmentStyles().otherAppointmentDate}>
                    <img src={CalendarIcon} style={{ marginRight: "16px" }} />
                    Mon, 10 April 2023
                  </Typography>
                  <Typography sx={AppointmentStyles().otherAppointmentDate}>
                    <img src={ClockIcon} style={{ marginRight: "16px" }} />
                    07:30 AM - 08:30 AM
                  </Typography>
                </Box>
                <Box sx={AppointmentStyles().otherAppointmentTabSection}>
                  <Button sx={AppointmentStyles().otherAppointmentTabButton}>All Day</Button>
                  <Button sx={AppointmentStyles().otherAppointmentTabButton}>30 Min</Button>
                  <Button sx={AppointmentStyles().otherAppointmentTabButtonActive}>31Hr</Button>
                </Box>
                <Box sx={{ marginBottom: "15px" }}>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Select Reason</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={age}
                      label="Select Reason"
                      onChange={handleChange}
                    >
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </DialogContent>
              <DialogActions sx={{ justifyContent: "center" }}>
                <Button
                  type="submit"
                  onClick={validationMessage}
                  autoFocus
                  sx={AppointmentStyles().otherAppointmentSubmitButton}
                >
                  Submit
                </Button>
              </DialogActions>
            </Box>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}

import { Box, Button, Divider, Typography, Switch, Paper, TextField } from "@mui/material";

import { Close } from "@mui/icons-material";
import DialogTitle from "@mui/material/DialogTitle";
import UserStyles from "./userStyleConstants";
import UsersEditIcon from "@assets/images/svg/usersEditIcon.svg";
import dialogUserImg from "@assets/images/user-img.png";
import { errorMessage, REGEX } from "@config/app-config";
import { Controller, useForm } from "react-hook-form";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";

const UserHeaderInfo = ({setHideButton, data, newUser = false, onClose }) => {
  console.log('data', data);
  const globalReducer = useSelector((state) => state.globalReducer);
  const [isActive, setActive] = useState(true);
  const [isEmailEdit, setIsEmailEdit] = useState(false);
  const [isPhoneEdit, setIsPhoneEdit] = useState(false);
  const { language } = globalReducer;
  const formValues = {
    phoneNo: data?.phoneNumber,
    email: data?.email
  };

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: formValues,
    values: formValues
  });
  const handleSwitchActiveState = (e) => {
    setActive(!isActive);
    setHideButton(true);
  }

  const onEditPhoneIconClick =()=>{
    setIsPhoneEdit(true);
    setHideButton(true);
  }
  const onEditEmailIconClick =()=>{
    setIsEmailEdit(true);
    setHideButton(true);
  }
  const onSunmitHandler =()=>{
    // setIsEmailEdit(false);
    // setHideButton(false);
    // setIsPhoneEdit(false);

  }
  return (
    <DialogTitle id="responsive-dialog-title" sx={UserStyles().userDetailsHeader}>
      <Box sx={UserStyles().userHeaderBoxContent}>
        <img src={dialogUserImg} alt="logo-icon" style={UserStyles().profileImageStyle} />
        <Typography sx={UserStyles().userHeaderBoxInfo}>
          {`${data?.firstName || ""} ${data?.lastName || ""}`}
          <form onSubmit={handleSubmit(onSunmitHandler)}>
          <Box sx={UserStyles().userHeaderBoxSubInfo}>
            <Paper elevation={0} >
              <Controller

                name={locales[language].ACTIVE}
                control={control}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <>
                    {locales[language].ACTIVE}
                    <Switch
                      label={locales[language].ACTIVE}
                      defaultChecked={!data?.accessLocked}
                      onChange={(event) => {
                        onChange(event);
                        handleSwitchActiveState()

                      }}
                    />
                  </>
                )}
              />
            </Paper>
            <Typography sx={UserStyles().userHeaderContent}>
              Employee ID <span style={UserStyles().userHeaderDataLabel}>{`${data?.userId}`}</span>
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>
             
              {isPhoneEdit?    <Controller
                name="phoneNo"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.ALTERPHONE_NUMBER, message: errorMessage.validPhoneNumber }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].PHONE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    onBlur={onSunmitHandler}
                    error={!!errors.phoneNo}
                    helperText={errors.phoneNo ? errors.phoneNo.message : null}
                  />
                )}
              />:
             <> Phone
              <span style={UserStyles().userHeaderDataLabel}>{` ${data?.phoneNumber || errorMessage.notAvailable
              }`}</span>
              <img src={UsersEditIcon} fontSize="inherit" style={{ marginLeft: "7px" }}  onClick={onEditPhoneIconClick}/>
             </>

              }
          
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>
             
              {isEmailEdit? <Controller
                name="email"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.EMAIL, message: errorMessage.validEmail }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].EMAIL}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.email}
                    helperText={errors.email ? errors.email.message : null}
                  />
                )}
              />: 
              <>
               Email
              <span style={UserStyles().userHeaderDataLabel}>{` ${data?.email || errorMessage.notAvailable}`}</span>
              <img src={UsersEditIcon} fontSize="inherit" onClick={onEditEmailIconClick} style={{ marginLeft: "7px" }} />
              </>
              }
             
            </Typography>
          </Box>
          </form>
        </Typography>
        <Button sx={UserStyles().closeButton} onClick={onClose}>
          <Close />
        </Button>
      </Box>
    </DialogTitle>
  );
};
export default UserHeaderInfo;

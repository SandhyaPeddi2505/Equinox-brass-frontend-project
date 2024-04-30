import { Box, Button, Divider, Typography, Switch, Paper, TextField } from "@mui/material";

import { Close } from "@mui/icons-material";
import DialogTitle from "@mui/material/DialogTitle";
import UserStyles from "./userStyleConstants";
import UsersEditIcon from "@assets/images/svg/usersEditIcon.svg";
import dialogUserImg from "@assets/images/user-img.png";
import { errorMessage, REGEX, Permission, constants } from "@config/app-config";
import { Controller, useForm } from "react-hook-form";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { decryptBase64ToJSONArray } from "@utils/common";

const UserHeaderInfo = ({
  setValidEmail,
  setValidPhone,
  setNotValidMosoExternalId,
  setPhoneNo,
  setEmailAdd,
  setMosoExternalIdParam,
  setNotValidUkgId,
  setUkgIdParam,
  setActiveSwitch,
  setUserChange,
  data,
  newUser = false,
  onClose
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const [isActive, setActive] = useState(true);
  const [isEmailEdit, setIsEmailEdit] = useState(false);
  const [email, setemail] = useState(data?.email);
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [isEmailRequired, setIsEmailRequired] = useState(false);
  const [isPhoneEdit, setIsPhoneEdit] = useState(false);
  const [isMosoExternalIdEdit, setIsMosoExternalIdEdit] = useState(false);
  const [isUkgIdEdit, setIsUkgIdEdit] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(data?.phoneNumber);
  const [mosoExternalId, setMosoExternalId] = useState(data?.employeeMosoId || "");
  const [ukgId, setUkgId] = useState(data?.ukgId || "");
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isPhoneRequired, setIsPhoneRequired] = useState(false);
  const [isMosoExternalIdError, setIsMosoExternalIdError] = useState(false);
  const [isUkgIdError, setIsUkgIdError] = useState(false);
  const { language } = globalReducer;
  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation));
  const hasPermissionManageEmployeeIDS = selectedSpaLocation?.roles.some((role) =>
    role?.accessDetails?.some((access) => access?.accessName === Permission?.ManageEmployeeIDS)
  );
  const formValues = {
    phoneNo: data?.phoneNumber,
    email: data?.email,
    Active: !data?.accessLocked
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
  const handlePhoneNumberChange = (e) => {
    const value = e.target.value;
    setPhoneNumber(value);
    setIsPhoneRequired(value.trim() === "");
    const check = new RegExp(REGEX.PHONE_NUMBER).test(value);
    setIsValidPhone(check);
    setValidPhone(true);
    if (check) {
      setPhoneNo(e.target.value);
      setValidPhone(false);
    }
  };

  const handleMosoExternalIdChange = (e) => {
    const value = e.target.value;
    setMosoExternalId(value);
    if(value.trim().length === 0) {
      setNotValidMosoExternalId(true) 
      setIsMosoExternalIdError(errorMessage.mosoExternalIdRequired);
    }else{
      if(value.trim().length < 3){
        setNotValidMosoExternalId(true);
        setIsMosoExternalIdError(errorMessage.mosoMinLength);
      }else{
        setNotValidMosoExternalId(false);
        setIsMosoExternalIdError("");
        setMosoExternalIdParam(value)
      }
    }
  };

  const handleUkgIdChange = (e) => {
    const value = e.target.value;
    setUkgId(value);
    if(value.trim().length === 0) {
      setNotValidUkgId(true) 
      setIsUkgIdError(errorMessage.ukgIdRequired);
    }else{
      if(value.trim().length < 3){
        setNotValidUkgId(true);
        setIsUkgIdError(errorMessage.ukgMinLength);
      }else{
        setNotValidUkgId(false);
        setIsUkgIdError("");
        setUkgIdParam(value)
      }
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setemail(value);
    setIsEmailRequired(value.trim() === "");
    const newcheck = new RegExp(REGEX.EMAILVALID);
    const check = newcheck.test(value);
    setValidEmail(true);
    setIsValidEmail(check);
    if (check) {
      setEmailAdd(e.target.value);
      setValidEmail(false);
    }
  };

  useEffect(() => {}, [isValidPhone]);

  const handleSwitchActiveState = (e) => {
    setActive(e);
    setActiveSwitch(e);
    setUserChange(true);
  };

  const onEditPhoneIconClick = () => {
    setIsPhoneEdit(true);
    setUserChange(true);
  };

  const onEditMosoExternalIdIconClick = () => {
    setIsMosoExternalIdEdit(true);
    setUserChange(true);
  };

  const onEditUkgIdIconClick = () => {
    setIsUkgIdEdit(true);
    setUserChange(true);
  };

  const onEditEmailIconClick = () => {
    setIsEmailEdit(true);
    setUserChange(true);
  };

  return (
    <DialogTitle id="responsive-dialog-title" sx={UserStyles().userDetailsHeader}>
      <Box sx={UserStyles().userHeaderBoxContent}>
        <img src={dialogUserImg} alt="logo-icon" style={UserStyles().profileImageStyle} />
        <Typography sx={UserStyles().userHeaderBoxInfo}>
          {`${data?.firstName || ""} ${data?.lastName || ""}`}
          <form>
            <Box sx={UserStyles().userHeaderBoxSubInfo}>
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: (theme) => theme.palette.primary.contrastText,
                  color: "#8C71DF",
                  fontSize: "14px",
                  fontWeight: "600",
                  marginRight: "16px"
                }}
              >
                <Controller
                  name={locales[language].ACTIVE}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <>
                      <Switch
                        color="primary"
                        sx={{
                          width: 50,
                          marginRight: "12px",
                          ".Mui-checked": {
                            ".MuiSwitch-thumb": {
                              color: "#8C71DF"
                            },
                            ".MuiSwitch-track": {
                              backgroundColor: "rgba(132, 133, 143, 0.8)"
                            }
                          }
                        }}
                        label={locales[language].ACTIVE}
                        defaultChecked={!data?.accessLocked}
                        onChange={(event) => {
                          onChange(event);
                          handleSwitchActiveState(value);
                        }}
                      />
                      {locales[language].ACTIVE}
                    </>
                  )}
                />
              </Paper>
              {hasPermissionManageEmployeeIDS && (
                <>
                  <Typography sx={UserStyles().userHeaderContent}>
                    Employee ID <span style={UserStyles().userHeaderDataLabel}>{`${data?.externalId}`}</span>
                  </Typography>
                  <Typography sx={UserStyles().userHeaderContent}>
                    {isMosoExternalIdEdit ? (
                      <>
                        <TextField
                          label={locales[language].MOSO_EXTERNAL_ID}
                          variant="outlined"
                          fullWidth
                          margin="normal"
                          value={mosoExternalId}
                          onChange={handleMosoExternalIdChange}
                        />
                        {isMosoExternalIdError && <Box sx={{ color: (theme) => theme.palette.error.main }}>{isMosoExternalIdError}</Box>}
                      </>
                    ) : (
                      <>
                        {" "}
                        {locales[language].MOSO_EXTERNAL_ID}
                        <span style={UserStyles().userHeaderDataLabel}>{` ${
                          data?.employeeMosoId || errorMessage.notAvailable
                        }`}</span>
                        <img
                          src={UsersEditIcon}
                          fontSize="inherit"
                          style={{ marginLeft: "7px", cursor: "pointer" }}
                          onClick={onEditMosoExternalIdIconClick}
                        />
                      </>
                    )}
                  </Typography>
                  <Typography sx={UserStyles().userHeaderContent}>
                    {isUkgIdEdit ? (
                      <>
                        <TextField
                          label={locales[language].UKG_ID}
                          variant="outlined"
                          fullWidth
                          margin="normal"
                          value={ukgId}
                          onChange={handleUkgIdChange}
                        />
                        {isUkgIdError && <Box sx={{ color: (theme) => theme.palette.error.main }}>{isUkgIdError}</Box>}
                      </>
                    ) : (
                      <>
                        {" "}
                        {locales[language].UKG_ID}
                        <span style={UserStyles().userHeaderDataLabel}>{` ${
                          data?.ukgId || errorMessage.notAvailable
                        }`}</span>
                        <img
                          src={UsersEditIcon}
                          fontSize="inherit"
                          style={{ marginLeft: "7px", cursor: "pointer" }}
                          onClick={onEditUkgIdIconClick}
                        />
                      </>
                    )}
                  </Typography>
                </>
              )}
              <Typography sx={UserStyles().userHeaderContent}>
                {isPhoneEdit ? (
                  <>
                    <TextField
                      label={locales[language].PHONE}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={phoneNumber}
                      onChange={handlePhoneNumberChange}
                    />
                    {isPhoneRequired && <Box>Phone number is required</Box>}
                    {!isValidPhone && !isPhoneRequired && <Box>Invalid phone number</Box>}
                  </>
                ) : (
                  <>
                    {" "}
                    {locales[language].PHONE}
                    <span style={UserStyles().userHeaderDataLabel}>{` ${
                      data?.phoneNumber || errorMessage.notAvailable
                    }`}</span>
                    <img
                      src={UsersEditIcon}
                      fontSize="inherit"
                      style={{ marginLeft: "7px", cursor: "pointer" }}
                      onClick={onEditPhoneIconClick}
                    />
                  </>
                )}
              </Typography>
              <Typography sx={UserStyles().userHeaderContent}>
                {isEmailEdit ? (
                  <>
                    <TextField
                      label={locales[language].EMAIL}
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      value={email}
                      onChange={handleEmailChange}
                    />
                    {isEmailRequired && <Box>Email is required</Box>}
                    {!isValidEmail && !isEmailRequired && <Box>Invalid Email Address</Box>}
                  </>
                ) : (
                  <>
                    Email
                    <span style={UserStyles().userHeaderDataLabel}>{` ${
                      data?.email || errorMessage.notAvailable
                    }`}</span>
                    <img
                      src={UsersEditIcon}
                      fontSize="inherit"
                      onClick={onEditEmailIconClick}
                      style={{ marginLeft: "7px", cursor: "pointer" }}
                    />
                  </>
                )}
              </Typography>
            </Box>
          </form>
        </Typography>
      </Box>
      <Button sx={UserStyles().closeButton} onClick={onClose}>
        <Close />
      </Button>
    </DialogTitle>
  );
};
export default UserHeaderInfo;

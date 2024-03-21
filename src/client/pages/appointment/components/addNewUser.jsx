import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Typography, Box, Grid, TextField, IconButton } from "@mui/material";
import TextFieldInput from "@components/textField";
import { get as isEmpty } from "lodash";
import { locales } from "@translations";
import { REGEX, errorMessage } from "@config/app-config";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Controller } from "react-hook-form";
import Backdrop from "@components/loader";
import { Close } from "@mui/icons-material";
import { getSelectedCountryCode } from "@utils/common";

const AddNewUser = ({ control, setIsShowAddAppointmentLine, getValues, watch, setHookFormName, handleClose }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const addNewClientLoading = useSelector((state) => state.addNewClientReducer?.addClientListing?.loading);
  const { language } = globalReducer;
  const { firstName, lastName, email, phone } = getValues();
  const selectedCountryCode = getSelectedCountryCode();

  useEffect(() => {
    watch("firstName");
    watch("lastName");
    watch("email");
    watch("phone");
  }, []);

  useEffect(() => {
    if (firstName && lastName) {
      setHookFormName(firstName + " " + lastName);
    } else if (!isEmpty(firstName) && !isEmpty(lastName) && !isEmpty(email) && !isEmpty(phone)) {
      setIsShowAddAppointmentLine(true);
    } else {
      setIsShowAddAppointmentLine(false);
      setHookFormName("");
    }
  }, [firstName, lastName, email, phone]);

  const validatePhone = async (phone) => {
    const cleanedNumber = _.trimStart(phone.replace(/\s/g, ''), '+44');
    const lengthIsValid = cleanedNumber.length >= 10 && cleanedNumber.length <= 11;
    if (selectedCountryCode === "UK" && !lengthIsValid) {
      return errorMessage.phoneNumberLengthUK;
    }else if (selectedCountryCode !== "UK" && phone && phone?.length !== 10) {
      return errorMessage.phoneNumberLength;
    }
    return true;
  };
  const validateEmailExists = async (email) => {
    if (!REGEX.EMAILVALID.test(email)) {
      return errorMessage.validEmail;
    }
  };

  return addNewClientLoading ? (
    <Backdrop open={addNewClientLoading} />
  ) : (
    <form>
      <Box sx={AppointmentStyles().newAppointmentBox}>
        <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
          <Box>
            <Typography sx={AppointmentStyles().dialogTitle}>{locales[language].ADD_NEW_CUSTOMER}</Typography>
            <Typography sx={AppointmentStyles().dialogTitleDesc}>{locales[language].MENDETORY_FIELDS}</Typography>
          </Box>
          <IconButton
            aria-label="close"
            color="inherit"
            onClick={handleClose}
            sx={AppointmentStyles().appointmentIconButton}
          >
            <Close sx={AppointmentStyles().appointmentClose} />
          </IconButton>
        </Box>
        <Grid container spacing={3} mt={1}>
          <Grid item lg={6} md={6}>
            <TextFieldInput
              isRequired
              id="firstName"
              label={locales[language].FIRST_NAME}
              variant="outlined"
              fullWidth
              sx={{ mb: 3 }}
              control={control}
              pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <TextFieldInput
              isRequired
              id="lastName"
              label={locales[language].LAST_NAME}
              variant="outlined"
              fullWidth
              sx={{ mb: 3 }}
              control={control}
              pattern={{ value: REGEX.NAME, message: errorMessage.validText }}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
              name="email"
              control={control}
              rules={{
                required: errorMessage.Required,
                pattern: { value: REGEX.EMAILVALID, message: errorMessage.validEmail },
                validate: validateEmailExists
              }}
              render={({ field, fieldState: { error } }) => (
                <>
                  <TextField
                    id="email"
                    name="email"
                    label={locales[language].EMAIL_ID}
                    variant="outlined"
                    fullWidth
                    {...field}
                    sx={{ mb: 2 }}
                    error={error}
                    helperText={error ? error.message : null}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                  />
                </>
              )}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
              name="phone"
              control={control}
              rules={{
                required: errorMessage.Required,
                pattern: { value: selectedCountryCode === "UK" ? REGEX.PHONE_NUMBER_UK : REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber },
                validate: validatePhone
              }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  id="phone"
                  name="phone"
                  label={locales[language].PHONE_NUMBER}
                  variant="outlined"
                  fullWidth
                  {...field}
                  sx={{ mb: 2 }}
                  error={error}
                  helperText={error ? error.message : null}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                />
              )}
            />
          </Grid>
        </Grid>
      </Box>
    </form>
  );
};

export default AddNewUser;

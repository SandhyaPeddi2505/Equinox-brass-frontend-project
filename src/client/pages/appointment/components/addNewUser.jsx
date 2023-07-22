import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, Box, Button, Grid } from "@mui/material";
import TextFieldInput from "@components/textField";
import { find as _find, isEmpty } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.png";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { REGEX, errorMessage } from "@config/app-config";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";

const AddNewUser = ({ control, errors, register, setIsShowAddAppointmentLine, getValues, watch, setHookFormName }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { firstName, lastName, email, phone } = getValues();

  useEffect(() => {
    setIsShowAddAppointmentLine(true);
    watch("firstName");
    watch("lastName");
    watch("email");
    watch("phone");
  }, []);

  useEffect(() => {
    if (!isEmpty(firstName) && !isEmpty(lastName) && !isEmpty(email) && !isEmpty(phone)) {
      setIsShowAddAppointmentLine(true);
      setHookFormName(firstName + " " + lastName);
    } else {
      setIsShowAddAppointmentLine(false);
      setHookFormName("");
    }
  }, [firstName, lastName, email, phone]);

  return (
    <>
      <Box sx={AppointmentStyles().addNewCustomerWrapper}>
        <Typography sx={AppointmentStyles().addNewCustomer}>{locales[language].ADD_NEW_CUSTOMER}</Typography>
        <Typography sx={AppointmentStyles().addNewCustomerSubtext}>{locales[language].MENDETORY_FIELDS}</Typography>
        <Grid container spacing={3}>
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
              pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <TextFieldInput
              isRequired
              id="email"
              label={locales[language].EMAIL}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              control={control}
              pattern={{ value: REGEX.EMAILVALID, message: errorMessage.validEmail }}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <TextFieldInput
              control={control}
              isRequired
              id="phone"
              label={locales[language].PHONE_NUMBER}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              pattern={{ value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddNewUser;

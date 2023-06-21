import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, Box, Button, Grid } from "@mui/material";
import TextFieldInput from "@components/textField";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { REGEX, errorMessage } from "@config/app-config";

const AddNewUser = ({ control, errors, register, setIsShowAddAppointmentLine }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  useEffect(() => {
    setIsShowAddAppointmentLine(true);
  }, []);
  return (
    <>
      <Box sx={{ margin: "60px" }}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          {locales[language].ADD_NEW_USER}
        </Typography>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          {locales[language].MENDETORY_FIELDS}
        </Typography>
        <Grid container spacing={2}>
          <Grid item lg={6} md={6}>
            <TextFieldInput
              isRequired
              id="firstName"
              label={locales[language].FIRST_NAME}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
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
              sx={{ mb: 2 }}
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

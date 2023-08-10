import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Typography, Box, Grid, TextField, IconButton } from "@mui/material";
import TextFieldInput from "@components/textField";
import { get as _get, isEmpty } from "lodash";
import { locales } from "@translations";
import { REGEX, errorMessage } from "@config/app-config";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Controller } from "react-hook-form";
import { fetchSearchClientList } from "@redux/slices/addNewClient";
import Backdrop from "@components/loader";
import { Close } from "@mui/icons-material";

const AddNewUser = ({
  control,
  errors,
  register,
  setIsShowAddAppointmentLine,
  getValues,
  watch,
  setHookFormName,
  handleClose
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { firstName, lastName, email, phone } = getValues();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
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

  const validatePhone = async (phone) => {
    if (phone && phone?.length !== 10) {
      return errorMessage.phoneNumberLength;
    }
    return true;
  };
  const validateEmailExists = async (email) => {
    if (!REGEX.EMAILVALID.test(email)) {
      return errorMessage.validEmail;
    } else {
      const paginationData = {
        searchData: email || "*",
        page: 0,
        pageSize: 0
      };
      let emailExists = false;
      setIsLoading(true);
      try {
        const response = await dispatch(fetchSearchClientList(paginationData));
        const data = await response;
        const customers = _get(data, "payload.data.filteredClient");
        emailExists = customers?.length > 0 && customers?.some((customer) => customer.email === email);
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
      }
      return emailExists ? errorMessage.emailExist : true;
    }
  };

  return isLoading ? (
    <Backdrop open={isLoading} />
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
              pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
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
                pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber },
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

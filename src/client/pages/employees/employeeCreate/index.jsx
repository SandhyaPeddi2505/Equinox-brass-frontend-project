import React, { useEffect } from "react";
import { TextField, Button, Box, Grid, Container, Backdrop, CircularProgress, MenuItem } from "@mui/material";
import { DateField } from "@mui/x-date-pickers/DateField";
import BodyHeader from "@components/layout/header/bodyHeader";

import { errorMessage, REDUX_KEYS } from "@config/app-config";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { showSnackBar } from "@redux/slices/global";
import { updateRegisterMember, clearRegisterUser } from "@redux/slices/registerMember";
import { locales } from "@translations";

import get from "lodash.get";

const RegisterEmployee = () => {
  const dispatch = useDispatch();
  const registerMember = useSelector((store) => store[REDUX_KEYS.REGISTER_MEMBER]);
  const { user } = registerMember;
  const { handleSubmit, control } = useForm({
    defaultValues: {
      prefix: get(user, "Prefix") || "",
      firstName: get(user, "FirstName") || "",
      lastName: get(user, "LastName") || "",
      email: get(user, "Email") || "",
      addressLine1: get(user, "Address Line 1") || "",
      addressLine2: get(user, "Address Line 2") || "",
      zip: get(user, "ZIP") || ""
    }
  });

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  useEffect(() => {
    return () => {
      dispatch(clearRegisterUser());
    };
  }, [dispatch]);

  useEffect(() => {
    if (get(registerMember, "success.IsSuccess")) {
      dispatch(
        showSnackBar({
          open: true,
          message: "Member Registered Successfully!",
          type: "success"
        })
      );
    }
  }, [dispatch, registerMember]);

  const onSubmit = (data) => {
    dispatch(updateRegisterMember(data));
  };

  // FOR RENERING FORM FIELDS
  const getFormField = (id, label, pattern, type) => {
    return (
      <Controller
        name={id}
        control={control}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextField
            fullWidth
            label={label}
            value={value}
            onChange={onChange}
            type={type}
            error={!!error}
            helperText={error ? error.message : null}
          />
        )}
        rules={{
          required: { value: true, message: errorMessage.Required },
          pattern: { value: pattern?.value, message: pattern?.message }
        }}
      />
    );
  };

  const getFormSelectField = (id, label, options, defVal) => {
    return (
      <TextField select id={id} label={label} defaultValue={defVal || ""} fullWidth>
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
    );
  };

  return (
    <>
      <BodyHeader heading={locales[language].REGISTER_EMPLOYEE} sx={{ color: (theme) => theme.primary.contrastText }} />
      <Box component="div" sx={{ mt: 12, textAlign: "center" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Container maxWidth="md">
            <Grid container spacing={4}>
              <Grid item xs={2} md={4}>
                {getFormSelectField("prefix", locales[language].PREFIX, ["Mr.", "Mrs."])}
              </Grid>
              <Grid item xs={5} md={4}>
                {getFormField(
                  "firstName",
                  locales[language].FIRST_NAME,
                  { value: /^[A-Za-z]+$/i, message: errorMessage.validLastName },
                  "text"
                )}
              </Grid>
              <Grid item xs={5} md={4}>
                {getFormField(
                  "lastName",
                  locales[language].LAST_NAME,
                  { value: /^[A-Za-z]+$/i, message: errorMessage.validLastName },
                  "text"
                )}
              </Grid>

              <Grid item xs={12} md={4}>
                {getFormField(
                  "email",
                  locales[language].EMAIL,
                  {
                    value: /^[A-Za-z0-9_!#$%&'*+/=?`{|}~^.-]+@[A-Za-z0-9.-]+$/,
                    message: errorMessage.validEmail
                  },
                  "email"
                )}
              </Grid>
              <Grid item xs={6} md={4}>
                <DateField label={locales[language].DOB} format="DD-MM-YYYY" fullWidth />
              </Grid>
              <Grid item xs={6} md={4}>
                {getFormSelectField("gender", "Select", ["Male", "Female", "Other"])}
              </Grid>

              <Grid item xs={12} md={4}>
                {getFormField("addressLine1", locales[language].ADDRESS_LINE1, {}, "text")}
              </Grid>
              <Grid item xs={12} md={4}>
                {getFormField("addressLine2", locales[language].ADDRESS_LINE2, {}, "text")}
              </Grid>

              <Grid item xs={3} md={4}>
                {getFormSelectField("country", locales[language].COUNTRY, ["India", "USA"])}
              </Grid>
              <Grid item xs={3} md={4}>
                {getFormSelectField("state", locales[language].STATE, ["Maharashtra", "Goa"])}
              </Grid>
              <Grid item xs={3} md={4}>
                {getFormSelectField("city", locales[language].CITY, ["Kolhapur", "Pune", "Mumbai", "Satara"])}
              </Grid>
              <Grid item xs={3} md={4}>
                {getFormField("zip", locales[language].ZIP, {}, "text", { value: null })}
              </Grid>
            </Grid>
          </Container>

          <Box component="div">
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                bgcolor: (theme) => theme.palette.primary.main,
                color: (theme) => theme.palette.primary.contrastText
              }}
            >
              {locales[language].REGISTER}
            </Button>
            <Button
              type="button"
              variant="text"
              size="large"
              sx={{
                mt: 2,
                ml: 2
              }}
            >
              {locales[language].CANCEL}
            </Button>
            <Backdrop open={get(registerMember, "loading")}>
              <CircularProgress />
            </Backdrop>
          </Box>
        </form>
      </Box>
    </>
  );
};

export default RegisterEmployee;

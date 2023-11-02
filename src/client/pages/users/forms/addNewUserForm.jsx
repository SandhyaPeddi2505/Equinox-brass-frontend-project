import { Button, DialogActions, DialogContent, Divider, Grid, TextField, Typography } from "@mui/material";
import { REGEX, errorMessage, genders, successMessage } from "@config/app-config";

import { Controller } from "react-hook-form";
import MenuItem from "@mui/material/MenuItem";
import React from "react";
import UserStyles from "../dialog/userStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const addNewUserForm = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { handleSubmit, errors, control } = props;
  const onError = (data) => {};
  return (
    <form onSubmit={handleSubmit(props.onSubmit, onError)}>
      <DialogContent sx={UserStyles().backGroundColorTheme}>
        <Grid container spacing={3} sx={{ pl: 2.5, pb: 15, pt: 2 }}>
          <Grid item lg={6} md={6}>
            <Controller
              name="firstName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].FIRST_NAME}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 1 }}
                  error={!!errors.firstName}
                  helperText={errors.firstName ? errors.firstName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
              name="lastName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].LAST_NAME}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 1 }}
                  error={!!errors.lastName}
                  helperText={errors.lastName ? errors.lastName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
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
                  error={!!errors.email}
                  helperText={errors.email ? errors.email.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
              name="employeeId"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].EMPLOYEE_ID}
                  variant="outlined"
                  fullWidth
                  error={!!errors.employeeId}
                  helperText={errors.employeeId ? errors.employeeId.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
              name="mobileNo"
              control={control}
              rules={{
                required: errorMessage.Required,
                pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }
              }}
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].PHONE_NUMBER}
                  variant="outlined"
                  fullWidth
                  error={!!errors.mobileNo}
                  helperText={errors.mobileNo ? errors.mobileNo.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
              name="ukgId"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TextField {...field} label={locales[language].UKG_ID} variant="outlined" fullWidth />
              )}
            />
          </Grid>
          <Grid item lg={6} md={6}>
            <Controller
              name="employeeMosoId"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TextField {...field} label={locales[language].EMPOLYEE_MOSO_ID} variant="outlined" fullWidth />
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={UserStyles().dialogActions}>
        <Button autoFocus onClick={props.handleClose} sx={UserStyles().cancelButton}>
          {locales[language].CANCEL}
        </Button>
        <Button autoFocus sx={UserStyles().proceedButton} type="submit">
          {locales[language].PROCEED}
        </Button>
      </DialogActions>
    </form>
  );
};

export default addNewUserForm;

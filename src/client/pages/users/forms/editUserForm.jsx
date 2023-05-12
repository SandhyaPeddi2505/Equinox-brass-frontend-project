import React from "react";
import { Grid, DialogContent, Typography, TextField, DialogActions, Button } from "@mui/material";
import { Controller } from "react-hook-form";
import { useTheme } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { genders, REGEX, errorMessage, successMessage } from "@config/app-config";
const editUserForm = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { handleSubmit, errors, control } = props;
  const dispatch = useDispatch();
  const onError = (data) => {};
  return (
    <form onSubmit={handleSubmit(props.onSubmit, onError)}>
      <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
        <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
          <Grid item lg={6}>
            <Controller
              name="firstName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].FIRST_NAME}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.firstName}
                  helperText={errors.firstName ? errors.firstName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="middleName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].MIDDLE_NAME}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.middleName}
                  helperText={errors.middleName ? errors.middleName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="lastName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].LAST_NAME}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.lastName}
                  helperText={errors.lastName ? errors.lastName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="email"
              control={control}
              rules={{
                required: errorMessage.Required,
                pattern: { value: REGEX.EMAIL, message: errorMessage.validEmail }
              }}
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
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="mobileNo"
              control={control}
              rules={{
                required: errorMessage.Required,
                pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={locales[language].PHONE_NUMBER}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.mobileNo}
                  helperText={errors.mobileNo ? errors.mobileNo.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="gender"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  id="outlined-select-currency"
                  sx={{ minWidth: "100%", mt: 2 }}
                  select
                  error={!!errors.gender}
                  label={locales[language].GENDER}
                  value={String(field?.value)}
                  helperText={errors.gender ? errors.gender.message : null}
                >
                  {genders &&
                    genders.map((option) => (
                      <MenuItem key={option.key} value={option.value} sx={{ minWidth: "100%" }}>
                        {option.label}
                      </MenuItem>
                    ))}
                </TextField>
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ display: "flex", justifyContent: "end", mr: 2 }}>
        <Button
          autoFocus
          onClick={props.handleClose}
          sx={{
            borderColor: (theme) => theme.palette.button.main,
            color: (theme) => theme.palette.button.main,
            border: 1,
            bordercolor: (theme) => theme.palette.button.main
          }}
        >
          {locales[language].CANCEL}
        </Button>
        <Button
          autoFocus
          sx={{
            bgcolor: (theme) => theme.palette.button.main,
            color: (theme) => theme.palette.button.contrastText
          }}
          type="submit"
        >
          {locales[language].PROCEED}
        </Button>
      </DialogActions>
    </form>
  );
};

export default editUserForm;

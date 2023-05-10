import React from "react";
import { Grid, DialogContent, TextField } from "@mui/material";
import { Controller } from "react-hook-form";
import MenuItem from "@mui/material/MenuItem";
import { useDispatch } from "react-redux";
import { genders, REGEX, errorMessage, successMessage } from "@config/app-config";
const addNewUserForm = (props) => {
  const { handleSubmit, errors, control } = props;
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
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="First Name"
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
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Middle Name"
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
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Last Name"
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
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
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
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Mobile Number"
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
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  id="outlined-select-currency"
                  sx={{ minWidth: "100%", mt: 2 }}
                  select
                  error={!!errors.gender}
                  label={"Gender"}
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
    </form>
  );
};

export default addNewUserForm;

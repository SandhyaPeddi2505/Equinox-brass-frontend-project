import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import { Box, Button, Container, DialogActions, DialogContent, Grid, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import React, { useEffect, useState } from "react";

import MenuItem from "@mui/material/MenuItem";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../practitionerStyles";
import { updateTechnicianDetails } from "@redux/slices/technicianSlice";
import { useDispatch } from "react-redux";

const details = (props) => {
  const dispatch = useDispatch();
  const { technicianDetails, getData } = props;
  const formValues = {
    technicianName: technicianDetails?.technicianName || "",
    technicianLastName: technicianDetails?.technicianLastName || "",
    phone: technicianDetails?.phone || "",
    email: technicianDetails?.email || "",
    alternatePhone: technicianDetails?.alternatePhone || "",
    alternateEmail: technicianDetails?.alternateEmail || "",
    gender: technicianDetails?.gender || "",
    joiningDate: technicianDetails?.joiningDate || "",
    licence: technicianDetails?.licence || "",
    manager: technicianDetails?.manager || ""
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
  const onSubmit = (data) => {
    const { technicianDetails } = props;
    const payload = technicianDetails;
    (payload.profileImage = props.payload.profileImage),
    (payload.technicianName = data.technicianName),
      (payload.technicianLastName = data.technicianLastName),
      (payload.phone = data.phone),
      (payload.alternatePhone = data.alternatePhone),
      (payload.gender = data.gender),
      (payload.joiningDate = data.joiningDate),
      (payload.licence = data.licence),
      (payload.manager = data.manager),
      (payload.email = data.email),
      (payload.alternateEmail = data.alternateEmail);
    dispatch(updateTechnicianDetails(payload))
      .unwrap()
      .then((response) => {
        props.handleEdit();
        getData();
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.employeeDetailsUpdate,
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const onError = (data) => {};
  const rowData = {};
  return (
    <Container>
      <Grid sx={{ pl: 2, pt: 5 }} container spacing={4} mb={4}>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, padding: "0px" }}>
            <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              <Grid item lg={12}>
                <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                  <AssignmentIndOutlined />
                  <Typography sx={styleData.profileDataTitle}>Personal Information</Typography>
                </Box>
              </Grid>
              <Grid item lg={6}>
                <Controller
                  name="technicianName"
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
                      error={!!errors.technicianName}
                      helperText={errors.technicianName ? errors.technicianName.message : null}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={6}>
                <Controller
                  name="technicianLastName"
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
                      error={!!errors.technicianLastName}
                      helperText={errors.technicianLastName ? errors.technicianLastName.message : null}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={4}>
                <Controller
                  name="phone"
                  control={control}
                  rules={{
                    required: errorMessage.Required,
                    pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Phone"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.phone}
                      helperText={errors.phone ? errors.phone.message : null}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={4}>
                <Controller
                  name="alternatePhone"
                  control={control}
                  rules={{
                    required: errorMessage.Required,
                    pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Alternate Phone"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.alternatePhone}
                      helperText={errors.alternatePhone ? errors.alternatePhone.message : null}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={4}>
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
                      label={"Gender"}
                      value={String(field?.value.toLowerCase())}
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
              <Grid item lg={6}>
                <Controller
                  name="email"
                  control={control}
                  rules={{
                    required: errorMessage.Required,
                    pattern: { value: REGEX.Email, message: errorMessage.validEmail }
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
                  name="alternateEmail"
                  control={control}
                  rules={{
                    required: errorMessage.Required,
                    pattern: { value: REGEX.Email, message: errorMessage.validEmail }
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Alternate Email"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.alternateEmail}
                      helperText={errors.alternateEmail ? errors.alternateEmail.message : null}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={12}>
                <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                  <BusinessCenterOutlined />
                  <Typography sx={styleData.profileDataTitle}>Professional Information</Typography>
                </Box>
              </Grid>
              <Grid item lg={4}>
                <Controller
                  name="joiningDate"
                  control={control}
                  rules={{
                    required: errorMessage.Required
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Joining Date"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.joiningDate}
                      helperText={errors.joiningDate ? errors.joiningDate.message : null}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={4}>
                <Controller
                  name="licence"
                  control={control}
                  rules={{
                    required: errorMessage.Required
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Licence"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.licence}
                      helperText={errors.licence ? errors.licence.message : null}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={4}>
                <Controller
                  name="manager"
                  control={control}
                  rules={{
                    required: errorMessage.Required
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Manager"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.manager}
                      helperText={errors.manager ? errors.manager.message : null}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText
              }}
              type="submit"
            >
              Save
            </Button>
          </DialogActions>
        </form>
      </Grid>
    </Container>
  );
};

export default details;

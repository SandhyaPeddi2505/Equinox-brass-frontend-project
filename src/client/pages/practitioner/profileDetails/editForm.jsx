import React, { useState, useEffect } from "react";
import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import {
  Button,
  Box,
  Container,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import MenuItem from "@mui/material/MenuItem";
import { useDispatch } from "react-redux";
import { updateTechnicianDetails } from "@redux/slices/technicianSlice";
import { genders, REGEX, errorMessage } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";

const details = (props) => {
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      technicianName: props?.technicianDetails?.technicianName,
      technicianLastName: props?.technicianDetails?.technicianLastName,
      phone: props?.technicianDetails?.phone,
      email: props?.technicianDetails?.email,
      alternatePhone: props?.technicianDetails?.alternatePhone,
      alternateEmail: props?.technicianDetails?.alternateEmail,
      gender: props?.technicianDetails?.gender,
      joiningDate: props?.technicianDetails?.joiningDate,
      licence: props?.technicianDetails?.licence,
      manager: props?.technicianDetails?.manager
    },
    values: {
      technicianName: props?.technicianDetails?.technicianName,
      technicianLastName: props?.technicianDetails?.technicianLastName,
      phone: props?.technicianDetails?.phone,
      email: props?.technicianDetails?.email,
      alternatePhone: props?.technicianDetails?.alternatePhone,
      alternateEmail: props?.technicianDetails?.alternateEmail,
      gender: props?.technicianDetails?.gender,
      joiningDate: props?.technicianDetails?.joiningDate,
      licence: props?.technicianDetails?.licence,
      manager: props?.technicianDetails?.manager
    }
  });
  const onSubmit = (data) => {
    console.log(data);
    const { technicianDetails } = props;
    const payload = technicianDetails;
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
        console.log(response);
        props.handleEdit();
        dispatch(
          showSnackBar({
            open: true,
            message: "Employee Details Updated Successfully!",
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
                  <Typography sx={{ marginBottom: "12px", fontSize: "12px", fontWeight: "700" }}>
                    Personal Information
                  </Typography>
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
                  <Typography sx={{ marginBottom: "12px", fontSize: "12px", fontWeight: "700" }}>
                    Professional Information
                  </Typography>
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

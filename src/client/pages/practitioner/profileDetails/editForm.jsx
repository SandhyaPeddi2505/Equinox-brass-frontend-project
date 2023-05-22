import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import { Box, Button, Container, DialogActions, DialogContent, Grid, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import MenuItem from "@mui/material/MenuItem";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../practitionerStyles";
import { updateTechnicianDetails } from "@redux/slices/technicianSlice";

const details = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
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
      <Grid container spacing={4}>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
            <Grid item lg={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                <AssignmentIndOutlined />
                <Typography sx={styleData.profileDataTitle}>{locales[language].PERSONAL_INFORMATION}</Typography>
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
                    label={locales[language].FIRST_NAME}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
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
                    label={locales[language].LAST_NAME}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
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
                    label={locales[language].PHONE_NUMBER}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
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
                    label={locales[language].ALTERNATE_PHONE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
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
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
                    error={!!errors.gender}
                    label={locales[language].GENDER}
                    value={String(field?.value?.toLowerCase())}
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
                  pattern: { value: REGEX.EMAIL, message: errorMessage.validEmail }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].EMAIL}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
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
                  pattern: { value: REGEX.EMAIL, message: errorMessage.validEmail }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].ALTERNATE_EMAIL}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
                    error={!!errors.alternateEmail}
                    helperText={errors.alternateEmail ? errors.alternateEmail.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                <BusinessCenterOutlined />
                <Typography sx={styleData.profileDataTitle}>{locales[language].PROFESSIONAL_INFORMATION}</Typography>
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
                    label={locales[language].JOINING_DATE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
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
                    label={locales[language].LICENCE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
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
                    label={locales[language].MANAGER}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    size="small"
                    width="100%"
                    error={!!errors.manager}
                    helperText={errors.manager ? errors.manager.message : null}
                  />
                )}
              />
            </Grid>
          </Grid>

          <Box sx={{ textAlign: "end" }}>
            <Button
              sx={{
                color: (theme) => theme.palette.button.main,
                bgackgroundColor: (theme) => theme.palette.button.contrastText,
                border: 1,
                padding: "8px 28px",
                borderColor: (theme) => theme.palette.button.main,
                textTransform: "capitalize",
                mr: 1
              }}
              onClick={props.handleEdit}
              mr={1}
              type="submit"
            >
              Cancel
            </Button>
            <Button sx={CommonStyleConstants().saveChangesButton} type="submit">
              Save
            </Button>
          </Box>
        </form>
      </Grid>
    </Container>
  );
};

export default details;

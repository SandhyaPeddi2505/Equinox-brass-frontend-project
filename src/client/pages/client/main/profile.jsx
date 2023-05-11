import React, { useEffect, useState } from "react";
import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import { Grid, Box, Button, TextField, Typography, IconButton } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { useDispatch, useSelector } from "react-redux";
import MenuItem from "@mui/material/MenuItem";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import moment from "moment";
import { locales } from "@translations";
import ClientStyles from "../main/ClientStyleConstants";
export default function profile() {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const detailsData = useSelector((state) => state.clientDetails.data);
  const [enableEdit, setEnableEdit] = useState(false);
  useEffect(() => {
    if (Object.keys(detailsData).length === 0) {
      dispatch(getClientDetails());
    }
  }, []);
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    // defaultValues: formValues,
    // values: formValues
  });
  const onSubmit = (data) => {
  console.log(data);
  }
  const onError = (data) => {};
  const setEditOpen = () => {
    setEnableEdit(!enableEdit);
  };
  console.log(detailsData, "Details");
  const personalDetails = detailsData.personalDetails;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <Typography variant="h6">Personal Details</Typography>
        <IconButton color="secondary" onClick={setEditOpen} aria-label="edit">
          <EditOutlinedIcon />
        </IconButton>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        {!enableEdit ? (
          <>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Default Location
                </Typography>
                <Typography variant="subtitle2">{personalDetails?.defaultLocation}</Typography>
              </Box>
            </Grid>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Phone
                </Typography>
                <Typography variant="subtitle2">{personalDetails?.phone}</Typography>
              </Box>
            </Grid>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Alternate Phone No.
                </Typography>
                <Typography variant="subtitle2">{personalDetails?.alternatePhone}</Typography>
              </Box>
            </Grid>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Email
                </Typography>
                <Typography variant="subtitle2">{personalDetails?.email}</Typography>
              </Box>
            </Grid>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Alternate Email
                </Typography>
                <Typography variant="subtitle2">{personalDetails?.alternateEmail}</Typography>
              </Box>
            </Grid>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Birthdate
                </Typography>
                <Typography variant="subtitle2">
                  {personalDetails?.birthdate && moment().format("MM/DD/YYYY")}
                </Typography>
              </Box>
            </Grid>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Gender
                </Typography>
                <Typography variant="subtitle2">{personalDetails?.gender}</Typography>
              </Box>
            </Grid>
            <Grid item lg={3}>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  Personal Address
                </Typography>
                <Typography variant="subtitle2">{personalDetails?.personalAddress}</Typography>
              </Box>
            </Grid>
          </>
        ) : (
          <Grid sx={{ pl: 2, pt: 5 }} container spacing={4} mb={4}>
            <form onSubmit={handleSubmit(onSubmit, onError)}>
              <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
                <Grid item lg={12}>
                  <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                    <AssignmentIndOutlined />
                    <Typography>{locales[language].PERSONAL_INFORMATION}</Typography>
                  </Box>
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="name"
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
                        error={!!errors.name}
                        helperText={errors.name ? errors.name.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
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
                        margin="normal"
                        error={!!errors.lastName}
                        helperText={errors.lastName ? errors.lastName.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="defaultLocation"
                    control={control}
                    rules={{
                      required: errorMessage.Required
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={locales[language].DEFAULT_LOCATION}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.defaultLocation}
                        helperText={errors.defaultLocation ? errors.defaultLocation.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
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
                        error={!!errors.phone}
                        helperText={errors.phone ? errors.phone.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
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
                        error={!!errors.alternatePhone}
                        helperText={errors.alternatePhone ? errors.alternatePhone.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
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
                <Grid item lg={3}>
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
                        label={locales[language].ALTERNATE_EMAIL}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.alternateEmail}
                        helperText={errors.alternateEmail ? errors.alternateEmail.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="dob"
                    control={control}
                    rules={{
                      required: errorMessage.Required,
                      pattern: { value: REGEX.Email, message: errorMessage.validEmail }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={locales[language].DOB}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.dob}
                        helperText={errors.dob ? errors.dob.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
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
                        // value={String(field?.value.toLowerCase())}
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
                <Grid item lg={9}>
                  <Controller
                    name="personalAddress"
                    control={control}
                    rules={{
                      required: errorMessage.Required
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={locales[language].PERSONAL_ADDRESS}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.personalAddress}
                        helperText={errors.personalAddress ? errors.personalAddress.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="country"
                    control={control}
                    rules={{
                      required: errorMessage.Required
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={locales[language].COUNTRY}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.country}
                        helperText={errors.country ? errors.country.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="state"
                    control={control}
                    rules={{
                      required: errorMessage.Required
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={locales[language].STATE}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.state}
                        helperText={errors.state ? errors.state.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="city"
                    control={control}
                    rules={{
                      required: errorMessage.Required
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={locales[language].CITY}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.city}
                        helperText={errors.city ? errors.city.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="zipCode"
                    control={control}
                    rules={{
                      required: errorMessage.Required
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={locales[language].ZIP_CODE}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.zipCode}
                        helperText={errors.zipCode ? errors.zipCode.message : null}
                      />
                    )}
                  />
                </Grid>
              </Grid>
              <Button
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText
                }}
                type="submit"
              >
                Save
              </Button>
            </form>
          </Grid>
        )}
      </Grid>
      <hr></hr>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "32px" }}>
        <Typography variant="h6">Membership Data</Typography>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Membership Agreement
            </Typography>
            <Typography variant="subtitle2">Agreement 1</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Start Date
            </Typography>
            <Typography variant="subtitle2">08/20/2022</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              End Date
            </Typography>
            <Typography variant="subtitle2">08/19/2023</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Access
            </Typography>
            <Typography variant="subtitle2">Spa, PT, GF</Typography>
          </Box>
        </Grid>
      </Grid>
      <hr></hr>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "32px" }}>
        <Typography variant="h6">Card on File</Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <TextField id="outlined-password-input" label="Visa" type="password" autoComplete="current-password" />
        </Grid>
        <Grid item lg={4}>
          <TextField id="outlined-password-input" label="Visa" type="password" autoComplete="current-password" />
        </Grid>
        <Grid item lg={4}>
          <TextField id="outlined-password-input" label="Visa" type="password" autoComplete="current-password" />
        </Grid>
      </Grid>
    </>
  );
}

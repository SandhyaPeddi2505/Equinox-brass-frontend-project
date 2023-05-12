import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography
} from "@mui/material";

import { Close } from "@mui/icons-material";
import PropTypes from "prop-types";
import ServiceStyles from "../main/ClientStyleConstants";
import { showSnackBar } from "@redux/slices/global";
import { useDispatch, useSelector } from "react-redux";
import { errorMessage, successMessage, REGEX, genders } from "@config/app-config";
import { useForm, Controller } from "react-hook-form";
import { locales } from "@translations";
import { ADD_CLIENT_TYPE_VALIDATION } from "@config/app-config";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { masterList, masterLocationList } from "@redux/slices/master.slice";
import {addNewClient} from "@redux/slices/addNewClient";
function SimpleDialog(props) {

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const { clientDialogopen, dialogHandleClose } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [listStates, setListStates] = useState("");
  const [listCities, setListCities] = useState("");
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [CitiesId, setCitiesId] = useState("");

  const handleClose = () => {
    dialogHandleClose();
  };

  const handleCountryChange = (event) => {
    setCountryId(event.target.value);
    const selectedCountry = items.countries[event.target.value];
    if (selectedCountry) {
      const listStates = selectedCountry.states;
      setListStates(listStates);
    }
  };

  const handleStateChange = (event) => {
    setStateId(event.target.value)
    const selectedState = listStates[event.target.value];

    if (selectedState) {
      const listCities = selectedState.cities;
      setListCities(listCities);
    }
  };

  const handleCityChange = (event) => {

    setCitiesId(event.target.value);
  };

  useEffect(() => {
    if (localStorage.getItem("app_meta") === null) {
      dispatch(masterList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta", JSON.stringify(response));
        })
        .catch((err) => {
        });
    }
    if (localStorage.getItem("app_meta_location") === null) {
      dispatch(masterLocationList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta_location", JSON.stringify(response));
        })
        .catch((err) => {
        });
    }
  }, []);

  const items = JSON.parse(localStorage.getItem("app_meta"));
  const locationItems = JSON.parse(localStorage.getItem("app_meta_location"));
  console.log('locationItems', locationItems);

  const onSubmit = (data) => {
    const AddNewClientObj = {
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      alternateEmail: "xyzz@xyzz.com",
      gender: data.Gender,
      location: data.location,
      phoneNo: data.phoneNo,
      alternatePhone: data.alternatePhone,
      defaultLocation: data.default_location,
      dateOfBirth: data.birthDate,
      address: data.Address,
      CitiesId: CitiesId,
      countryId: countryId,
      stateId: stateId,
      zip: data.zip
    }
    console.log('AddNewClientObj',AddNewClientObj);

    dispatch(addNewClient(AddNewClientObj))
    .unwrap()
    .then((resp) => {
      dispatch(
        closeSnackBar({
          open: true,
          message: "Record Added Successfully!",
          type: "success"
        })
      );
      handleClose();
    })
    .catch((err) => {
    });
  reset();
  };

  return (
    <Dialog
      fullWidth
      onClose={handleClose}
      open={clientDialogopen}
      maxWidth="lg"
      sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Paper variant="outlined" sx={ServiceStyles().dialogPaper}>
          <Box sx={ServiceStyles().dialogTitle}>
            <DialogTitle id="customized-dialog-title">Add New Client</DialogTitle>
            <Close sx={{ color: (theme) => theme.palette.secondary.main, mt: 3, mr: 4 }} onClick={handleClose}></Close>
          </Box>
          <Box sx={{ ml: 5, mr: 5 }}>
            <hr />
          </Box>

          <Box sx={ServiceStyles().dialogBox}>
            <Grid container spacing={4}>
              <Grid item lg={6}>
                <Controller
                  name="first_name"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.firstName,
                    pattern: { value: REGEX.ALPHABATES, message: ADD_CLIENT_TYPE_VALIDATION.firstNamePattern },
                    minLength: { value: 3, message: ADD_CLIENT_TYPE_VALIDATION.minFirstNamePattern },
                    maxLength: { value: 20, message: ADD_CLIENT_TYPE_VALIDATION.maxFirstNamePattern }
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="First Name"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.first_name}
                      helperText={errors.first_name ? errors.first_name.message : null}
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={6}>
                <Controller
                  name="last_name"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.lastName,
                    pattern: { value: REGEX.ALPHABATES, message: ADD_CLIENT_TYPE_VALIDATION.lastNamePattern },
                    minLength: { value: 3, message: ADD_CLIENT_TYPE_VALIDATION.minLastNamePattern },
                    maxLength: { value: 20, message: ADD_CLIENT_TYPE_VALIDATION.maxLastNamePattern }
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Last Name"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.last_name}
                      helperText={errors.last_name ? errors.last_name.message : null}
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={6}>
                {/* <Controller
                  name="default_location"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.defaultLocation,
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Default Location"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.default_location}
                      helperText={errors.default_location ? errors.default_location.message : null}
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                /> */}

                <Controller
                  name="default_location"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.defaultLocation
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="outlined-select-currency"
                      sx={{ minWidth: "100%", mt: 2 }}
                      select
                      // error={!!errors.default_location}
                      label={'default_location'}
                      // helperText={errors.default_location ? errors.default_location.message : null}
                    >
                      {locationItems &&
                        locationItems.locations.map((option) => (
                          <MenuItem key={option.key} value={option.name} sx={{ minWidth: "100%" }}>
                            {option.name}
                          </MenuItem>
                        ))}
                    </TextField>
                  )}
                />
              </Grid>
              <Grid item lg={3}>
                <Controller
                  name="Gender"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.Gender
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="outlined-select-currency"
                      sx={{ minWidth: "100%", mt: 2 }}
                      select
                      error={!!errors.Gender}
                      label={locales[language].GENDER}
                      helperText={errors.Gender ? errors.Gender.message : null}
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
              <Grid item lg={3}>
                <Controller
                  name={"birthDate"}
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                      <DatePicker
                        label="birth Date"
                        sx={ServiceStyles().datepickerStyle}
                        onChange={(event) => {
                          onChange(event);
                        }}
                        renderInput={(params) => <TextField  {...params} sx={ServiceStyles().dialogTextField} />}
                      />
                      {errors.birthDate && ADD_CLIENT_TYPE_VALIDATION.birthDate}
                    </LocalizationProvider>
                  )}
                />
              </Grid>
              <Grid item lg={12}>
                <Controller
                  name="Address"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.address,
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Address"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.Address}
                      helperText={errors.Address ? errors.Address.message : null}
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={3}>
                <Controller
                  name="country"
                  control={control}
                  // rules={{
                  //   required: ADD_CLIENT_TYPE_VALIDATION.country
                  // }}
                  sx={ServiceStyles().dialogTextField}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="outlined-select-currency"
                      sx={{ minWidth: "100%", mt: 2 }}
                      select
                      onChange={(value) => {
                        console.log('value', value.target.value);
                        handleCountryChange(value);
                      }}
                      // error={!!errors.country}
                      label={'Country'}
                    // helperText={errors.country ? errors.country.message : null}
                    >
                      {Object.values(items.countries).map((country) => (
                        <MenuItem key={country.countryId} value={country.countryId}>
                          {country.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}

                />
              </Grid>
              <Grid item lg={3}>
                <Controller
                  name="state"
                  control={control}
                  // rules={{
                  //   required: ADD_CLIENT_TYPE_VALIDATION.state
                  // }}
                  sx={ServiceStyles().dialogTextField}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="outlined-select-currency"
                      sx={{ minWidth: "100%", mt: 2 }}
                      select
                      // error={!!errors.state}
                      label={'State'}

                      onChange={(value) => {
                        handleStateChange(value);
                      }}
                    // helperText={errors.state ? errors.state.message : null}
                    >
                      {Object.values(listStates).map((state) => (
                        <MenuItem key={state.stateId} value={state.stateId}>
                          {state.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Grid>
              <Grid item lg={3}>
                <Controller
                  name="city"
                  control={control}
                  // rules={{
                  //   required: ADD_CLIENT_TYPE_VALIDATION.city
                  // }}
                  sx={ServiceStyles().dialogTextField}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="outlined-select-currency"
                      sx={{ minWidth: "100%", mt: 2 }}
                      select
                      // error={!!errors.city}
                      label={'City'}
                      // helperText={errors.city ? errors.city.message : null}
                      onChange={(value) => {
                        handleCityChange(value);
                      }}
                    >
                      {Object.values(listCities).map((city) => (
                        <MenuItem key={city.cityId} value={city.cityId}>
                          {city.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Grid>
              <Grid item lg={3}>
                <Controller
                  name="Zip"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.zip,
                    maxLength: { value: 15, message: ADD_CLIENT_TYPE_VALIDATION.maxZipPattern }
                  }}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Zip"
                      variant="outlined"
                      fullWidth
                      margin="normal"
                      error={!!errors.Zip}
                      helperText={errors.Zip ? errors.Zip.message : null}
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={3}>
                <Controller
                  name="phone"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.phoneNumber,
                    pattern: { value: REGEX.ALTERPHONE_NUMBER, message: errorMessage.validPhoneNumber }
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
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={3}>
                <Controller
                  name="alternatePhone"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.alternetPhoneNumber,
                    pattern: { value: REGEX.ALTERPHONE_NUMBER, message: errorMessage.validPhoneNumber }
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
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={6}>
                <Controller
                  name="email"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.email,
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
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={6}>
                <Controller
                  name="alternateEmail"
                  control={control}
                  rules={{
                    required: ADD_CLIENT_TYPE_VALIDATION.alternateEmail,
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
                      sx={ServiceStyles().dialogTextField}
                    />
                  )}
                />
              </Grid>
              <Grid item lg={3}></Grid>
              <Grid item lg={3}>
                <Button type="submit" variant="contained">Add New Client</Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </form>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired
};

export default function AddNewClient(props) {
  const { clientDialogopen, dialogHandleClose } = props;
  return (
    <div>
      <SimpleDialog clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose} />
    </div>
  );
}

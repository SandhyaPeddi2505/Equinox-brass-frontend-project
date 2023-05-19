import { ADD_CLIENT_TYPE_VALIDATION, REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  TextField,
  Typography,
  DialogContent, DialogContentText, DialogActions 
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import React, { useEffect, useState } from "react";
import { closeSnackBar, showSnackBar } from "@redux/slices/global";
import { masterList, masterLocationList } from "@redux/slices/master.slice";
import { useDispatch, useSelector } from "react-redux";

import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import PropTypes from "prop-types";
import { addNewClient } from "@redux/slices/addNewClient";
import { locales } from "@translations";
import { useTheme } from "@mui/material/styles";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";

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
  const [citiesId, setcitiesId] = useState("");
  const [location, setLocation] = useState();
  const [alterEmail, setAlterEmail] = useState("");
  const [email, setEmail] = useState("");
  const [toggltEmail, settoggltEmail] = useState();
  const [toggltPhone, settoggltPhone] = useState();
  const [alterPhone, setAlterPhone] = useState("");
  const [phone, setPhone] = useState("");
  const [addClicked, setaddClicked] = useState();
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const theme = useTheme();
  const handleClose = () => {
    reset();
    setLocation("");
    setcitiesId("");
    setCountryId("");
    setStateId("");
    setaddClicked(false);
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
    setStateId(event.target.value);
    const selectedState = listStates[event.target.value];
    if (selectedState) {
      const listCities = selectedState.cities;
      setListCities(listCities);
    }
  };

  const handleCityChange = (event) => {
    setcitiesId(event.target.value);
  };
  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };
  const handlePhoneChange = (event) => {
    setPhone(event.target.value);
  };
  const handleLocationChange = (event) => {
    setLocation(event.target.value);
  };
  const handleAlterPhoneChange = (event) => {
    if (event.target.value === phone) {
      settoggltPhone(true);
    } else {
      settoggltPhone(false);
    }
    setAlterPhone(event.target.value);
  };
  const handleAlterEmailChange = (event) => {
    if (event.target.value === email) {
      settoggltEmail(true);
    } else {
      settoggltEmail(false);
    }
    setAlterEmail(event.target.value);
  };

  useEffect(() => {
    if (localStorage.getItem("app_meta") === null) {
      dispatch(masterList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta", JSON.stringify(response));
        })
        .catch((err) => { });
    }
    if (localStorage.getItem("app_meta_location") === null) {
      dispatch(masterLocationList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta_location", JSON.stringify(response));
        })
        .catch((err) => { });
    }
  }, []);

  const items = JSON.parse(localStorage.getItem("app_meta"));
  const locationItems = JSON.parse(localStorage.getItem("app_meta_location"));
  const onSubmit = (data) => {
    setaddClicked(true);
    const AddNewClientObj = {
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      alternateEmail: data.alternateEmail,
      gender: data.Gender,
      location,
      phoneNo: data.phone,
      alternatePhone: data.alternatePhone,
      defaultLocation: location,
      dateOfBirth: data.birthDate,
      address: data.Address,
      citiesId,
      countryId,
      stateId,
      zip: data.Zip
    };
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
        setOpenSuccessDialog(true)
        handleClose();
      })
      .catch((err) => { });
    reset();
    handleClose();
  };

  const okayClickHandler=()=>{
    setOpenSuccessDialog(false)
  }

  return (
    <>
      <Dialog fullWidth onClose={handleClose} open={clientDialogopen} maxWidth="lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Paper variant="outlined" sx={ClientStyles().dialogPaper}>
            <Box sx={ClientStyles().dialogTitle}>
              <DialogTitle id="customized-dialog-title">Add New Client</DialogTitle>
              <Close sx={{ color: (theme) => theme.palette.secondary.main, mt: 3, mr: 4 }} onClick={handleClose}></Close>
            </Box>
            <Box sx={{ ml: 5, mr: 5 }}>
              <Divider sx={{ ml: 2, mr: 2 }}></Divider>
            </Box>

            <Box sx={ClientStyles().dialogBox}>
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
                        sx={ClientStyles().dialogTextField}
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
                        sx={ClientStyles().dialogTextField}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={6}>
                  <Controller
                    name="default_location"
                    control={control}
                    render={({ field: { onChange, value }, fieldState: { errors } }) => (
                      <TextField
                        id="outlined-select-currency"
                        sx={{ minWidth: "100%", mt: 2 }}
                        onChange={(value) => {
                          handleLocationChange(value);
                        }}
                        select
                        label={"default_location"}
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
                  <Box sx={ClientStyles().errorMessage}>
                    {!location && addClicked ? ADD_CLIENT_TYPE_VALIDATION.defaultLocation : ""}
                  </Box>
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
                          label="Birth Date"
                          sx={ClientStyles().datepickerStyle}
                          maxDate={new Date()}
                          onChange={(event) => {
                            onChange(event);
                          }}
                          inputProps={{ min: 0, style: { textAlign: "center" } }}
                          renderInput={(params) => <TextField {...params} sx={ClientStyles().dialogTextField} />}
                        />
                        <Box sx={ClientStyles().errorMessage}>
                          {errors.birthDate && ADD_CLIENT_TYPE_VALIDATION.birthDate}
                        </Box>
                      </LocalizationProvider>
                    )}
                  />
                </Grid>
                <Grid item lg={12}>
                  <Controller
                    name="Address"
                    control={control}
                    rules={{
                      required: ADD_CLIENT_TYPE_VALIDATION.address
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
                        sx={ClientStyles().dialogTextField}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="country"
                    control={control}
                    sx={ClientStyles().dialogTextField}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id="outlined-select-currency"
                        sx={{ minWidth: "100%", mt: 2 }}
                        select
                        onChange={(value) => {
                          handleCountryChange(value);
                        }}
                        label={"Country"}
                      >
                        {Object.values(items.countries).map((country) => (
                          <MenuItem key={country.countryId} value={country.countryId}>
                            {country.name}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                  <Box sx={ClientStyles().errorMessage}>
                    {!countryId && addClicked ? ADD_CLIENT_TYPE_VALIDATION.country : ""}
                  </Box>
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="state"
                    control={control}
                    sx={ClientStyles().dialogTextField}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id="outlined-select-currency"
                        sx={{ minWidth: "100%", mt: 2 }}
                        select
                        label={"State"}
                        onChange={(value) => {
                          handleStateChange(value);
                        }}
                      >
                        {Object.values(listStates).map((state) => (
                          <MenuItem key={state.stateId} value={state.stateId}>
                            {state.name}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                  <Box sx={ClientStyles().errorMessage}>
                    {!stateId && addClicked ? ADD_CLIENT_TYPE_VALIDATION.state : ""}
                  </Box>
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="city"
                    control={control}
                    sx={ClientStyles().dialogTextField}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        id="outlined-select-currency"
                        sx={{ minWidth: "100%", mt: 2 }}
                        select
                        label={"City"}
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
                  <Box sx={ClientStyles().errorMessage}>
                    {!citiesId && addClicked ? ADD_CLIENT_TYPE_VALIDATION.city : ""}
                  </Box>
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
                        sx={ClientStyles().dialogTextField}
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
                      pattern: { value: REGEX.ALTERPHONE_NUMBER, message: ADD_CLIENT_TYPE_VALIDATION.validPhoneNumber }
                    }}
                    defaultValue=""
                    render={({ field: { onChange, value }, fieldState: { error } }) => (
                      <TextField
                        label={locales[language].PHONE_NUMBER}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        onChange={(e) => {
                          onChange(e);
                          handlePhoneChange(e);
                        }}
                        error={!!errors.phone}
                        helperText={errors.phone ? errors.phone.message : null}
                        sx={ClientStyles().dialogTextField}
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
                      pattern: { value: REGEX.ALTERPHONE_NUMBER, message: ADD_CLIENT_TYPE_VALIDATION.validPhoneNumber }
                    }}
                    defaultValue=""
                    render={({ field: { onChange, value }, fieldState: { error } }) => (
                      <TextField
                        label={locales[language].ALTERNATE_PHONE}
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        onChange={(e) => {
                          onChange(e);
                          handleAlterPhoneChange(e);
                        }}
                        error={!!errors.alternatePhone}
                        helperText={
                          errors.alternatePhone ? (
                            errors.alternatePhone.message
                          ) : toggltPhone ? (
                            <Box sx={ClientStyles().errorMessage}>{ADD_CLIENT_TYPE_VALIDATION.alternateSamePhone}</Box>
                          ) : null
                        }
                        sx={ClientStyles().dialogTextField}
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
                      pattern: { value: REGEX.EMAILVALID, message: ADD_CLIENT_TYPE_VALIDATION.emailPattern }
                    }}
                    defaultValue=""
                    render={({ field: { onChange, value }, fieldState: { error } }) => (
                      <TextField
                        variant="outlined"
                        margin="normal"
                        fullWidth
                        label="Email Address"
                        autoComplete="email"
                        autoFocus
                        onChange={(e) => {
                          onChange(e);
                          handleEmailChange(e);
                        }}
                        value={value}
                        error={!!errors.email}
                        helperText={errors.email ? errors.email.message : null}
                        sx={ClientStyles().dialogTextField}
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
                      pattern: { value: REGEX.EMAILVALID, message: ADD_CLIENT_TYPE_VALIDATION.emailPattern }
                    }}
                    defaultValue=""
                    render={({ field: { onChange, value }, fieldState: { error } }) => (
                      <TextField
                        variant="outlined"
                        margin="normal"
                        fullWidth
                        label="Alternet Email Address"
                        autoComplete="email"
                        autoFocus
                        onChange={(e) => {
                          onChange(e);
                          handleAlterEmailChange(e);
                        }}
                        value={value}
                        error={!!errors.alternateEmail}
                        helperText={
                          errors.alternateEmail ? (
                            errors.alternateEmail.message
                          ) : toggltEmail ? (
                            <Box sx={ClientStyles().errorMessage}>{ADD_CLIENT_TYPE_VALIDATION.alternateSameEmail}</Box>
                          ) : null
                        }
                        sx={ClientStyles().dialogTextField}
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={3}></Grid>
                <Grid item lg={3}>
                  <Button
                    type="submit"
                    variant="contained"
                    onClick={() => setaddClicked(true)}
                    sx={{
                      bgcolor: (theme) => theme.palette.button.main,
                      color: (theme) => theme.palette.button.contrastText,
                      "&:hover": {
                        bgcolor: (theme) => theme.palette.button.main
                      }
                    }}
                  >
                    Add New Client
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </form>
      </Dialog>

      <Dialog open={openSuccessDialog} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
            <img src={successDialogIcon} height="150" />
            <Typography variant="h6" sx={{ marginBottom: "16px" }}>
              {'New Client Added Successfully!'}
            </Typography>

            <Button
              autoFocus
              onClick={() => setOpenSuccessDialog(false)}
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
            >
              Okay
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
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

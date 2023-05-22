import {
  Button,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  FormControl,
  Grid,
  InputLabel,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Typography,
  Divider,
  CircularProgress
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import CloseIcon from "@mui/icons-material/Close";
import { REGEX, errorMessage } from "@config/app-config";

import React, { useEffect, useState } from "react";
import { createLocation, locationsList } from "@redux/slices/locations.slice";
import { useDispatch, useSelector } from "react-redux";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import DialogTitle from "@mui/material/DialogTitle";
import JEditor from "@components/RichEditor/JEditor";
import TextFieldInput from "@components/textField";
import _ from "lodash";
import { locales } from "@translations";
import { masterList } from "@redux/slices/master.slice";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../locationsStyles";

// TO ADD NEW LOCATION
const AddLocation = ({ isOpen, onClose }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  useEffect(() => {
    if (localStorage.getItem("app_meta") === null) {
      dispatch(masterList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta", JSON.stringify(response));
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
    }
  }, []);

  const items = JSON.parse(localStorage.getItem("app_meta"));

  const [isLoading, setLoading] = useState(false);
  const [isRte, setRte] = useState(false);
  const [countryId, setCountryId] = useState("");
  const [listStates, setListStates] = useState("");
  const [listCities, setListCities] = useState("");
  const [stateId, setStateId] = useState("");
  const [city, setCity] = useState([]);
  const [muiInput, setMUIInput] = useState("");
  const [submitInProgress, setSubmitInProgress] = useState(false);

  // TO SELECT COUNTRY, STATE AND CITY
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
    setCity(event.target.value);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // ADD NEW LOCATION FORM
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: "",
      phoneNumber: "",
      addressLine1: "",
      addressLine2: "",
      countryId: "",
      stateId: "",
      cityId: "",
      locationCode: "",
      zip: "",
      notes: ""
    }
  });

  // TO SUBMIT NEW LOCATION
  const onSubmit = (data) => {
    console.log("🖖 ~ file: addLocations.jsx:213 ~ onSubmit ~ data:", data, muiInput);
    setSubmitInProgress(true);
    setLoading(true);

    data.notes = muiInput;
    data.createdBy = "user";
    data.basePrice = 1;
    data.isActive = true;

    dispatch(createLocation(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_CREATED,
            type: "success"
          })
        );
        dispatch(locationsList());
        reset();
        setLoading(false);
        setSubmitInProgress(false);
        onClose();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(locationsList());
        reset();
        setLoading(false);
        setSubmitInProgress(false);
        onClose();
      });
  };

  // Rich Editor value
  const onEditorChange = (val) => {
    setMUIInput(val);
  };

  return (
    <div>
      <Dialog
        fullWidth
        maxWidth="lg"
        open={isOpen}
        onClose={handleClose}
        loading={isLoading}
        aria-labelledby="responsive-dialog-title"
      >
        <Paper variant="outlined" sx={styleData.backgroundColor}>
          <Box sx={styleData.boxDialog}>
            <DialogTitle id="responsive-dialog-title" mt={1} sx={styleData.backgroundColor}>
              <Typography sx={styleData.dialogTitle}> {locales[language].ADD_LOCATION} </Typography>
              <IconButton sx={styleData.buttonClose} onClick={() => onClose()}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <Divider sx={styleData.dividerStyle}></Divider>
            <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: "8px" }}>
              <DialogContent
                sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, marginBottom: "8px" }}
              >
                <Grid container spacing={4} sx={{ marginBottom: "40px" }}>
                  <Grid item lg={6}>
                    <TextFieldInput
                      isRequired
                      id="name"
                      label={locales[language].LOCATION}
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput
                      isRequired
                      id="locationCode"
                      label={locales[language].LOCATION_CODE}
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput
                      isRequired
                      id="addressLine1"
                      label={locales[language].ADDRESS_LINE1}
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput
                      isRequired
                      id="addressLine2"
                      label={locales[language].ADDRESS_LINE2}
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={3}>
                    <Controller
                      name="countryId"
                      control={control}
                      rules={{ required: "Country Required" }}
                      render={({ field: { onChange, value } }) => (
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-label">{locales[language].COUNTRY}</InputLabel>
                          <Select
                            value={value}
                            onChange={(value) => {
                              onChange(value);
                              handleCountryChange(value);
                            }}
                            label="Country"
                            labelId="countryLocation"
                          >
                            {Object.values(items.countries).map((country) => (
                              <MenuItem key={country.id} value={country.id}>
                                {country.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      )}
                      defaultValue=""
                    />
                  </Grid>
                  <Grid item lg={3}>
                    <Controller
                      name="stateId"
                      control={control}
                      rules={{ required: "State Required" }}
                      render={({ field: { onChange, value } }) => (
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-label">{locales[language].STATE}</InputLabel>
                          <Select
                            value={value}
                            onChange={(value) => {
                              onChange(value);
                              handleStateChange(value);
                            }}
                            label="State Location"
                            labelId="stateLocation"
                          >
                            {Object.values(listStates).map((state) => (
                              <MenuItem key={state.id} value={state.id}>
                                {state.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      )}
                      defaultValue=""
                    />
                  </Grid>
                  <Grid item lg={3}>
                    <Controller
                      name="cityId"
                      control={control}
                      rules={{ required: "City Required" }}
                      render={({ field: { onChange, value } }) => (
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-label">{locales[language].CITY}</InputLabel>
                          <Select
                            value={value}
                            onChange={(value) => {
                              onChange(value);
                              handleCityChange(value);
                            }}
                            label="City Location"
                            labelId="cityLocation"
                          >
                            {Object.values(listCities).map((city) => (
                              <MenuItem key={city.id} value={city.id}>
                                {city.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      )}
                      defaultValue=""
                    />
                  </Grid>
                  <Grid item lg={3}>
                    <TextFieldInput
                      isRequired
                      id="phoneNumber"
                      label={locales[language].PHONE_NUMBER}
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                      control={control}
                      pattern={{ value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }}
                      error={!!errors.phone}
                      helperText={errors.phone ? errors.phone.message : null}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput
                      isRequired
                      id="zip"
                      label={locales[language].ZIP}
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                      control={control}
                      pattern={{ value: REGEX.ZIP_CODE, message: errorMessage.validZipCode }}
                      error={!!errors.zip}
                      helperText={errors.zip ? errors.zip.message : null}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <Button
                      autoFocus
                      fullWidth
                      sx={{
                        borderColor: (theme) => theme.palette.button.main,
                        color: (theme) => theme.palette.button.main,
                        border: 1,
                        height: "54px",
                        textTransform: "capitalize"
                      }}
                      onClick={() => setRte(true)}
                    >
                      + {locales[language].ADD_NOTES}
                    </Button>
                  </Grid>
                  {isRte && (
                    <Grid item lg={12} mt={2}>
                      <JEditor id="notes" control={control} value={""} onChange={onEditorChange} />
                    </Grid>
                  )}
                </Grid>
              </DialogContent>
              <DialogActions sx={{ display: "flex", justifyContent: "right", marginRight: "20px" }}>
                <Button autoFocus onClick={handleClose} sx={CommonStyleConstants().backButtons}>
                  {locales[language].CANCEL}
                </Button>

                <Button
                  autoFocus
                  sx={CommonStyleConstants().saveChangesButton}
                  onClick={!submitInProgress ? handleSubmit(onSubmit) : ""}
                >
                  {submitInProgress ? <CircularProgress color="inherit" size={21} /> : locales[language].ADD_LOCATION}
                </Button>
              </DialogActions>
            </form>
          </Box>
        </Paper>
      </Dialog>
    </div>
  );
};

export default AddLocation;

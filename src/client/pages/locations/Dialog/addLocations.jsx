import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
  Switch,
  FormGroup,
  FormControlLabel
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { createLocation, locationsList } from "@redux/slices/locations.slice";
import { useDispatch, useSelector } from "react-redux";

import CloseIcon from "@mui/icons-material/Close";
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
const AddLocation = ({ isOpen, onClose, setIsLoading }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;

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
              message: err?.message,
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
  const [isShowInMemberApp, setIsShowInMemberApp] = useState(false);

  // TO SELECT COUNTRY, STATE AND CITY
  const handleCountryChange = (event) => {
    setCountryId(event.target.value);
    const selectedCountry = items?.countries && items?.countries[event.target.value];
    if (selectedCountry) {
      const listStates = selectedCountry.states;
      setListStates(listStates);
    }
  };
  const handleStateChange = (event) => {
    const selectedState = listStates[event.target.value];
    setStateId(event.target.value);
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
    setIsShowInMemberApp(false);
  };

  const handleChangeValue = (e) => {
    setIsShowInMemberApp(e.target.checked);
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
      city: "",
      locationCode: "",
      zip: "",
      notes: "",
      showInMemberApp: false
    }
  });

  // TO SUBMIT NEW LOCATION
  const onSubmit = (data) => {
    setIsLoading(true);
    setSubmitInProgress(true);
    setLoading(true);

    data.notes = muiInput;
    data.createdBy = createdBy;
    data.basePrice = 1;
    data.isActive = true;
    data.showInMemberApp = isShowInMemberApp;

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
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
        dispatch(locationsList());
        reset();
        setLoading(false);
        setSubmitInProgress(false);
        onClose();
        setIsLoading(false);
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
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={styleData.dialogTitle}> {locales[language].ADD_LOCATION} </Typography>
                <Box display="flex" justifyContent="flex-end">
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Switch
                          sx={{
                            width: 50,
                            marginRight: "12px",
                            ".Mui-checked": {
                              ".MuiSwitch-thumb": {
                                color: "#8C71DF"
                              },
                              ".MuiSwitch-track": {
                                backgroundColor: "rgba(132, 133, 143, 0.8)"
                              }
                            }
                          }}
                          onChange={handleChangeValue}
                          // defaultChecked={serviceDetails?.showInMemberApp}
                        />
                      }
                      label={locales[language].SHOW_IN_MEMBER_APP}
                      sx={{
                        ".MuiFormControlLabel-label": {
                          color: "#2C2E48",
                          fontSize: 12,
                          fontWeight: "400"
                        }
                      }}
                    />
                  </FormGroup>
                  <IconButton sx={styleData.buttonClose} onClick={() => onClose()}>
                    <CloseIcon />
                  </IconButton>
                </Box>
              </Box>
            </DialogTitle>
            <Divider sx={styleData.dividerStyle}></Divider>
            <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: "8px" }}>
              <DialogContent
                sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, marginBottom: "8px" }}
              >
                <Grid container spacing={4} sx={{ marginBottom: "40px" }}>
                  <Grid item lg={6} md={6}>
                    <Controller
                      name="name"
                      control={control}
                      rules={{
                        required: locales[language].LOCATIONREQ,
                        minLength: { value: 2, message: locales[language].MINLOCATIONPATTERN },
                        maxLength: { value: 50, message: locales[language].MAXLOCATIONPATTERN }
                      }}
                      defaultValue=""
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label={locales[language].LOCATION}
                          variant="outlined"
                          fullWidth
                          error={!!errors.name}
                          helperText={errors.name ? errors.name.message : null}
                        />
                      )}
                    />
                  </Grid>

                  <Grid item lg={6} md={6}>
                    <Controller
                      name="locationCode"
                      control={control}
                      rules={{
                        required: locales[language].LOCATIONCODE
                      }}
                      defaultValue=""
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label={locales[language].LOCATION_CODE}
                          variant="outlined"
                          fullWidth
                          error={!!errors.locationCode}
                          helperText={errors.locationCode ? errors.locationCode.message : null}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <Controller
                      name="addressLine1"
                      control={control}
                      rules={{
                        required: locales[language].ADDRESS1,
                        minLength: { value: 3, message: locales[language].MINADDRESS1PATTERN },
                        maxLength: { value: 50, message: locales[language].MAXADDRESS1PATTERN }
                      }}
                      defaultValue=""
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label={locales[language].ADDRESS_LINE1}
                          variant="outlined"
                          fullWidth
                          error={!!errors.addressLine1}
                          helperText={errors.addressLine1 ? errors.addressLine1.message : null}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <Controller
                      name="addressLine2"
                      control={control}
                      rules={{
                        minLength: { value: 3, message: locales[language].MINADDRESS2PATTERN },
                        maxLength: { value: 50, message: locales[language].MAXADDRESS2PATTERN }
                      }}
                      defaultValue=""
                      render={({ field }) => (
                        <TextField {...field} label={locales[language].ADDRESS_LINE2} variant="outlined" fullWidth />
                      )}
                    />
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Controller
                      name="countryId"
                      control={control}
                      rules={{ required: locales[language].COUNTRYREQUIRED }}
                      render={({ field: { onChange, value }, fieldState: { error } }) => (
                        <FormControl fullWidth error={Boolean(error)}>
                          <InputLabel id="demo-simple-select-label">{locales[language].COUNTRY}</InputLabel>
                          <Select
                            value={value}
                            onChange={(value) => {
                              onChange(value);
                              handleCountryChange(value);
                            }}
                            label="Country"
                            labelId="countryLocation"
                            MenuProps={styleData.selectListItem}
                          >
                            {items?.countries &&
                              Object.values(items?.countries).map((country) => (
                                <MenuItem
                                  key={country.id}
                                  value={country.id}
                                  sx={CommonStyleConstants().selectListItem}
                                >
                                  {country.name}
                                </MenuItem>
                              ))}
                          </Select>
                          {error && <FormHelperText>{error.message}</FormHelperText>}
                        </FormControl>
                      )}
                      defaultValue=""
                    />
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Controller
                      name="stateId"
                      control={control}
                      rules={{ required: locales[language].STATEREQUIRED }}
                      render={({ field: { onChange, value }, fieldState: { error } }) => (
                        <FormControl fullWidth error={Boolean(error)}>
                          <InputLabel id="demo-simple-select-label">{locales[language].STATE}</InputLabel>
                          <Select
                            value={value}
                            onChange={(value) => {
                              onChange(value);
                              handleStateChange(value);
                            }}
                            label="State Location"
                            labelId="stateLocation"
                            MenuProps={CommonStyleConstants().selectDropDownBG}
                          >
                            {Object.values(listStates).map((state) => (
                              <MenuItem key={state.id} value={state.id} sx={CommonStyleConstants().selectListItem}>
                                {state.name}
                              </MenuItem>
                            ))}
                          </Select>
                          {error && <FormHelperText>{error.message}</FormHelperText>}
                        </FormControl>
                      )}
                      defaultValue=""
                    />
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Controller
                      name="city"
                      control={control}
                      rules={{
                        required: locales[language].CITYREQUIRED,
                        minLength: { value: 2, message: locales[language].MINCITYPATTERN },
                        maxLength: { value: 50, message: locales[language].MAXCITYPATTERN }
                      }}
                      defaultValue=""
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label={locales[language].CITY}
                          variant="outlined"
                          fullWidth
                          error={!!errors.city}
                          helperText={errors.city ? errors.city.message : null}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <TextFieldInput
                      isRequired
                      id="phoneNumber"
                      label={locales[language].PHONE_NUMBER}
                      variant="outlined"
                      fullWidth
                      control={control}
                      pattern={{ value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }}
                      error={!!errors.phone}
                      helperText={errors.phone ? errors.phone.message : null}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <TextFieldInput
                      isRequired
                      id="zip"
                      label={locales[language].ZIP}
                      variant="outlined"
                      fullWidth
                      control={control}
                      pattern={{ value: REGEX.ZIP_CODE, message: errorMessage.validZipCode }}
                      error={!!errors.zip}
                      helperText={errors.zip ? errors.zip.message : null}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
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
                    <Grid item lg={12} md={12} mt={2}>
                      <JEditor id="notes" control={control} value={""} onChange={onEditorChange} />
                    </Grid>
                  )}
                </Grid>
              </DialogContent>
              <DialogActions sx={styleData.actionButtonGroup}>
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

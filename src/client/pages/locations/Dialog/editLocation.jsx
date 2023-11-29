import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Typography,
  Switch,
  FormGroup,
  FormControlLabel
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage } from "@config/app-config";
import React, { useEffect, useState, useRef } from "react";
import { locationsList, updateLocation } from "@redux/slices/locations.slice";
import { useDispatch, useSelector } from "react-redux";

import CloseIcon from "@mui/icons-material/Close";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import DialogTitle from "@mui/material/DialogTitle";
import JEditor from "@components/RichEditor/JEditor";
import TextFieldInput from "@components/textField";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../locationsStyles";

const EditLocation = ({ isOpen, onClose, data, isDataLoading, setIsLoading }) => {
  // LOCALIZATION
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const dispatch = useDispatch();

  const [isLoading, setLoading] = useState(false);
  const [submitInProgress, setSubmitInProgress] = useState(false);
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [listStates, setListStates] = useState("");
  const [listCities, setListCities] = useState([]);
  const [city, setCity] = useState("");
  const [muiInput, setMUIInput] = useState("");
  const [isShowInMemberApp, setIsShowInMemberApp] = useState(false);
  const [isClientVisibleUpdated, setIsClientVisibleUpdated] = useState(false);

  // TO EDIT COUNTRY,STATE AND CITY
  const items = JSON.parse(localStorage.getItem("app_meta"));
  const isFromToggel = useRef(false);
  useEffect(() => {
    handleCountryChange({ target: { value: data?.countryId } });
  }, [data]);

  useEffect(() => {
    handleStateChange({ target: { value: data.stateId } });
  }, [data, listStates]);

  useEffect(() => {
    handleCityChange({ target: { value: data.city } });
  }, [data]);

  // TO EDIT COUNTRY,STATE AND CITY
  const handleCountryChange = (event) => {
    setCountryId(event.target.value);
    const selectedCountry = items?.countries && items?.countries[event.target.value];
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
    if (isClientVisibleUpdated) {
      onClose(true);
    } else {
      onClose(false);
    }
  };

  const handleChangeValue = (e) => {
    setIsShowInMemberApp(e.target.checked);
    isFromToggel.current = true;
    const payLoadData = {
      isClientVisible: e.target.checked,
      modifiedBy: createdBy,
      id: data.id
    };
    updateClientVisibility(payLoadData);
  };

  const updateClientVisibility = (payLoadData) => {
    dispatch(updateLocation(payLoadData))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_UPDATED,
            type: "success"
          })
        );
        if (isFromToggel.current) {
          setIsClientVisibleUpdated(true);
        } else {
          dispatch(locationsList());
          reset();
          setLoading(false);
          setSubmitInProgress(false);
          onClose(true);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
        if (isFromToggel.current) {
          setIsClientVisibleUpdated(false);
        } else {
          dispatch(locationsList());
          reset();
          setLoading(false);
          setSubmitInProgress(false);
          onClose(false);
          setIsLoading(false);
        }
      });
  };
  // EDIT LOCATION FORM
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      id: data.id,
      name: data.name,
      phoneNumber: data.phoneNumber,
      addressLine1: data.addressLine1,
      address2Line: data.addressLine2,
      countryId: data.countryId,
      stateId: data.stateId,
      city: data.city,
      locationCode: data.code,
      zip: data.zip,
      notes: data.notes,
      isClientVisible: data.isClientVisible
    },
    values: {
      id: data.id,
      name: data.name,
      phoneNumber: data.phoneNumber,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2,
      countryId: data.countryId,
      stateId: data.state,
      city: data.city,
      locationCode: data.locationCode,
      zip: data.zip,
      notes: data.notes
    }
  });

  // TO SUBMIT EDITED DATA
  const onSubmit = (data) => {
    setIsLoading(true);
    setSubmitInProgress(true);
    data.notes = muiInput;
    data.basePrice = 1;
    data.modifiedBy = createdBy;
    data.isActive = true;
    isFromToggel.current = false;
    data.isClientVisible = isShowInMemberApp;

    updateClientVisibility(data);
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
                <Typography sx={styleData.dialogTitle}>{locales[language].EDIT_LOCATION}</Typography>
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
                          defaultChecked={data?.isClientVisible}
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
                  <IconButton sx={styleData.buttonClose} onClick={() => handleClose()}>
                    <CloseIcon />
                  </IconButton>
                </Box>
              </Box>
            </DialogTitle>
            <Divider sx={styleData.dividerStyle}></Divider>
            <form onSubmit={handleSubmit(onSubmit)}>
              <DialogContent
                sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, marginBottom: "8px" }}
              >
                <Grid container spacing={4} sx={{ marginBottom: "40px" }}>
                  <Grid item lg={6} md={6}>
                    <TextFieldInput
                      isRequired
                      id="name"
                      label={locales[language].LOCATION}
                      variant="outlined"
                      fullWidth
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <TextFieldInput
                      isRequired
                      id="locationCode"
                      label={locales[language].LOCATION_CODE}
                      variant="outlined"
                      fullWidth
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <TextFieldInput
                      isRequired
                      id="addressLine1"
                      label={locales[language].ADDRESS_LINE1}
                      variant="outlined"
                      fullWidth
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <TextFieldInput
                      id="addressLine2"
                      label={locales[language].ADDRESS_LINE2}
                      variant="outlined"
                      fullWidth
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Controller
                      name="countryId"
                      control={control}
                      rules={{ required: "Country Required" }}
                      defaultValue={data.countryId}
                      render={({ field: { onChange, value } }) => (
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-label">{locales[language].COUNTRY}</InputLabel>
                          <Select
                            fullWidth
                            value={value}
                            onChange={(value) => {
                              onChange(value);
                              handleCountryChange(value);
                            }}
                            label="Country"
                            labelId="countryLocation"
                            MenuProps={styleData.selectListItem}
                          >
                            {Object.values(items.countries).map((country) => (
                              <MenuItem key={country.id} value={country.id} sx={CommonStyleConstants().selectListItem}>
                                {country.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      )}
                    />
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Controller
                      name="stateId"
                      control={control}
                      rules={{ required: "State Required" }}
                      defaultValue={data.stateId}
                      render={({ field: { onChange, value } }) => (
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-label">{locales[language].STATE}</InputLabel>
                          <Select
                            fullWidth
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
                        </FormControl>
                      )}
                    />
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <TextFieldInput
                      isRequired
                      id="city"
                      label={locales[language].CITY}
                      variant="outlined"
                      fullWidth
                      control={control}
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
                  <Grid item lg={6} md={6}></Grid>
                  <Grid item lg={12} md={12}>
                    <JEditor value={data.notes} onChange={onEditorChange} />
                  </Grid>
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
                  {submitInProgress ? (
                    <CircularProgress color="inherit" size={21} />
                  ) : (
                    locales[language].UPDATE_LOCATION
                  )}
                </Button>
              </DialogActions>
            </form>
          </Box>
        </Paper>
      </Dialog>
    </div>
  );
};

export default EditLocation;

import React, { useEffect, useState } from "react";
import {
  Button,
  Box,
  Dialog,
  IconButton,
  DialogActions,
  DialogContent,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Typography,
  Divider,
  CircularProgress
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import CloseIcon from "@mui/icons-material/Close";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
import { locationsList, updateLocation } from "@redux/slices/locations.slice";
import DialogTitle from "@mui/material/DialogTitle";
import JEditor from "@components/RichEditor/JEditor";
import TextFieldInput from "@components/textField";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { styleData } from "../locationsStyles";
import { locales } from "@translations";

const EditLocation = ({ isOpen, onClose, data }) => {
  console.log("🖖 ~ file: editLocation.jsx:32 ~ EditLocation ~ data:", data);
  // LOCALIZATION
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();

  const [isLoading, setLoading] = useState(false);
  const [submitInProgress, setSubmitInProgress] = useState(false);
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [listStates, setListStates] = useState("");
  const [listCities, setListCities] = useState([]);
  const [city, setCity] = useState("");
  const [muiInput, setMUIInput] = useState("");

  // TO EDIT COUNTRY,STATE AND CITY
  const items = JSON.parse(localStorage.getItem("app_meta"));
  // const items = {
  //   countries: {
  //     1: {
  //       id: 1,
  //       code: "IN",
  //       name: "India",
  //       states: {
  //         1: {
  //           id: 1,
  //           name: "Maharashtra",
  //           cities: {
  //             1: {
  //               id: 1,
  //               name: "Mumbai"
  //             },
  //             2: {
  //               id: 2,
  //               name: "Pune"
  //             },
  //             3: {
  //               id: 3,
  //               name: "Kolhapur"
  //             }
  //           }
  //         },
  //         2: {
  //           id: 2,
  //           name: "Karnataka",
  //           cities: {
  //             4: {
  //               id: 4,
  //               name: "Bangalore"
  //             },
  //             5: {
  //               id: 5,
  //               name: "Belgaum"
  //             }
  //           }
  //         }
  //       }
  //     },
  //     2: {
  //       id: 2,
  //       code: "UAE",
  //       name: "United Arab Emirates",
  //       states: {
  //         3: {
  //           id: 3,
  //           name: "Dubai",
  //           cities: {
  //             6: {
  //               id: 6,
  //               name: "Abu Dhabi"
  //             },
  //             7: {
  //               id: 7,
  //               name: "Al Ain"
  //             },
  //             8: {
  //               id: 8,
  //               name: "Ajman"
  //             }
  //           }
  //         }
  //       }
  //     },
  //     3: {
  //       id: 3,
  //       code: "US",
  //       name: "United States",
  //       states: {
  //         4: {
  //           id: 4,
  //           name: "Florida",
  //           cities: {
  //             9: {
  //               id: 9,
  //               name: "Miami"
  //             },
  //             10: {
  //               id: 10,
  //               name: "Orlando"
  //             },
  //             11: {
  //               id: 11,
  //               name: "Tampa"
  //             }
  //           }
  //         }
  //       }
  //     }
  //   }
  // };

  useEffect(() => {
    handleCountryChange({ target: { value: data.countryId } });
  }, [data]);

  useEffect(() => {
    handleStateChange({ target: { value: data.stateId } });
  }, [data, listStates]);

  useEffect(() => {
    handleCityChange({ target: { value: data.cityId } });
  }, [data]);

  // TO EDIT COUNTRY,STATE AND CITY
  const handleCountryChange = (event) => {
    console.log("🖖 ~ file: editLocation.jsx:157 ~ handleCountryChange ~ event:", event);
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
      cityId: data.cityId,
      locationCode: data.code,
      zip: data.zip,
      notes: data.notes
    },
    values: {
      id: data.id,
      name: data.name,
      phoneNumber: data.phoneNumber,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2,
      countryId: data.country,
      stateId: data.state,
      cityId: data.city,
      locationCode: data.locationCode,
      zip: data.zip,
      notes: data.notes
    }
  });

  // TO SUBMIT EDITED DATA
  const onSubmit = (data) => {
    setSubmitInProgress(true);
    console.log("dATA");
    data.notes = muiInput;
    data.basePrice = 10;
    data.modifiedBy = "user";
    data.isActive = true;
    // setLoading(true);
    // console.log("Asdfg")
    // dispatch(updateLocation(data))
    // return 0;
    dispatch(updateLocation(data))
      .unwrap()
      .then((resp) => {
        console.log("rtretert");
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_UPDATED,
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
              <Typography sx={styleData.dialogTitle}>{locales[language].EDIT_LOCATION}</Typography>
              <IconButton sx={styleData.buttonClose} onClick={() => onClose()}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <Divider sx={styleData.dividerStyle}></Divider>
            <form onSubmit={handleSubmit(onSubmit)}>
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
                          >
                            {Object.values(items.countries).map((country) => (
                              <MenuItem key={country.id} value={country.id}>
                                {country.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      )}
                    />
                  </Grid>
                  <Grid item lg={3}>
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
                          >
                            {Object.values(listStates).map((state) => (
                              <MenuItem key={state.id} value={state.id}>
                                {state.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      )}
                    />
                  </Grid>
                  <Grid item lg={3}>
                    <Controller
                      name="cityId"
                      control={control}
                      rules={{ required: "City Required" }}
                      defaultValue={data.cityId}
                      render={({ field: { onChange, value } }) => (
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-label">{locales[language].CITY}</InputLabel>
                          <Select
                            fullWidth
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
                  <Grid item lg={6}></Grid>
                  <Grid item lg={12}>
                    <JEditor value={data.notes} onChange={onEditorChange} />
                  </Grid>
                </Grid>
              </DialogContent>
              <DialogActions sx={(styleData.actionButtonGroup, { marginRight: "20px" })}>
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

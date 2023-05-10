import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  Paper,
  Grid,
  DialogActions,
  DialogContent,
  Typography,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  TextField
} from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";
import { errorMessage, successMessage, REGEX } from "@config/app-config";
import TextFieldInput from "@components/textField";
import DialogTitle from "@mui/material/DialogTitle";
import { REDUX_KEYS, ACTION_OPTIONS } from "@config/app-config";
import { createLocation, countryList, stateList, cityList, locationsList } from "@redux/slices/locations.slice";
import { useForm, Controller } from "react-hook-form";
import MUIRichTextEditor from "mui-rte";
import { locales } from "@translations";

//TO ADD NEW LOCATION
const AddLocation = ({ isOpen, onClose }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const listCountries = useSelector((store) => store[REDUX_KEYS.LOCATIONS]);
  const listStates = useSelector((store) => store[REDUX_KEYS.LOCATIONS]);
  const listCities = useSelector((store) => store[REDUX_KEYS.LOCATIONS]);

  if (listCountries) {
    useEffect(() => {
      return () => {
        dispatch(countryList());
      };
    }, []);
  }

  if (listStates) {
    useEffect(() => {
      return () => {
        dispatch(stateList());
      };
    }, []);
  }

  if (listCities) {
    useEffect(() => {
      return () => {
        dispatch(cityList());
      };
    }, []);
  }

  const [isLoading, setLoading] = useState(false);
  const [isRte, setRte] = useState(false);
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [city, setCity] = useState([]);
  const [muiInput, setMUIInput] = useState("");

  //TO SELECT COUNTRY, STATE AND CITY
  const handleCountryChange = (event) => {
    setCountryId(event.target.value);
    dispatch(stateList(event.target.value));
    dispatch(cityList(0));
  };

  const handleStateChange = (event) => {
    setStateId(event.target.value);
    dispatch(cityList(event.target.value));
  };

  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const save = (data) => {};

  const myTheme = createTheme({});

  //ADD NEW LOCATION FORM
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: "",
      phone: "",
      address1: "",
      address2: "",
      country: "",
      state: "",
      city: "",
      code: "",
      zip: ""
    }
  });

  //TO SUBMIT NEW LOCATION
  const onSubmit = (data) => {
    data.notes = muiInput;
    setLoading(true);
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
        onClose();
      });
  };

  //MUI RTE
  const onEditorChange = (event) => {
    const plainText = event.getCurrentContent().getPlainText();
    setMUIInput(plainText);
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
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography variant="h6"> {locales[language].ADD_LOCATION} </Typography>
          </DialogTitle>
          <hr></hr>
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
              <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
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
                    id="code"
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
                    id="address1"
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
                    id="address2"
                    label={locales[language].ADDRESS_LINE2}
                    variant="outlined"
                    fullWidth
                    sx={{ mb: 2 }}
                    control={control}
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="country"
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
                          {listCountries.countryData
                            ? listCountries?.countryData.map((getCoun, index) => (
                                <MenuItem key={index} value={getCoun.id}>
                                  {" "}
                                  {getCoun.name}{" "}
                                </MenuItem>
                              ))
                            : null}
                        </Select>
                      </FormControl>
                    )}
                    defaultValue=""
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="state"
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
                          {listStates.stateData
                            ? listStates?.stateData.map((getState, index) => (
                                <MenuItem key={index} value={getState.id}>
                                  {" "}
                                  {getState.name}{" "}
                                </MenuItem>
                              ))
                            : null}
                        </Select>
                      </FormControl>
                    )}
                    defaultValue=""
                  />
                </Grid>
                <Grid item lg={3}>
                  <Controller
                    name="city"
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
                          {listCities.cityData
                            ? listCities?.cityData.map((getCity, index) => (
                                <MenuItem key={index} value={getCity.id}>
                                  {" "}
                                  {getCity.name}{" "}
                                </MenuItem>
                              ))
                            : null}
                        </Select>
                      </FormControl>
                    )}
                    defaultValue=""
                  />
                </Grid>
                <Grid item lg={3}>
                  <TextFieldInput
                    isRequired
                    id="phone"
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
                      height: "54px"
                    }}
                    onClick={() => setRte(true)}
                  >
                    + {locales[language].ADD_NOTES}
                  </Button>
                </Grid>
                {isRte && (
                  <Grid item lg={12} mt={2}>
                    <ThemeProvider theme={myTheme}>
                      <MUIRichTextEditor
                        label={locales[language].TYPE_HERE}
                        onSave={save}
                        inlineToolbar={true}
                        onChange={onEditorChange}
                      />
                    </ThemeProvider>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions sx={{ display: "flex", justifyContent: "right" }}>
              <Button
                autoFocus
                onClick={handleClose}
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1
                }}
              >
                {locales[language].CANCEL}
              </Button>
              <Button
                autoFocus
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  }
                }}
                onClick={handleSubmit(onSubmit)}
              >
                {locales[language].SAVE_LOCATION}
              </Button>
            </DialogActions>
          </form>
        </Paper>
      </Dialog>
    </div>
  );
};

export default AddLocation;

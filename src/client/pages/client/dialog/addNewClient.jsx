import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid,
  MenuItem,
  TextField,
  Typography
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, clientGenders, DATE_CONFIG } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { masterList, masterLocationList } from "@redux/slices/master.slice";
import { useDispatch, useSelector } from "react-redux";

import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { addNewClient } from "@redux/slices/addNewClient";
import { closeSnackBar } from "@redux/slices/global";
import { decryptBase64ToJSONArray, getSelectedCountryCode } from "@utils/common";
import { get as _get, sortBy as _sortBy, trimStart as _trimStart } from "lodash";
import { locales } from "@translations";
import moment from "moment/moment";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { useTheme } from "@mui/material/styles";
import Backdrop from "@components/loader";
import { getDateFormatByCountry } from "@utils/date";

const AddNewClient = (props) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const { clientDialogopen, dialogHandleClose } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [listStates, setListStates] = useState("");
  const [listCities, setListCities] = useState("");
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [city, setcitiesId] = useState("");
  const [location, setLocation] = useState();
  const [alterEmail, setAlterEmail] = useState("");
  const [email, setEmail] = useState("");
  const [toggltEmail, settoggltEmail] = useState();
  const [toggltPhone, settoggltPhone] = useState();
  const [alterPhone, setAlterPhone] = useState("");
  const [phone, setPhone] = useState("");
  const [addClicked, setaddClicked] = useState();
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [findYear, setYear] = useState(false);
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).mui_format1;
  const selectedCountryCode = getSelectedCountryCode();
  useEffect(() => {
    if (localStorage.getItem("app_meta") === null) {
      dispatch(masterList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta", JSON.stringify({ countries: response.data }));
        })
        .catch((err) => {
          dispatch(
            closeSnackBar({
              open: true,
              message: err?.message,
              type: "error"
            })
          );
        });
    }
    if (localStorage.getItem("app_meta_location") === null) {
      dispatch(masterLocationList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta_location", JSON.stringify(response.data));
        })
        .catch((err) => {
          dispatch(
            closeSnackBar({
              open: true,
              message: err?.message,
              type: "error"
            })
          );
        });
    }
  }, []);

  const handleClose = () => {
    reset();
    setLocation("");
    setcitiesId("");
    setStateId("");
    setaddClicked(false);
    dialogHandleClose();
  };

  const handleCountryChange = (event) => {
    setCountryId(event?.target?.value);
    const selectedCountry = items?.countries && items.countries[event.target.value];
    if (selectedCountry) {
      const listStates = selectedCountry.states;
      setListStates(_sortBy(listStates, ["name"], ["asc"]));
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
    setLocation(event.target.innerText);
  };
  const onOkayHandler = () => {
    setOpenSuccessDialog(false);
    handleClose();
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

  const items = JSON.parse(localStorage.getItem("app_meta"));
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const defaultLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  const selectedCountry =
    locations?.length &&
    locations.filter((loc) => {
      if (loc.id === defaultLocation?.locationId) return loc;
    });

  useEffect(() => {
    const obj = {
      target: {
        value: selectedCountry?.length > 0 && selectedCountry[0]?.countryId
      }
    };
    handleCountryChange(obj);
  }, []);
  const getCleanPhoneForUK = (phoneNumber) => {
    const cleanedNumber = _.trimStart(phoneNumber.replace(/\s/g, ''), '+44');
    const lengthIsValid = cleanedNumber.length >= 10 && cleanedNumber.length <= 11 ;
    if (lengthIsValid) {
      return cleanedNumber;
    } else {
      return false;
    }
  }
  const onSubmit = (data) => {
    setaddClicked(true);
    setLoading(true);
    let alternatePhone = "";
    let phoneNumber = "";
    if(selectedCountryCode === "UK") {
      if(!getCleanPhoneForUK(data.phone)){
        setLoading(false);
        dispatch(
          closeSnackBar({
            open: true,
            message: locales[language].INVALID_UK_NUMBER,
            type: "error"
          })
        );
        return;
      }
      phoneNumber = getCleanPhoneForUK(data.phone);
      if(data.alternatePhone && !getCleanPhoneForUK(data.alternatePhone)){
        setLoading(false);
        dispatch(
          closeSnackBar({
            open: true,
            message: locales[language].INVALID_UK_ALT_NUMBER,
            type: "error"
          })
        );
        return;
      }
      alternatePhone = data.alternatePhone ? getCleanPhoneForUK(data.alternatePhone) : "";
    } else {
      phoneNumber = data.phone;
      alternatePhone = data.alternatePhone;
    }
    const formatedDate = moment(data.birthDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    const AddNewClientObj = {
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      alternateEmail: data.alternateEmail,
      gender: data.Gender,
      location,
      phoneNo: phoneNumber,
      alternatePhone: alternatePhone,
      defaultLocation: defaultLocation?.locationName,
      birthDate: formatedDate,
      addressLine1: data.Address,
      city: data.city,
      countryId,
      countryCode: items?.countries && items.countries[countryId]?.code,
      stateId,
      zip: data.Zip,
      createdBy,
      isActive: true
    };
    dispatch(addNewClient(AddNewClientObj))
      .unwrap()
      .then((resp) => {
        setOpenSuccessDialog(true);
        setLoading(false);
        reset();
      })
      .catch((err) => {
        setLoading(false);
        dispatch(
          closeSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  };

  const clientYear = (e) => {
    const clientYear = moment(e).format("YYYY");
    const currentDate = new Date();
    const currentYear = moment(currentDate).format("YYYY");
    if (currentYear - clientYear >= 18) {
      setYear(false);
    } else {
      setYear(true);
    }
  };

  locations?.sort(function (a, b) {
    if (a.name.toLowerCase() < b.name.toLowerCase()) {
      return -1;
    }
    if (a.name.toLowerCase() > b.name.toLowerCase()) {
      return 1;
    }
    return 0;
  });

  return (
    <>
      {loading ? (
        <Backdrop open={loading} />
      ) : (
        <Dialog disableEscapeKeyDown fullWidth onClose={handleClose} open={clientDialogopen} maxWidth="lg">
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Box sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
              <Box sx={{ border: "1px solid rgba(0, 0, 0, 0.04)" }}>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Box sx={ClientStyles().dialogTitle}>
                    <DialogTitle id="customized-dialog-title" sx={ClientStyles().addNotesTitle}>
                      {locales[language].ADD_NEW_CLIENT}
                    </DialogTitle>
                    <Close sx={ClientStyles().addNewCloseButton} onClick={handleClose}></Close>
                  </Box>
                  <Box>
                    <Divider sx={{ ml: 3.5, mr: 3.5 }}></Divider>
                  </Box>

                  <Box sx={ClientStyles().dialogBox}>
                    <Grid container spacing={4}>
                      <Grid item lg={6} md={6}>
                        <Controller
                          name="first_name"
                          control={control}
                          rules={{
                            required: locales[language].FIRSTNAME,
                            pattern: { value: REGEX.ALPHABATES, message: locales[language].FIRSTNAMEPATTERN }
                          }}
                          defaultValue=""
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label={locales[language].FIRSTNAMELABLE}
                              variant="outlined"
                              fullWidth
                              error={!!errors.first_name}
                              helperText={errors.first_name ? errors.first_name.message : null}
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={6} md={6}>
                        <Controller
                          name="last_name"
                          control={control}
                          rules={{
                            required: locales[language].LASTNAME,
                            pattern: { value: REGEX.NAME, message: locales[language].LASTNAMEPATTERN }
                          }}
                          defaultValue=""
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label={locales[language].LAST_NAME}
                              variant="outlined"
                              fullWidth
                              error={!!errors.last_name}
                              helperText={errors.last_name ? errors.last_name.message : null}
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={6} md={6}>
                        <Controller
                          name="default_location"
                          control={control}
                          defaultValue=""
                          render={({ field }) => (
                            <TextField
                              value={defaultLocation?.locationName}
                              disabled
                              label={locales[language].DEFAULT_LOCATION}
                              variant="outlined"
                              fullWidth
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={3} md={3}>
                        <Controller
                          name="Gender"
                          control={control}
                          rules={{
                            required: locales[language].GENDERREQUIRED
                          }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              id="outlined-select-currency"
                              sx={ClientStyles().dropdownInputStyle}
                              select
                              error={!!errors.Gender}
                              label={locales[language].GENDER}
                              helperText={errors.Gender ? errors.Gender.message : null}
                              SelectProps={ClientStyles().dropdownBackground}
                            >
                              {clientGenders &&
                                clientGenders.map((option) => (
                                  <MenuItem
                                    key={option.key}
                                    value={option.value}
                                    sx={CommonStyleConstants().selectListItem}
                                  >
                                    {option.label}
                                  </MenuItem>
                                ))}
                            </TextField>
                          )}
                        />
                      </Grid>
                      <Grid item lg={3} md={3}>
                        <Controller
                          name={"birthDate"}
                          control={control}
                          rules={{ required: true }}
                          render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                              <DatePicker
                                label={locales[language].BIRTH_DATE}
                                sx={ClientStyles().dropdownInputStyle}
                                maxDate={moment().subtract(18, "years")._d}
                                onChange={(event) => {
                                  onChange(event);
                                  clientYear(event);
                                }}
                                inputProps={{ min: 0, style: { textAlign: "center" } }}
                                format={dateFormat}
                                renderInput={(params) => <TextField {...params} sx={ClientStyles().dialogTextField} />}
                              />
                              <Box sx={ClientStyles().errorMessage}>
                                {errors.birthDate && locales[language].BIRTHDATE}
                              </Box>
                              {findYear ? (
                                <Box sx={ClientStyles().errorMessage}>{locales[language].AGE_VALIDATION}</Box>
                              ) : (
                                ""
                              )}
                            </LocalizationProvider>
                          )}
                        />
                      </Grid>
                      <Grid item lg={12} md={12}>
                        <Controller
                          name="Address"
                          control={control}
                          defaultValue=""
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label={locales[language].PERSONAL_ADDRESS}
                              variant="outlined"
                              fullWidth
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={3} md={3}>
                        <Controller
                          name="country"
                          control={control}
                          sx={ClientStyles().dialogTextField}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              id="outlined-select-currency"
                              sx={ClientStyles().dropdownInputStyle}
                              select
                              value={_get(selectedCountry[0], "countryId")}
                              disabled={selectedCountry.length > 0}
                              onChange={(value) => {
                                handleCountryChange(value);
                              }}
                              label={locales[language].COUNTRY}
                              SelectProps={ClientStyles().selectList}
                            >
                              {items?.countries &&
                                Object.values(items.countries).map((country) => (
                                  <MenuItem
                                    key={country.id}
                                    value={country.id}
                                    sx={CommonStyleConstants().selectListItem}
                                  >
                                    {country.name}
                                  </MenuItem>
                                ))}
                            </TextField>
                          )}
                        />
                      </Grid>
                      <Grid item lg={3} md={3}>
                        <Controller
                          name="state"
                          control={control}
                          sx={ClientStyles().dialogTextField}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              id="outlined-select-currency"
                              sx={ClientStyles().dropdownInputStyle}
                              select
                              label={locales[language].STATE}
                              onChange={(value) => {
                                handleStateChange(value);
                              }}
                              SelectProps={ClientStyles().selectList}
                            >
                              {Object.values(listStates).map((state) => (
                                <MenuItem key={state.id} value={state.id} sx={CommonStyleConstants().selectListItem}>
                                  {state.name}
                                </MenuItem>
                              ))}
                            </TextField>
                          )}
                        />
                      </Grid>
                      <Grid item lg={3} md={3}>
                        <Controller
                          name="city"
                          control={control}
                          defaultValue=""
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label={locales[language].CITY}
                              variant="outlined"
                              fullWidth
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={3} md={3}>
                        <Controller
                          name="Zip"
                          control={control}
                          rules={{
                            maxLength: { value: 15, message: locales[language].MAXZIPPATTERN }
                          }}
                          defaultValue=""
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label={locales[language].ZIP}
                              variant="outlined"
                              fullWidth
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={3} md={3}>
                        <Controller
                          name="phone"
                          control={control}
                          rules={{
                            required: locales[language].PHONENUMBER,
                            pattern: { value: selectedCountryCode === "UK" ? REGEX.PHONE_NUMBER_UK : REGEX.PHONE_NUMBER, message: locales[language].VALIDPHONENUMBER }
                          }}
                          defaultValue=""
                          render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <TextField
                              label={locales[language].PHONE_NUMBER}
                              variant="outlined"
                              fullWidth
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
                      <Grid item lg={3} md={3}>
                        <Controller
                          name="alternatePhone"
                          control={control}
                          rules={{
                            pattern: { value: selectedCountryCode === "UK" ? REGEX.PHONE_NUMBER_UK : REGEX.PHONE_NUMBER, message: locales[language].VALIDPHONENUMBER }
                          }}
                          defaultValue=""
                          render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <TextField
                              label={locales[language].ALTERNATE_PHONE}
                              variant="outlined"
                              fullWidth
                              onChange={(e) => {
                                onChange(e);
                                handleAlterPhoneChange(e);
                              }}
                              error={!!errors.alternatePhone}
                              helperText={
                                errors.alternatePhone ? (
                                  errors.alternatePhone.message
                                ) : toggltPhone ? (
                                  <Box sx={ClientStyles().errorMessage}>{locales[language].ALTERNATESAMEPHONE}</Box>
                                ) : null
                              }
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={6} md={6}>
                        <Controller
                          name="email"
                          control={control}
                          rules={{
                            required: locales[language].EMAILREQUIRED,
                            pattern: { value: REGEX.EMAILVALID, message: locales[language].EMAILPATTERN }
                          }}
                          defaultValue=""
                          render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <TextField
                              variant="outlined"
                              fullWidth
                              label={locales[language].EMAIL_ID}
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
                      <Grid item lg={6} md={6}>
                        <Controller
                          name="alternateEmail"
                          control={control}
                          rules={{
                            pattern: { value: REGEX.EMAILVALID, message: locales[language].EMAILPATTERN }
                          }}
                          defaultValue=""
                          render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <TextField
                              variant="outlined"
                              fullWidth
                              label={locales[language].ALTERNATE_EMAIL_ID}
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
                                  <Box sx={ClientStyles().errorMessage}>{locales[language].ALTERNATESAMEEMAIL}</Box>
                                ) : null
                              }
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>

                      <Grid item lg={6} md={6} sx={{ textAlign: "end", marginTop: "18px" }}>
                        {loading ? (
                          <>
                            <Button variant="contained" sx={CommonStyleConstants().saveChangesButton}>
                              {locales[language].ADD_NEW_CLIENT}
                              <CircularProgress sx={{ marginLeft: "10px" }} color="inherit" size={16} />
                            </Button>
                          </>
                        ) : (
                          <Button
                            type="submit"
                            variant="contained"
                            onClick={() => setaddClicked(true)}
                            sx={CommonStyleConstants().saveChangesButton}
                          >
                            {locales[language].ADD_NEW_CLIENT}
                          </Button>
                        )}
                      </Grid>
                    </Grid>
                  </Box>
                </form>
              </Box>
            </Box>
          </DialogContent>
        </Dialog>
      )}
      <Dialog open={openSuccessDialog} fullWidth maxWidth="md" sx={ClientStyles().clientUpdateDialog}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={ClientStyles().addNewClientSuccessContent}>
            <img src={successDialogIcon} height="144" />
            <Typography sx={ClientStyles().profileSuccessDone}>{locales[language].DONE}!</Typography>
            <Typography sx={ClientStyles().profileSuccessMsg}>{locales[language].NEW_CLIENT_CREATED}</Typography>
            <Button autoFocus onClick={onOkayHandler} sx={ClientStyles().doneSuccessModuleButton}>
              Okay
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};
export default AddNewClient;

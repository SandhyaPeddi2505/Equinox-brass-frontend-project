// import {
//   Box,
//   Button,
//   Dialog,
//   DialogContent,
//   DialogContentText,
//   DialogTitle,
//   Divider,
//   Grid,
//   MenuItem,
//   TextField,
//   Typography
// } from "@mui/material";
// import { Controller, useForm } from "react-hook-form";
// import { REGEX, genders } from "@config/app-config";
// import React, { useEffect, useState } from "react";
// import { masterList, masterLocationList } from "@redux/slices/master.slice";
// import { useDispatch, useSelector } from "react-redux";

// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import ClientStyles from "../ClientStyleConstants";
// import { Close } from "@mui/icons-material";
// import CommonStyleConstants from "../../../components/CommonStyleConstants";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers";
// import PropTypes from "prop-types";
// import { addNewClient } from "@redux/slices/addNewClient";
// import { closeSnackBar } from "@redux/slices/global";
// import { getCachedUser } from "@config/msal-auth";
// import { locales } from "@translations";
// import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
// import { useTheme } from "@mui/material/styles";
// import moment from "moment/moment";

// function SimpleDialog(props) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//     reset
//   } = useForm();

//   const { clientDialogopen, dialogHandleClose } = props;
//   const globalReducer = useSelector((state) => state.globalReducer);
//   const { language } = globalReducer;
//   const dispatch = useDispatch();
//   const [listStates, setListStates] = useState("");
//   const [listCities, setListCities] = useState("");
//   const [countryId, setCountryId] = useState("");
//   const [stateId, setStateId] = useState("");
//   const [cityId, setcitiesId] = useState("");
//   const [location, setLocation] = useState();
//   const [alterEmail, setAlterEmail] = useState("");
//   const [email, setEmail] = useState("");
//   const [toggltEmail, settoggltEmail] = useState();
//   const [toggltPhone, settoggltPhone] = useState();
//   const [alterPhone, setAlterPhone] = useState("");
//   const [phone, setPhone] = useState("");
//   const [addClicked, setaddClicked] = useState();
//   const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
//   const theme = useTheme();

//   useEffect(() => {
//     if (localStorage.getItem("app_meta") === null) {
//       dispatch(masterList())
//         .unwrap()
//         .then((response) => {
//           localStorage.setItem("app_meta", JSON.stringify({ countries: response.data }));
//         })
//         .catch((err) => {
//           dispatch(
//             closeSnackBar({
//               open: true,
//               message: err,
//               type: "error"
//             })
//           );
//         });
//     }
//     if (localStorage.getItem("app_meta_location") === null) {
//       dispatch(masterLocationList())
//         .unwrap()
//         .then((response) => {
//           localStorage.setItem("app_meta_location", JSON.stringify(response.data));
//         })
//         .catch((err) => {
//           dispatch(
//             closeSnackBar({
//               open: true,
//               message: err,
//               type: "error"
//             })
//           );
//         });
//     }
//   }, []);

//   const handleClose = () => {
//     reset();
//     setLocation("");
//     setcitiesId("");
//     setCountryId("");
//     setStateId("");
//     setaddClicked(false);
//     dialogHandleClose();
//   };

//   const handleCountryChange = (event) => {
//     setCountryId(event.target.value);
//     const selectedCountry = items.countries[event.target.value];
//     if (selectedCountry) {
//       const listStates = selectedCountry.states;
//       setListStates(listStates);
//     }
//   };

//   const handleStateChange = (event) => {
//     setStateId(event.target.value);
//     const selectedState = listStates[event.target.value];
//     if (selectedState) {
//       const listCities = selectedState.cities;
//       setListCities(listCities);
//     }
//   };

//   const handleCityChange = (event) => {
//     setcitiesId(event.target.value);
//   };
//   const handleEmailChange = (event) => {
//     setEmail(event.target.value);
//   };
//   const handlePhoneChange = (event) => {
//     setPhone(event.target.value);
//   };
//   const handleLocationChange = (event) => {
//     setLocation(event.target.value);
//   };
//   const handleAlterPhoneChange = (event) => {
//     if (event.target.value === phone) {
//       settoggltPhone(true);
//     } else {
//       settoggltPhone(false);
//     }
//     setAlterPhone(event.target.value);
//   };
//   const handleAlterEmailChange = (event) => {
//     if (event.target.value === email) {
//       settoggltEmail(true);
//     } else {
//       settoggltEmail(false);
//     }
//     setAlterEmail(event.target.value);
//   };

//   const items = JSON.parse(localStorage.getItem("app_meta"));
//   const locations = JSON.parse(localStorage.getItem("app_meta_location"));
//   const onSubmit = (data) => {
//     setaddClicked(true);
//     const createdBy = getCachedUser().username;
//     const AddNewClientObj = {
//       firstName: data.first_name,
//       lastName: data.last_name,
//       email: data.email,
//       alternateEmail: data.alternateEmail,
//       gender: data.Gender,
//       location,
//       phoneNo: data.phone,
//       alternatePhone: data.alternatePhone,
//       defaultLocation: location,
//       birthDate: data.birthDate,
//       addressLine1: data.Address,
//       cityId,
//       countryId,
//       stateId,
//       zip: data.Zip,
//       createdBy,
//       isActive: true
//     };

//     dispatch(addNewClient(AddNewClientObj))
//       .unwrap()
//       .then((resp) => {
//         setOpenSuccessDialog(true);
//         handleClose();
//       })
//       .catch((err) => {
//         dispatch(
//           closeSnackBar({
//             open: true,
//             message: err.message,
//             type: "error"
//           })
//         );
//         reset();
//         handleClose();
//       });
//     reset();
//     handleClose();
//   };

//   return (
//     <>
//       <Dialog fullWidth onClose={handleClose} open={clientDialogopen} maxWidth="lg">
//         <Box sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
//           <form onSubmit={handleSubmit(onSubmit)}>
//             <Box sx={{ border: "1px solid rgba(0, 0, 0, 0.04)", m: 2 }}>
//               <Box sx={ClientStyles().dialogTitle}>
//                 <DialogTitle id="customized-dialog-title" sx={ClientStyles().addNotesTitle}>
//                   Add New Client
//                 </DialogTitle>
//                 <Close sx={ClientStyles().addNewCloseButton} onClick={handleClose}></Close>
//               </Box>
//               <Box>
//                 <Divider sx={{ ml: 2, mr: 2 }}></Divider>
//               </Box>

//               <Box sx={ClientStyles().dialogBox}>
//                 <Grid container spacing={2}>
//                   <Grid item lg={6}>
//                     <Controller
//                       name="first_name"
//                       control={control}
//                       rules={{
//                         required: locales[language].FIRSTNAME,
//                         pattern: { value: REGEX.ALPHABATES, message: locales[language].FIRSTNAMEPATTERN },
//                         minLength: { value: 3, message: locales[language].MINFIRSTNAMEPATTERN },
//                         maxLength: { value: 20, message: locales[language].MAXFIRSTNAMEPATTERN }
//                       }}
//                       defaultValue=""
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           label={locales[language].FIRSTNAMELABLE}
//                           variant="outlined"
//                           fullWidth
//                           margin="normal"
//                           error={!!errors.first_name}
//                           helperText={errors.first_name ? errors.first_name.message : null}
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={6}>
//                     <Controller
//                       name="last_name"
//                       control={control}
//                       rules={{
//                         required: locales[language].LASTNAME,
//                         pattern: { value: REGEX.ALPHABATES, message: locales[language].LASTNAMEPATTERN },
//                         minLength: { value: 3, message: locales[language].MINLASTNAMEPATTERN },
//                         maxLength: { value: 20, message: locales[language].MAXLASTNAMEPATTERN }
//                       }}
//                       defaultValue=""
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           label={locales[language].LAST_NAME}
//                           variant="outlined"
//                           fullWidth
//                           margin="normal"
//                           error={!!errors.last_name}
//                           helperText={errors.last_name ? errors.last_name.message : null}
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={6}>
//                     <Controller
//                       name="default_location"
//                       control={control}
//                       render={({ field: { onChange, value }, fieldState: { errors } }) => (
//                         <TextField
//                           id="outlined-select-currency"
//                           sx={ClientStyles().dropdownInputStyle}
//                           onChange={(value) => {
//                             handleLocationChange(value);
//                           }}
//                           select
//                           label={locales[language].DEFAULT_LOCATION}
//                         >
//                           {locations &&
//                             locations?.map((option) => (
//                               <MenuItem key={option.key} value={option.name} sx={{ minWidth: "100%" }}>
//                                 {option.name}
//                               </MenuItem>
//                             ))}
//                         </TextField>
//                       )}
//                     />
//                     <Box sx={ClientStyles().errorMessage}>
//                       {!location && addClicked ? locales[language].DEFAULTlOCATION : ""}
//                     </Box>
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name="Gender"
//                       control={control}
//                       rules={{
//                         required: locales[language].GENDERREQUIRED
//                       }}
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           id="outlined-select-currency"
//                           sx={ClientStyles().dropdownInputStyle}
//                           select
//                           error={!!errors.Gender}
//                           label={locales[language].GENDER}
//                           helperText={errors.Gender ? errors.Gender.message : null}
//                         >
//                           {genders &&
//                             genders.map((option) => (
//                               <MenuItem key={option.key} value={option.value} sx={{ minWidth: "100%" }}>
//                                 {option.label}
//                               </MenuItem>
//                             ))}
//                         </TextField>
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name={"birthDate"}
//                       control={control}
//                       rules={{ required: true }}
//                       render={({ field: { onChange, value }, fieldState: { error } }) => (
//                         <LocalizationProvider dateAdapter={AdapterDateFns}>
//                           <DatePicker
//                             label={locales[language].BIRTH_DATE}
//                             sx={ClientStyles().dropdownInputStyle}
//                             maxDate={moment().subtract(18, "years")._d}
//                             onChange={(event) => {
//                               onChange(event);
//                             }}
//                             inputProps={{ min: 0, style: { textAlign: "center" } }}
//                             renderInput={(params) => <TextField {...params} sx={ClientStyles().dialogTextField} />}
//                           />
//                           <Box sx={ClientStyles().errorMessage}>{errors.birthDate && locales[language].BIRTHDATE}</Box>
//                         </LocalizationProvider>
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={12}>
//                     <Controller
//                       name="Address"
//                       control={control}
//                       defaultValue=""
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           label={locales[language].PERSONAL_ADDRESS}
//                           variant="outlined"
//                           fullWidth
//                           margin="normal"
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name="country"
//                       control={control}
//                       sx={ClientStyles().dialogTextField}
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           id="outlined-select-currency"
//                           sx={ClientStyles().dropdownInputStyle}
//                           select
//                           onChange={(value) => {
//                             handleCountryChange(value);
//                           }}
//                           label={locales[language].COUNTRY}
//                         >
//                           {Object.values(items.countries).map((country) => (
//                             <MenuItem key={country.id} value={country.id}>
//                               {country.name}
//                             </MenuItem>
//                           ))}
//                         </TextField>
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name="state"
//                       control={control}
//                       sx={ClientStyles().dialogTextField}
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           id="outlined-select-currency"
//                           sx={ClientStyles().dropdownInputStyle}
//                           select
//                           label={locales[language].STATE}
//                           onChange={(value) => {
//                             handleStateChange(value);
//                           }}
//                         >
//                           {Object.values(listStates).map((state) => (
//                             <MenuItem key={state.id} value={state.id}>
//                               {state.name}
//                             </MenuItem>
//                           ))}
//                         </TextField>
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name="city"
//                       control={control}
//                       sx={ClientStyles().dialogTextField}
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           id="outlined-select-currency"
//                           sx={ClientStyles().dropdownInputStyle}
//                           select
//                           label={locales[language].CITY}
//                           onChange={(value) => {
//                             handleCityChange(value);
//                           }}
//                         >
//                           {Object.values(listCities).map((city) => (
//                             <MenuItem key={city.id} value={city.id}>
//                               {city.name}
//                             </MenuItem>
//                           ))}
//                         </TextField>
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name="Zip"
//                       control={control}
//                       rules={{
//                         required: locales[language].ZIPREQUIRED,
//                         maxLength: { value: 15, message: locales[language].MAXZIPPATTERN }
//                       }}
//                       defaultValue=""
//                       render={({ field }) => (
//                         <TextField
//                           {...field}
//                           label={locales[language].ZIP}
//                           variant="outlined"
//                           fullWidth
//                           margin="normal"
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name="phone"
//                       control={control}
//                       rules={{
//                         required: locales[language].PHONENUMBER,
//                         pattern: { value: REGEX.ALTERPHONE_NUMBER, message: locales[language].VALIDPHONENUMBER }
//                       }}
//                       defaultValue=""
//                       render={({ field: { onChange, value }, fieldState: { error } }) => (
//                         <TextField
//                           label={locales[language].PHONE_NUMBER}
//                           variant="outlined"
//                           fullWidth
//                           margin="normal"
//                           onChange={(e) => {
//                             onChange(e);
//                             handlePhoneChange(e);
//                           }}
//                           error={!!errors.phone}
//                           helperText={errors.phone ? errors.phone.message : null}
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={3}>
//                     <Controller
//                       name="alternatePhone"
//                       control={control}
//                       rules={{
//                         pattern: { value: REGEX.ALTERPHONE_NUMBER, message: locales[language].VALIDPHONENUMBER }
//                       }}
//                       defaultValue=""
//                       render={({ field: { onChange, value }, fieldState: { error } }) => (
//                         <TextField
//                           label={locales[language].ALTERNATE_PHONE}
//                           variant="outlined"
//                           fullWidth
//                           margin="normal"
//                           onChange={(e) => {
//                             onChange(e);
//                             handleAlterPhoneChange(e);
//                           }}
//                           error={!!errors.alternatePhone}
//                           helperText={
//                             errors.alternatePhone ? (
//                               errors.alternatePhone.message
//                             ) : toggltPhone ? (
//                               <Box sx={ClientStyles().errorMessage}>{locales[language].ALTERNATESAMEPHONE}</Box>
//                             ) : null
//                           }
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={6}>
//                     <Controller
//                       name="email"
//                       control={control}
//                       rules={{
//                         required: locales[language].EMAILREQUIRED,
//                         pattern: { value: REGEX.EMAILVALID, message: locales[language].EMAILPATTERN }
//                       }}
//                       defaultValue=""
//                       render={({ field: { onChange, value }, fieldState: { error } }) => (
//                         <TextField
//                           variant="outlined"
//                           margin="normal"
//                           fullWidth
//                           label={locales[language].EMAIL_ID}
//                           autoComplete="email"
//                           autoFocus
//                           onChange={(e) => {
//                             onChange(e);
//                             handleEmailChange(e);
//                           }}
//                           value={value}
//                           error={!!errors.email}
//                           helperText={errors.email ? errors.email.message : null}
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>
//                   <Grid item lg={6}>
//                     <Controller
//                       name="alternateEmail"
//                       control={control}
//                       rules={{
//                         pattern: { value: REGEX.EMAILVALID, message: locales[language].EMAILPATTERN }
//                       }}
//                       defaultValue=""
//                       render={({ field: { onChange, value }, fieldState: { error } }) => (
//                         <TextField
//                           variant="outlined"
//                           margin="normal"
//                           fullWidth
//                           label={locales[language].ALTERNATE_EMAIL_ID}
//                           autoComplete="email"
//                           autoFocus
//                           onChange={(e) => {
//                             onChange(e);
//                             handleAlterEmailChange(e);
//                           }}
//                           value={value}
//                           error={!!errors.alternateEmail}
//                           helperText={
//                             errors.alternateEmail ? (
//                               errors.alternateEmail.message
//                             ) : toggltEmail ? (
//                               <Box sx={ClientStyles().errorMessage}>{locales[language].ALTERNATESAMEEMAIL}</Box>
//                             ) : null
//                           }
//                           sx={ClientStyles().dialogTextField}
//                         />
//                       )}
//                     />
//                   </Grid>

//                   <Grid item lg={6} sx={{ textAlign: "end", marginTop: "18px" }}>
//                     <Button
//                       type="submit"
//                       variant="contained"
//                       onClick={() => setaddClicked(true)}
//                       sx={CommonStyleConstants().saveChangesButton}
//                     >
//                       Add New Client
//                     </Button>
//                   </Grid>
//                 </Grid>
//               </Box>
//             </Box>
//           </form>
//         </Box>
//       </Dialog>

//       <Dialog open={openSuccessDialog} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
//             <img src={successDialogIcon} height="150" />
//             <Typography variant="h6" sx={{ marginBottom: "16px" }}>
//               {"New Client Added Successfully!"}
//             </Typography>

//             <Button autoFocus onClick={() => setOpenSuccessDialog(false)} sx={CommonStyleConstants().saveChangesButton}>
//               Okay
//             </Button>
//           </DialogContentText>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }

// SimpleDialog.propTypes = {
//   onClose: PropTypes.func.isRequired,
//   open: PropTypes.bool.isRequired
// };

// export default function AddNewClient(props) {
//   const { clientDialogopen, dialogHandleClose } = props;
//   return (
//     <div>
//       <SimpleDialog clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose} />
//     </div>
//   );
// }

import {
  Box,
  Button,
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
import { REGEX, genders } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { masterList, masterLocationList } from "@redux/slices/master.slice";
import { useDispatch, useSelector } from "react-redux";

import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import PropTypes from "prop-types";
import { addNewClient } from "@redux/slices/addNewClient";
import { closeSnackBar } from "@redux/slices/global";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import moment from "moment/moment";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { useTheme } from "@mui/material/styles";

const AddNewClient = (props) => {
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
  const [cityId, setcitiesId] = useState("");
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
              message: err,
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
              message: err,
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

  const items = JSON.parse(localStorage.getItem("app_meta"));
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const onSubmit = (data) => {
    setaddClicked(true);
    const createdBy = getCachedUser().username;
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
      birthDate: data.birthDate,
      addressLine1: data.Address,
      cityId,
      countryId,
      stateId,
      zip: data.Zip,
      createdBy,
      isActive: true
    };

    dispatch(addNewClient(AddNewClientObj))
      .unwrap()
      .then((resp) => {
        setOpenSuccessDialog(true);
        handleClose();
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        reset();
        handleClose();
      });
    reset();
    handleClose();
  };

  return (
    <>
      <Dialog disableEscapeKeyDown fullWidth onClose={handleClose} open={clientDialogopen} maxWidth="lg">
        <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Box sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Box sx={{ border: "1px solid rgba(0, 0, 0, 0.04)" }}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Box sx={ClientStyles().dialogTitle}>
                  <DialogTitle id="customized-dialog-title" sx={ClientStyles().addNotesTitle}>
                    Add New Client
                  </DialogTitle>
                  <Close sx={ClientStyles().addNewCloseButton} onClick={handleClose}></Close>
                </Box>
                <Box>
                  <Divider sx={{ ml: 3.5, mr: 3.5 }}></Divider>
                </Box>

                <Box sx={ClientStyles().dialogBox}>
                  <Grid container spacing={2}>
                    <Grid item lg={6}>
                      <Controller
                        name="first_name"
                        control={control}
                        rules={{
                          required: locales[language].FIRSTNAME,
                          pattern: { value: REGEX.ALPHABATES, message: locales[language].FIRSTNAMEPATTERN },
                          minLength: { value: 3, message: locales[language].MINFIRSTNAMEPATTERN },
                          maxLength: { value: 20, message: locales[language].MAXFIRSTNAMEPATTERN }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label={locales[language].FIRSTNAMELABLE}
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
                          required: locales[language].LASTNAME,
                          pattern: { value: REGEX.ALPHABATES, message: locales[language].LASTNAMEPATTERN },
                          minLength: { value: 3, message: locales[language].MINLASTNAMEPATTERN },
                          maxLength: { value: 20, message: locales[language].MAXLASTNAMEPATTERN }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label={locales[language].LAST_NAME}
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
                            sx={ClientStyles().dropdownInputStyle}
                            onChange={(value) => {
                              handleLocationChange(value);
                            }}
                            select
                            label={locales[language].DEFAULT_LOCATION}
                          >
                            {locations &&
                              locations?.map((option) => (
                                <MenuItem key={option.key} value={option.name} sx={{ minWidth: "100%" }}>
                                  {option.name}
                                </MenuItem>
                              ))}
                          </TextField>
                        )}
                      />
                      <Box sx={ClientStyles().errorMessage}>
                        {!location && addClicked ? locales[language].DEFAULTlOCATION : ""}
                      </Box>
                    </Grid>
                    <Grid item lg={3}>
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
                              label={locales[language].BIRTH_DATE}
                              sx={ClientStyles().dropdownInputStyle}
                              maxDate={moment().subtract(18, "years")._d}
                              onChange={(event) => {
                                onChange(event);
                              }}
                              inputProps={{ min: 0, style: { textAlign: "center" } }}
                              renderInput={(params) => <TextField {...params} sx={ClientStyles().dialogTextField} />}
                            />
                            <Box sx={ClientStyles().errorMessage}>
                              {errors.birthDate && locales[language].BIRTHDATE}
                            </Box>
                          </LocalizationProvider>
                        )}
                      />
                    </Grid>
                    <Grid item lg={12}>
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
                            margin="normal"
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
                            sx={ClientStyles().dropdownInputStyle}
                            select
                            onChange={(value) => {
                              handleCountryChange(value);
                            }}
                            label={locales[language].COUNTRY}
                          >
                            {Object.values(items.countries).map((country) => (
                              <MenuItem key={country.id} value={country.id}>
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
                          >
                            {Object.values(listStates).map((state) => (
                              <MenuItem key={state.id} value={state.id}>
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
                        sx={ClientStyles().dialogTextField}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            id="outlined-select-currency"
                            sx={ClientStyles().dropdownInputStyle}
                            select
                            label={locales[language].CITY}
                            onChange={(value) => {
                              handleCityChange(value);
                            }}
                          >
                            {Object.values(listCities).map((city) => (
                              <MenuItem key={city.id} value={city.id}>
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
                          required: locales[language].ZIPREQUIRED,
                          maxLength: { value: 15, message: locales[language].MAXZIPPATTERN }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label={locales[language].ZIP}
                            variant="outlined"
                            fullWidth
                            margin="normal"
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
                          required: locales[language].PHONENUMBER,
                          pattern: { value: REGEX.ALTERPHONE_NUMBER, message: locales[language].VALIDPHONENUMBER }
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
                          pattern: { value: REGEX.ALTERPHONE_NUMBER, message: locales[language].VALIDPHONENUMBER }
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
                                <Box sx={ClientStyles().errorMessage}>{locales[language].ALTERNATESAMEPHONE}</Box>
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
                          required: locales[language].EMAILREQUIRED,
                          pattern: { value: REGEX.EMAILVALID, message: locales[language].EMAILPATTERN }
                        }}
                        defaultValue=""
                        render={({ field: { onChange, value }, fieldState: { error } }) => (
                          <TextField
                            variant="outlined"
                            margin="normal"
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
                    <Grid item lg={6}>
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
                            margin="normal"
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

                    <Grid item lg={6} sx={{ textAlign: "end", marginTop: "18px" }}>
                      <Button
                        type="submit"
                        variant="contained"
                        onClick={() => setaddClicked(true)}
                        sx={CommonStyleConstants().saveChangesButton}
                      >
                        Add New Client
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </form>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
            <img src={successDialogIcon} height="150" />
            <Typography variant="h6" sx={{ marginBottom: "16px" }}>
              {"New Client Added Successfully!"}
            </Typography>
            <Button autoFocus onClick={() => setOpenSuccessDialog(false)} sx={CommonStyleConstants().saveChangesButton}>
              Okay
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};
export default AddNewClient;

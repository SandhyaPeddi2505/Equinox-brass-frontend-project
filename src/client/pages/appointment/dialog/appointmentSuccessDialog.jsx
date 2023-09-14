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

const AppointmentSucessDialog = (props) => {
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
  const [findYear, setYear] = useState(false);
  const theme = useTheme();
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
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
  };

  return (
    <>
      <Dialog disableEscapeKeyDown fullWidth onClose={handleClose} open={clientDialogopen} maxWidth="sm">
        <DialogContent sx={{ backgroundColor: "#FAFAFA", borderRadius: 10 }}>
          <Box sx={{ backgroundColor: "#FAFAFA", borderRadius: 10 }}>
            <Box>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "4px", marginLeft: "8px" }}>
                  <DialogTitle id="customized-dialog-title"></DialogTitle>
                  <Close
                    sx={{ color: (theme) => theme.palette.secondary.main, mt: 3, mr: 2.5 }}
                    onClick={handleClose}
                  ></Close>
                </Box>

                <Box sx={{ ml: 3, mr: 3, mt: 2, mb: 2, textAlign: "center" }}>
                  <img src={successDialogIcon} height="150" />
                  <Typography sx={{ marginBottom: "16px", color: "#232429", fontSize: 18, fontWeight: "600" }}>
                    Done!
                  </Typography>
                  <Typography sx={{ marginBottom: "16px", color: "#84858F", fontSize: 14, fontWeight: "400" }}>
                    The appointment has been confirmed.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    ml: 3,
                    mr: 3,
                    mt: 2,
                    mb: 2,
                    textAlign: "center",
                    border: "1px #8C71DF solid",
                    borderRadius: "4px"
                  }}
                >
                  <Typography
                    sx={{
                      marginTop: "32px",
                      marginBottom: "32px",
                      color: "#232429",
                      fontSize: "16px",
                      fontWeight: "600"
                    }}
                  >
                    Allean Brewer
                  </Typography>
                  <Typography
                    sx={{ marginBottom: "24px", color: "#232429", opacity: 0.7, fontSize: "14px", fontWeight: "500" }}
                  >
                    03/18/2023 | 8:00 AM - 9:30 AM
                  </Typography>
                  <Typography
                    sx={{ marginBottom: "24px", color: "#232429", opacity: 0.7, fontSize: "14px", fontWeight: "500" }}
                  >
                    Microdermabrasion Face + The ultimate + ADD ON Oxygen Therapy
                  </Typography>
                  <Typography
                    sx={{ marginBottom: "24px", color: "#232429", opacity: 0.7, fontSize: "14px", fontWeight: "500" }}
                  >
                    Practitioners : Allay (Bodywork) & Jane (Skincare)
                  </Typography>
                </Box>
                <Button
                  autoFocus
                  sx={{
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    padding: "8px 28px",
                    textTransform: "capitalize",
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  Done
                </Button>
              </form>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};
export default AppointmentSucessDialog;

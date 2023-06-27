import React from "react";

import { Box, Grid, Typography, Button, IconButton, Divider, Icon } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LoginIcon from "@mui/icons-material/Login";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { locales } from "@translations";
import { SingleInputTimeRangeField } from "@mui/x-date-pickers-pro/SingleInputTimeRangeField";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import InputAdornment from "@mui/material/InputAdornment";


export default function AppointmentPopover({ selectedEvent, onClose }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const getInitials = (fullName) => {
    const names = fullName.split(" ");
    let initials = "";

    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      if (name.length > 0) {
        initials += name[0].toUpperCase();
      }
    }

    return initials;
  };

  // const handleClose = () => { };
  const formValues = {
    date: new Date(selectedEvent.start),
    time: [new Date(selectedEvent.start), new Date(selectedEvent.end)]
  };
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: formValues,
    values: formValues
  });

  const onSubmit = (data) => {
    const payload = {};
    // commented this code as it needs to be tested with real API
    // data.profileImage = updatedProfileImage;

    const updatePayload = {

    }

  };

  const onError = (data) => { };
  const navigate = useNavigate();

  const handleNavigateViewDetails = () => {
    navigate("/appointment-details");
  };
  return (
    <>
      <Box sx={{ flexGrow: 1, padding: "10px" }}>
        <Grid container spacing={1}>
          <Grid item xs={1}>
            <Box
              sx={{
                width: "35px",
                height: "35px",
                background: "#F5F6FA",
                color: "#8C71DF",
                borderRadius: "18px",
                lineHeight: "34px",
                textAlign: "center"
              }}
            >
              {getInitials(`${selectedEvent?.clientName}`)}
            </Box>
          </Grid>
          <Grid item xs={5} sx={{ textAlign: "left" }}>
            <Typography
              component="div"
              sx={{
                fontWeight: "700",
                fontSize: "12px"
              }}
            >
              {selectedEvent?.clientName}{" "}
              <span style={{ color: "gray", fontSize: "12px", fontWeight: "300" }}>({selectedEvent?.clientType})</span>
            </Typography>
            <Typography
              component="div"
              sx={{
                fontWeight: "700",
                fontSize: "12px"
              }}
            >
              <span style={{ color: "gray", fontSize: "12px", fontWeight: "300" }}>
                {locales[language].CUSTOMER_ID} ({selectedEvent?.customerId})
              </span>
            </Typography>
          </Grid>
          <Grid item xs={6} sx={{ textAlign: "end" }}>
            <IconButton size="small" sx={{ marginTop: "-10px" }} aria-label="close" color="light-gray">
              <CloseIcon sx={{ fontSize: "14px", color: "gray" }} fontSize="small" onClick={onClose} />
            </IconButton>
            <Typography component="div" sx={{ marginTop: "-5px", paddingRight: "25px" }}>
              <IconButton size="small" aria-label="checkIn" sx={{ color: "rgb(140 113 223)" }}>
                <LoginIcon fontSize="small" />
              </IconButton>
              <span style={{ color: "rgb(140 113 223)", fontSize: "12px", marginTop: "-10px", fontWeight: "600" }}>
                {locales[language].CHECK_IN}
              </span>
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ ml: 2, mr: 2 }}></Divider>
        <br />
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={1}>
            <Grid item >
              <Controller
                name="Date"
                control={control}
                render={({ field: { value, ...rest } }) => (
                  <DatePicker
                    value={moment(value)}
                    name={"date"}
                    sx={{
                      width: "100%",
                      ".MuiInputBase-root": {
                        flexDirection: "row-reverse"
                      }
                    }}
                    label={locales[language].DATE}
                    {...rest}
                    error={!!errors.date}
                    onChange={(newValue) => console.log(newValue)}
                    helperText={errors.date ? errors.dob.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item >
              <Controller
                name="time"
                control={control}
                render={({ field: { value, ...rest } }) => (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <SingleInputTimeRangeField
                      label="Time Slots"
                      value={[dayjs(selectedEvent?.start), dayjs(selectedEvent?.end)]}
                      showDropdowns={true}
                      sx={{
                        width: "100%",
                        ".MuiInputBase-root": {
                          flexDirection: "row-reverse"
                        }
                      }}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position={"end"}>
                            <Icon>
                              <AccessTimeIcon />
                            </Icon>
                          </InputAdornment>
                        )
                      }}
                      onChange={(newValue) => console.log(newValue[0].$d)}
                    />
                    {/* <div>{value.toLocaleString()}</div> */}
                  </LocalizationProvider>
                )}
              />
            </Grid>
          </Grid>
          <br />
          <Grid container spacing={1}>
            <Grid item>
              <Typography
                component="div"
                sx={{
                  fontSize: "12px",
                  color: "gray"
                }}
              >
                {locales[language].SERVICES}
              </Typography>
              <Typography
                component="div"
                sx={{
                  // fontWeight: "700",
                  fontSize: "12px"
                }}
              >
                {selectedEvent?.services ? selectedEvent.services.map((x) => x.name) : ""}
              </Typography>
              {/* <p>{selectedEvent?.services ? selectedEvent.services.map((x) => x.name) : ""}</p> */}
            </Grid>
          </Grid>
          <br />
          <Grid container spacing={1}>
            <Grid item>
              <Typography
                component="div"
                sx={{
                  fontSize: "12px",
                  color: "gray"
                }}
              >
                {locales[language].ADD_ONS}
              </Typography>
              <Typography
                component="div"
                sx={{
                  // fontWeight: "700",
                  fontSize: "12px"
                }}
              >
                {selectedEvent?.services.map((x) => x.adons).join(", ")}
              </Typography>
              {/* <div>{locales[language].ADD_ONS}</div>
              <p>{selectedEvent?.services.map((x) => x.adons).join(", ")}</p> */}
            </Grid>
          </Grid>
          <br />
          <Grid container spacing={1}>
            <Grid item xs={3}>
              <Typography
                component="div"
                sx={{
                  fontSize: "12px",
                  color: "gray"
                }}
              >
                {locales[language].NOTES}
              </Typography>
              <Typography
                component="div"
                sx={{
                  // fontWeight: "700",
                  fontSize: "12px"
                }}
              >
                {selectedEvent?.services?.notes}
              </Typography>
            </Grid>
          </Grid>

          <Grid container spacing={1} justifyContent="flex-end" alignItems="center">
            <Grid item xs={3}>
              <Button
                autoFocus
                onClick={handleNavigateViewDetails}
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1
                }}
              >
                {locales[language].VIEW_DETAILS}
              </Button>
            </Grid>
            <Grid item xs={3}>
              <Button
                disabled="true"
                autoFocus
                onClick={{}}
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1
                }}
              >
                {locales[language].SAVE}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </>
  );
}

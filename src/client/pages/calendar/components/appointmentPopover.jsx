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

    const updatePayload = {};
  };

  const onError = (data) => {};
  const navigate = useNavigate();

  const handleNavigateViewDetails = () => {
    navigate("/appointment-details");
  };
  return (
    <>
      <Box sx={{ padding: "18px", maxWidth: "428px" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", marginTop: "8px" }}>
            <Box
              sx={{
                width: "35px",
                height: "35px",
                background: "#F5F6FA",
                color: "#8C71DF",
                borderRadius: "18px",
                lineHeight: "34px",
                textAlign: "center",
                marginRight: "8px"
              }}
            >
              {getInitials(`${selectedEvent?.clientName}`)}
            </Box>
            <Box>
              <Typography
                component="div"
                sx={{
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#232429"
                }}
              >
                {selectedEvent?.clientName}{" "}
                <span style={{ color: "gray", fontSize: "10px", fontWeight: "300", color: "#737485" }}>
                  ({selectedEvent?.clientType})
                </span>
              </Typography>
              <Typography component="div" sx={{ color: "#84858F", fontWeight: "400", fontSize: "12px" }}>
                <span style={{ color: "gray", fontSize: "12px", fontWeight: "300" }}>
                  {locales[language].CUSTOMER_ID} ({selectedEvent?.customerId})
                </span>
              </Typography>
            </Box>
          </Box>
          <Box sx={{ textAlign: "end" }}>
            <IconButton size="small" sx={{}} aria-label="close">
              <CloseIcon sx={{ fontSize: "14px", color: "#84858F" }} fontSize="small" onClick={onClose} />
            </IconButton>
            <Typography component="div" sx={{}}>
              <IconButton size="small" aria-label="checkIn" sx={{ color: "rgb(140 113 223)" }}>
                <LoginIcon fontSize="small" />
              </IconButton>
              <span style={{ color: "#8C71DF", fontSize: "14px", fontWeight: "500" }}>
                {locales[language].CHECK_IN}
              </span>
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mt: 2, mb: 2 }}></Divider>

        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2}>
            <Grid item lg={6}>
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
            <Grid item lg={6}>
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
          <Box sx={{ marginTop: "24px" }}>
            <Typography
              component="div"
              sx={{
                fontSize: "12px",
                color: (theme) => theme.palette.secondary.grey,
                fontWeight: "400"
              }}
            >
              {locales[language].SERVICES}
            </Typography>
            <Typography
              component="div"
              sx={{
                fontWeight: "400",
                color: (theme) => theme.palette.header.groupText,
                fontSize: "12px"
              }}
            >
              {selectedEvent?.services ? selectedEvent.services.map((x) => x.name) : ""}
            </Typography>
          </Box>

          {/* <p>{selectedEvent?.services ? selectedEvent.services.map((x) => x.name) : ""}</p> */}

          <Box sx={{ marginTop: "24px" }}>
            <Typography
              component="div"
              sx={{
                fontSize: "12px",
                color: (theme) => theme.palette.secondary.grey,
                fontWeight: "400"
              }}
            >
              {locales[language].ADD_ONS}
            </Typography>
            <Typography
              component="div"
              sx={{
                fontWeight: "400",
                color: (theme) => theme.palette.header.groupText,
                fontSize: "12px"
              }}
            >
              {selectedEvent?.services.map((x) => x.adons).join(", ")}
            </Typography>
          </Box>

          {/* <div>{locales[language].ADD_ONS}</div>
              <p>{selectedEvent?.services.map((x) => x.adons).join(", ")}</p> */}
          <Box sx={{ marginTop: "24px" }}>
            <Typography
              component="div"
              sx={{
                fontSize: "12px",
                color: (theme) => theme.palette.secondary.grey,
                fontWeight: "400"
              }}
            >
              {locales[language].NOTES}
            </Typography>
            <Typography
              component="div"
              sx={{
                fontWeight: "400",
                color: (theme) => theme.palette.header.groupText,
                fontSize: "12px"
              }}
            >
              {selectedEvent?.services?.notes}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "right", marginTop: "8px" }}>
            <Button
              onClick={handleNavigateViewDetails}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main,
                border: 1,
                textTransform: "capitalize",
                marginRight: "8px"
              }}
            >
              {locales[language].VIEW_DETAILS}
            </Button>
            <Button
              disabled="true"
              autoFocus
              onClick={{}}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main,
                backgroundColor: "#D0D1D6",
                border: 1,
                textTransform: "capitalize"
              }}
            >
              {locales[language].SAVE}
            </Button>
          </Box>
        </form>
      </Box>
    </>
  );
}

import React from "react";

import { Box, Grid, Typography, Button, IconButton, Divider } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LoginIcon from "@mui/icons-material/Login";
import { locales } from "@translations";
import { SingleInputTimeRangeField } from "@mui/x-date-pickers-pro/SingleInputTimeRangeField";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useSelector } from "react-redux";

export default function AppointmentPopover({ selectedEvent }) {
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

  const handleClose = () => {};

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
          <Grid item xs={8} sx={{ textAlign: "left" }}>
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
          <Grid item xs={3} sx={{ textAlign: "end" }}>
            <IconButton
              size="small"
              sx={{ marginTop: "-10px" }}
              aria-label="close"
              color="light-gray"
              onClick={handleClose}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
            <Typography component="div" sx={{ marginTop: "-5px" }}>
              <IconButton size="small" aria-label="checkIn" sx={{ color: "rgb(140 113 223)" }} onClick={handleClose}>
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

        <Grid container spacing={1}>
          <Grid item xs={6}>
            <DatePicker
              label="Date"
              value={dayjs(selectedEvent?.startTime)}
              onChange={(newValue) => console.log(newValue)}
            />
          </Grid>
          <Grid item xs={6}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <SingleInputTimeRangeField
                label="Time Slots"
                value={[dayjs(selectedEvent?.startTime), dayjs(selectedEvent?.endTime)]}
                showDropdowns={true}
                onChange={(newValue) => console.log(newValue[0].$d)}
              />
              {/* <div>{value.toLocaleString()}</div> */}
            </LocalizationProvider>
          </Grid>
        </Grid>
        <br />
        <Grid container spacing={1}>
          <Grid item>
            <div>{locales[language].SERVICES}</div>
            <p>{selectedEvent?.services ? selectedEvent.services[0] : ""}</p>
          </Grid>
        </Grid>
        <br />
        <Grid container spacing={1}>
          <Grid item>
            <div>{locales[language].ADD_ONS}</div>
            <p>{selectedEvent?.services?.slice(1).join(",")}</p>
          </Grid>
        </Grid>
        <br />
        <Grid container spacing={1}>
          <Grid item xs={3}>
            <div>{locales[language].NOTES}</div>
            <p>{selectedEvent?.services?.notes}</p>
          </Grid>
        </Grid>

        <Grid container spacing={1} justifyContent="flex-end" alignItems="center">
          <Grid item xs={3}>
            <Button
              autoFocus
              onClick={{}}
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
      </Box>
    </>
  );
}

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, TextField, Box, Button, Grid, Paper, Divider, Chip } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import DateCalendarNotes from "./dateCalendarNotes";
import AppointmentStyles from "../AppointmentStyleConstants";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";

const SelectDateTime = ({
  locations,
  setFormSelected,
  formSelected,
  setLoading,
  formEditMode,
  preferredLocationID
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [preferredLocationName, setPreferredLocationName] = useState("");

  useEffect(() => {
    if (formEditMode) {
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  return (
    <>
      <Box sx={{ margin: "60px" }}>
        <Typography sx={AppointmentStyles().preferenceDialogTitle}>Select Time</Typography>
        <Typography sx={AppointmentStyles().selectLocDesc}>Please select time & date to continue</Typography>
        <Grid container spacing={2}>
          <Grid item lg={8} md={8}>
            <Divider sx={AppointmentStyles().dividerText}>
              <Chip
                sx={{
                  minWidth: "244px",
                  display: "flex",
                  "& .MuiChip-label": {
                    width: "100%",
                    lineHeight: "18px"
                  }
                }}
                label={
                  <>
                    <img src={leftArrowPurple} style={{ marginRight: "8px", marginTop: "8px" }} />
                    <img src={calendarIcon} style={{ marginRight: "8px", marginTop: "8px" }} />
                    10 April 2023
                    <img src={rightArrowPurple} style={{ marginLeft: "8px", marginTop: "8px" }} />
                  </>
                }
              ></Chip>
            </Divider>
            <Typography sx={AppointmentStyles().dateTimeText}>
              Available time slots for your selected provider - Allay
            </Typography>
            <Grid container spacing={2} mb={2}>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>10:00 AM - 11:00 PM</Button>
              </Grid>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>01:00 PM - 02:00 PM</Button>
              </Grid>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>02:30 PM - 03:30 PM</Button>
              </Grid>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>02:30 PM - 03:30 PM</Button>
              </Grid>
            </Grid>
            <Divider sx={AppointmentStyles().dividerText}>
              Need other time-slots? Following providers are available!
            </Divider>
            <Typography sx={AppointmentStyles().dateTimeText}>Available time slots for Kristen</Typography>
            <Grid container spacing={2}>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>09:00 AM - 10:00 AM</Button>
              </Grid>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>01:30 PM - 02:30 PM</Button>
              </Grid>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>04:00 PM - 03:00 PM</Button>
              </Grid>
            </Grid>
            <Typography sx={AppointmentStyles().dateTimeText}>Available time slots for Olivia</Typography>
            <Grid container spacing={2}>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>09:00 AM - 10:00 AM</Button>
              </Grid>
              <Grid item lg={4} md={4}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>01:30 PM - 02:30 PM</Button>
              </Grid>
            </Grid>
          </Grid>
          <Grid item lg={4} md={4}>
            <Paper variant="outlined" sx={AppointmentStyles().paperForDateCalender}>
              <DateCalendarNotes locationId={1} />
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default SelectDateTime;

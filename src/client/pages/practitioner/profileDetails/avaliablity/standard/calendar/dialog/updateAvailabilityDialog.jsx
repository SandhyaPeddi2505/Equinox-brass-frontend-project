import React, { lazy, useState, useEffect, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CommonStyleConstants from "../../../../../../../components/CommonStyleConstants";
import { Box, Grid, Button, Autocomplete, TextField, CircularProgress, Divider, InputAdornment } from "@mui/material";
import { successMessage, DATE_CONFIG } from "@config/app-config";
import { locales } from "@translations";
import { timeSlots, convertTimeToAMPM } from "@utils/countDownTimer";
import { showSnackBar } from "@redux/slices/global";
import { updateAvailability } from "@redux/slices/standardAvailability.slice.js";
import { getDurationBetweenTime, convertTimeTo24Hour } from "@utils/date";
import { getCountryCodeByLocationId } from "@utils/common";
import moment from "moment";

// Import components
const DialogPopup = lazy(() => import("@components/dialog"));

//  Global variables
const UpdateAvailabilityDialog = ({
  isOpen,
  onClose,
  locationId,
  locationName,
  employeeId,
  slotStartTime,
  slotEndTime,
  slotDate,
  workingHoursId,
  timezone
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  const modifiedBy = navigations?.data?.userId;
  const [isLoading, setLoading] = useState(false);
  const countryCode = getCountryCodeByLocationId(locationId);
  const [startTime, setStartTime] = useState(slotStartTime);
  const [endTime, setEndTime] = useState(slotEndTime);
  const [isEndLower, setEndTimeLower] = useState(false);

  useLayoutEffect(() => {
    if(countryCode !== "UK" && (slotStartTime !== "" && slotEndTime !== "")){
      setStartTime(convertTimeToAMPM(slotStartTime));
      setEndTime(convertTimeToAMPM(slotEndTime));
    }else{
    setStartTime(slotStartTime);
    setEndTime(slotEndTime);
    }
  }, [slotStartTime, slotEndTime]);
  const handleClose = () => {
    onClose();
  };
  const validatePayload = () => {
    if (!startTime || !endTime) {
      return { status: false, message: locales[language].REQUIRED_START_END_TIME };
    }
    if (isEndLower) {
      return { status: false, message: locales[language].END_TIME_GREATER_START_TIME };
    }
    if (startTime === slotStartTime && endTime === slotEndTime) {
      return { status: false, message: locales[language].NO_CHANGE_IN_TIME };
    }
    return { status: true };
  };
  const onSubmit = () => {
    setLoading(true);
    const validation = validatePayload();
    if (!validation.status) {
      dispatch(
        showSnackBar({
          open: true,
          message: validation.message,
          type: "error"
        })
      );
      setLoading(false);
      return;
    }
    let updatedSlot;
    if(countryCode !== "UK"){
      updatedSlot = {
        startTime: convertTimeTo24Hour(startTime),
        endTime: convertTimeTo24Hour(endTime)
      }
    }else{
      updatedSlot = {
        startTime: startTime,
        endTime: endTime
      }
    }
    const payload = {
      empWorkingHours: [
        {
          workingHoursId,
          employeeId,
          locationId,
          avalabilities: [
            {
              dayOfWeek: moment(slotDate).format(DATE_CONFIG.DATE_DAY_FORMAT),
              currentSlot: {
                startTime: slotStartTime,
                endTime: slotEndTime
              },
              updatedSlot,
            }
          ],
          modifiedBy
        }
      ]
    };
    dispatch(updateAvailability(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.availabilityUpdated,
            type: "success"
          })
        );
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
        setLoading(false);
        onClose();
      });
  };
  useEffect(() => {
    if(countryCode !== "UK" && (slotStartTime !== "" && slotEndTime !== "")){
      setStartTime(convertTimeToAMPM(slotStartTime));
      setEndTime(convertTimeToAMPM(slotEndTime));
    }else{
      setStartTime(slotStartTime);
      setEndTime(slotEndTime);
    }
  }, []);
  useEffect(() => {
    calculateHours();
  }, [startTime, endTime]);

  const calculateHours = () => {
    let startTimeParam; 
    let endTimeParam;
    if (countryCode !== "UK") {
      startTime === "" ? startTimeParam = convertTimeTo24Hour(slotStartTime) : startTimeParam = convertTimeTo24Hour(startTime);
      endTime === "" ? endTimeParam = convertTimeTo24Hour(slotEndTime) : endTimeParam = convertTimeTo24Hour(endTime)
    }else{
      startTime === "" ? startTimeParam = slotStartTime : startTimeParam = startTime,
      endTime === "" ? endTimeParam = slotEndTime : endTimeParam = endTime
    }
    
    const { duration } = getDurationBetweenTime(
      startTimeParam,
      endTimeParam
    );
    duration < 0 ? setEndTimeLower(true) : setEndTimeLower(false);
  };

  return (
    <DialogPopup
      fullWidth
      maxWidth="xs"
      open={isOpen}
      onClose={handleClose}
      loading={isLoading}
      aria-labelledby="responsive-dialog-title"
      title="Edit Availability"
      sx={{
        ".MuiDialogTitle-root": {
          color: "#44455D",
          fontSize: "14px",
          fontWeight: "700"
        },
        ".MuiDialogContent-root": {
          paddingTop: "0",
          color: "#232429",
          fontSize: "12px",
          fontWeight: "500"
        }
      }}
    >
      <Divider sx={{ mb: 2 }}></Divider>
      To edit your availability for location {locationName} please select the start time and end time
      <Box component="div" sx={{ mt: 3 }}>
        <Grid container spacing={3} sx={{ justifyContent: "center" }}>
          <Grid item lg={6}>
            <Autocomplete
              freeSolo
              options={countryCode !== "UK" ? timeSlots.map(convertTimeToAMPM) : timeSlots}
              onChange={(event, value) => {
                value ? setStartTime(value) : setStartTime("");
              }}
              value={startTime}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={locales[language].START_TIME}
                  variant="outlined"
                  sx={{ width: "100%" }}
                  inputProps={{
                    ...params.inputProps,
                    readOnly: true,
                    tabIndex: -1
                  }}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Autocomplete
              freeSolo
              options={countryCode !== "UK" ? timeSlots.map(convertTimeToAMPM) : timeSlots}
              onChange={(event, value) => {
                value ? setEndTime(value) : setEndTime("");
              }}
              value={endTime}
              renderInput={(params) => (
                <TextField
                  {...params}
                  error={isEndLower}
                  helperText={isEndLower === true ? locales[language].END_TIME_GREATER_START_TIME : ""}
                  label={locales[language].END_TIME}
                  variant="outlined"
                  sx={{ width: "100%" }}
                  inputProps={{
                    ...params.inputProps,
                    readOnly: true,
                    tabIndex: -1
                  }}
                />
              )}
            />
          </Grid>
        </Grid>
        <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "142px" }}>
          {isLoading ? (
            <CircularProgress color="inherit" size={16} />
          ) : (
            <Button sx={CommonStyleConstants().saveChangesButton} onClick={() => onSubmit()}>
              Done
            </Button>
          )}
        </Grid>
      </Box>
    </DialogPopup>
  );
};

export default UpdateAvailabilityDialog;

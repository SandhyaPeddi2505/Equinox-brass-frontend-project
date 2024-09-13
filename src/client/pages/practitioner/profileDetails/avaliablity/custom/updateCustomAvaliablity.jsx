import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogContentText,
  Grid,
  Paper,
  Switch,
  TextField,
  Typography
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import React, { useEffect, useState } from "react";
import { convertTime, formatDateDDMMMYYYY, getDateTime, getDurationBetweenTime, convertDateToUTC } from "@utils/date";
import { useDispatch, useSelector } from "react-redux";

import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import CommonStyleConstants from "../../../../../components/CommonStyleConstants";
import DateCalendarNotes from "./dateCalendarNotes";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import TextFieldInput from "@components/textField";
import { errorMessage } from "@config/app-config";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../../../practitionerStyles";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { timeSlots, convertTimeToAMPM } from "@utils/countDownTimer";
import { convertTimeTo24Hour } from "@utils/date";
import { updateAvaiablity } from "@redux/slices/customAvaiablity.slice";
import { getCountryCodeByLocationId } from "@utils/common";
import moment from "moment";
require("moment-timezone");

const UpdateCustomAvaliablity = ({ setCustomUpdateView, customUpdateView, locationId, employeeId, timezone }) => {
  const { data } = customUpdateView;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const modifiedBy = navigations?.data?.userId;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [isStartTimeSet, setStartTime] = useState("");
  const [isEndTimeSet, setEndTime] = useState("");
  const [selectedStartDate, setStartDate] = useState("");
  const [selectedEndDate, setEndDate] = useState("");
  const [isEndLower, setEndTimeLower] = useState(false);
  const [isDayOff, setDayOff] = useState(false);
  const [calculatedHours, setCalculatedHours] = useState("");
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [timeLimitError, setTimeLimitError] = useState(false);
  const isValidTime = (time) => time != null && time !== "";
  const countryCode = getCountryCodeByLocationId(locationId);
  let startTime = data?.startTime;
  let endTime = data?.endTime;
  if (countryCode === 'UK' && (isValidTime(data?.startTime) && isValidTime(data?.endTime))) {
    startTime = convertTimeTo24Hour(data?.startTime);
    endTime = convertTimeTo24Hour(data?.endTime);
  }
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      fromDate: data?.fromDate,
      endDate: "",
      isDayOff: "",
      startTime: "",
      endTime: "",
      note: ""
    },
    values: {
      fromDate: getDateTime(data?.fromDate, true),
      toDate: getDateTime(data?.toDate, true),
      isDayOff: data?.isDayOff,
      startTime: startTime,
      endTime: endTime,
      note: data?.note
    }
  });
  useEffect(() => {
    setDayOff(data?.isDayOff);
    if(countryCode !== "UK" && (isValidTime(data?.startTime) && isValidTime(data?.endTime))){
      setStartTime(convertTimeToAMPM(data?.startTime));
      setEndTime(convertTimeToAMPM(data.endTime));
    }else{
      setStartTime(data?.startTime);
      setEndTime(data.endTime);
    }
  }, []);
  useEffect(() => {
    setTimeLimitError(false);
    if(isStartTimeSet && isEndTimeSet) {
      calculateHours();
    }
  }, [isStartTimeSet, isEndTimeSet]);

  const calculateHours = () => {
    let startTime = isStartTimeSet;
    let endTime = isEndTimeSet;
    if(countryCode !== "UK") {
      startTime = convertTimeTo24Hour(isStartTimeSet);
      endTime = convertTimeTo24Hour(isEndTimeSet);
    } 
    const { hours, minutes, duration } = getDurationBetweenTime(startTime, endTime);
    if (duration === 0) {
      setTimeLimitError(true);
    } else if (duration < 0) {
      setEndTimeLower(true);
    } else {
      setEndTimeLower(false);
      if (!isNaN(hours)) {
        setCalculatedHours("Total: " + hours + "h " + minutes + "mm");
      }
    }
  };
  const onSubmit = (data) => {
    setLoading(true);
    if(timeLimitError || isEndLower) {
      return;
    }
    let timeSlots;
    let startTime = data?.startTime;
    let endTime = data?.endTime;
    if(countryCode !== "UK" && (isValidTime(data?.startTime) && isValidTime(data?.endTime))) {
      startTime = convertTimeTo24Hour(data?.startTime);
      endTime = convertTimeTo24Hour(data?.endTime);
    }
    const payload = {
      customWorkingHours: [
        {
          workinghoursId: customUpdateView.data.id,
          employeeId,
          locationId,
          effectiveStartDate: convertDateToUTC(data?.fromDate, timezone),
          effectiveEndDate: convertDateToUTC(data?.toDate, timezone),
          isDayOff: data.isDayOff,
          ...(isDayOff
            ? {}
            : {
                startTime,
                endTime
              }),
          note: data.note,
          modifiedBy
        }
      ]
    };
    dispatch(updateAvaiablity(payload))
      .unwrap()
      .then((response) => {
        setStartDate(formatDateDDMMMYYYY(response?.empCustomWorkingHours[0]?.effectiveStartDate));
        setEndDate(formatDateDDMMMYYYY(response?.empCustomWorkingHours[0]?.effectiveEndDate));
        setOpenSuccessDialog(true);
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
      });
  };
  const onDialogDone = () => {
    reset();
    setLoading(false);
    setOpenSuccessDialog(false);
    setCustomUpdateView({ viewState: false });
  };
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xl={6} lg={6} md={12}>
          <form onSubmit={handleSubmit(onSubmit)} style={{ marginRight: "18px" }}>
            <Typography sx={styleData.customAvaiablityTitles}>{locales[language].START_DATE}</Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
              <Controller
                name={"fromDate"}
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label={locales[language].START_DATE}
                      sx={styleData.datepickerStyle}
                      onChange={(event) => {
                        onChange(event);
                        setFromDate(new Date(event));
                      }}
                      disablePast={true}
                      value={new Date(getDateTime(value || data?.fromDate))}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                )}
              />
              <Controller
                name={"toDate"}
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label={locales[language].END_DATE}
                      sx={styleData.datepickerStyle2}
                      onChange={(event) => {
                        onChange(event);
                      }}
                      minDate={fromDate}
                      disablePast={true}
                      value={new Date(getDateTime(value || data?.toDate))}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                )}
              />
            </Box>
            <Paper elevation={0} sx={styleData.dayoffPaper}>
              <Controller
                sx={styleData.dayoffText}
                name={"isDayOff"}
                control={control}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <Box sx={styleData.switchLabel}>
                    {locales[language].DAY_OFF}
                    <Switch
                      label={locales[language].DAY_OFF}
                      sx={styleData.switchStyle}
                      onChange={(event) => {
                        onChange(event);
                        setDayOff(!isDayOff);
                      }}
                      checked={isDayOff}
                    />
                  </Box>
                )}
              />
            </Paper>

            {!isDayOff && (
              <>
                <Typography sx={styleData.customAvaiablityTitles}>
                  {locales[language].ENTER_AVAILABILITY_TIME}
                </Typography>
                <Box sx={styleData.availabilityStyles}>
                  <Controller
                    control={control}
                    name={"startTime"}
                    rules={{
                      required: errorMessage.Required
                    }}
                    render={({ field: { onChange, value } }) => (
                      <Autocomplete
                        freeSolo
                        options={countryCode !== "UK" ? timeSlots.map(convertTimeToAMPM) : timeSlots}
                        onChange={(event, values) => {
                          onChange(values);
                          values ? setStartTime(values) : setStartTime("");
                        }}
                        value={isStartTimeSet}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label={locales[language].START_TIME}
                            variant="outlined"
                            onChange={onChange}
                            sx={styleData.startTime}
                            error={!!errors.startTime}
                            helperText={errors.startTime ? errors.startTime.message : null}
                            inputProps={{
                              ...params.inputProps,
                              readOnly: true,
                              tabIndex: -1
                            }}
                          />
                        )}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name={"endTime"}
                    rules={{
                      required: errorMessage.Required
                    }}
                    render={({ field: { onChange, value } }) => (
                      <Autocomplete
                        freeSolo
                        options={countryCode !== "UK" ? timeSlots.map(convertTimeToAMPM) : timeSlots}
                        onChange={(event, values) => {
                          onChange(values);
                          values ? setEndTime(values) : setEndTime("");
                        }}
                        value={isEndTimeSet}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label={locales[language].END_TIME}
                            variant="outlined"
                            onChange={onChange}
                            error={!!errors.startTime || isEndLower || timeLimitError}
                            helperText={
                              timeLimitError
                                ? locales[language].TIME_ERROR
                                : errors.startTime
                                ? errors.startTime.message
                                : isEndLower
                                ? locales[language].END_TIME_GREATER_START_TIME
                                : calculatedHours
                            }
                            sx={styleData.endTime}
                            inputProps={{
                              ...params.inputProps,
                              readOnly: true,
                              tabIndex: -1
                            }}
                          />
                        )}
                      />
                    )}
                  />
                </Box>
              </>
            )}
            {(data?.note || (isStartTimeSet && isEndTimeSet) || isDayOff) && (
              <Box>
                <TextFieldInput
                  type={"text"}
                  id={"note"}
                  label={locales[language].NOTES}
                  control={control}
                  sx={{ ".MuiTextField-root": { width: "96% !important" } }}
                />
              </Box>
            )}
            <Box sx={styleData.availabilityButtonStyles}>
              {isLoading ? (
                <Button sx={CommonStyleConstants().saveChangesButton}>
                  <CircularProgress color="inherit" size={16} />
                </Button>
              ) : (
                <>
                  <Button
                    sx={{
                      color: (theme) => theme.palette.button.main,
                      bgackgroundColor: (theme) => theme.palette.button.contrastText,
                      border: 1,
                      padding: "8px 28px",
                      borderColor: (theme) => theme.palette.button.main,
                      textTransform: "capitalize",
                      mr: 2
                    }}
                    onClick={() => setCustomUpdateView({ viewState: false })}
                  >
                    {locales[language].CANCEL}
                  </Button>
                  <Button sx={CommonStyleConstants().saveChangesButton} onClick={handleSubmit(onSubmit)}>
                    {isLoading ? <CircularProgress color="inherit" size={16} /> : locales[language].SAVE}
                  </Button>
                </>
              )}
            </Box>
          </form>
        </Grid>
        <Grid item xl={6} lg={6} md={12}>
          <Paper variant="outlined" sx={styleData.paperForDateCalender}>
            <DateCalendarNotes locationId={locationId} employeeId={employeeId} />
          </Paper>
        </Grid>
      </Grid>
      <Dialog
        open={openSuccessDialog}
        maxWidth="sm"
        fullWidth
        sx={{ padding: "20px", ".MuiPaper-root": { maxWidth: "465px" } }}
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
            <img src={successDialogIcon} height="150" />
            <Typography sx={styleData.successDialogDoneButton}>
              <b>{locales[language].DONE} !</b>
            </Typography>
            <Typography sx={{ marginBottom: "24px", fontWeight: "400", fontSize: "14px", color: "#84858F" }}>
              {locales[language].CUSTOM_AVAILABILITY_UPDATED}
            </Typography>
            <Typography sx={styleData.dialogTypographyDateTime}>
              {selectedStartDate} - {selectedEndDate}
            </Typography>

            {isStartTimeSet && isEndTimeSet && (
              <Typography sx={styleData.dialogTypographyDateTime}>
                {convertTime(isStartTimeSet)} - {convertTime(isEndTimeSet)}
              </Typography>
            )}
            <Button autoFocus onClick={() => onDialogDone()} sx={CommonStyleConstants().saveChangesButton}>
              {locales[language].DONE}
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};
export default UpdateCustomAvaliablity;

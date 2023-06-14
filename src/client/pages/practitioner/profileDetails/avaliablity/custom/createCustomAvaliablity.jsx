import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import CommonStyleConstants from "../../../../../components/CommonStyleConstants";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import {
  Box,
  Grid,
  Typography,
  Switch,
  Autocomplete,
  Paper,
  TextField,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogContentText
} from "@mui/material";
import TextFieldInput from "@components/textField";
import { createAvaiablity } from "@redux/slices/customAvaiablity.slice";
import { showSnackBar } from "@redux/slices/global";
import { errorMessage } from "@config/app-config";
import { locales } from "@translations";
import { timeSlots } from "@utils/countDownTimer";
import { getDurationBetweenTime, convertTime, formatDateDDMMMYYYY } from "@utils/date";
import DateCalendarNotes from "./dateCalendarNotes";
import { styleData } from "../../../practitionerStyles";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
const CreateCustomAvaliablity = ({ setCustomCreateView, locationId, employeeId }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [isStartTimeSet, setStartTime] = useState("");
  const [isEndTimeSet, setEndTime] = useState("");
  const [isEndLower, setEndTimeLower] = useState(false);
  const [isDayOff, setDayOff] = useState(false);
  const [calculatedHours, setCalculatedHours] = useState("");
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [selectedStartDate, setStartDate] = useState("");
  const [selectedEndDate, setEndDate] = useState("");
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      fromDate: "",
      toDate: "",
      isDayOff: "",
      startTime: "",
      endTime: "",
      note: ""
    }
  });

  useEffect(() => {
    calculateHours();
  }, [isStartTimeSet, isEndTimeSet]);

  const calculateHours = () => {
    const { hours, minutes, duration } = getDurationBetweenTime(isStartTimeSet, isEndTimeSet);
    if (duration < 0) {
      setEndTimeLower(true);
    } else {
      setEndTimeLower(false);
      if (!isNaN(hours)) {
        setCalculatedHours("Total:  " + hours + "h " + minutes + "mm");
      }
    }
  };
  const onSubmit = (data) => {
    setLoading(true);
    const payload = {
      customWorkingHours: [
        {
          workinghoursId: 0,
          employeeId,
          locationId,
          effectiveStartDate: data.fromDate,
          effectiveEndDate: data.toDate,
          isDayOff,
          startTime: data.startTime,
          endTime: data.endTime,
          note: data.note
        }
      ]
    };
    dispatch(createAvaiablity(payload))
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
    setCustomCreateView(false);
  };
  return (
    <>
      <Grid container spacing={2}>
        <Grid item xl={6} lg={6}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Typography sx={styleData.customAvaiablityTitles}>{locales[language].SELECT_DATE}</Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
              <Controller
                name={"fromDate"}
                control={control}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label={locales[language].START_DATE}
                      sx={styleData.datepickerStyle}
                      onChange={(event) => {
                        onChange(event);
                      }}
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
                      sx={styleData.datepickerStyle}
                      onChange={(event) => {
                        onChange(event);
                      }}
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
                  <>
                    Day off
                    <Switch
                      label={locales[language].DAY_OFF}
                      sx={styleData.switchStyle}
                      onChange={(event) => {
                        onChange(event);
                        setDayOff(!isDayOff);
                      }}
                    />
                  </>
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
                        options={timeSlots}
                        onChange={(event, values) => {
                          onChange(values);
                          values ? setStartTime(values) : setStartTime("");
                        }}
                        value={value}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label={locales[language].START_TIME}
                            variant="outlined"
                            onChange={onChange}
                            sx={styleData.startTime}
                            error={!!errors.startTime}
                            helperText={errors.startTime ? errors.startTime.message : null}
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
                        options={timeSlots}
                        onChange={(event, values) => {
                          onChange(values);
                          values ? setEndTime(values) : setEndTime("");
                        }}
                        value={value}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label={locales[language].END_TIME}
                            variant="outlined"
                            onChange={onChange}
                            error={!!errors.startTime || isEndLower}
                            helperText={
                              errors.startTime
                                ? errors.startTime.message
                                : isEndLower
                                ? locales[language].END_TIME_GREATER_START_TIME
                                : calculatedHours
                            }
                            sx={styleData.endTime}
                          />
                        )}
                      />
                    )}
                  />
                </Box>
              </>
            )}
            {((isStartTimeSet && isEndTimeSet) || isDayOff) && (
              <Box sx={styleData.availabilityStyles}>
                <TextFieldInput type={"text"} id={"note"} label={locales[language].NOTES} control={control} />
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
                      mr: 1
                    }}
                    onClick={() => setCustomCreateView(false)}
                  >
                    {locales[language].CANCEL}
                  </Button>
                  <Button sx={CommonStyleConstants().saveChangesButton} onClick={handleSubmit(onSubmit)}>
                    {locales[language].SAVE}
                  </Button>
                </>
              )}
            </Box>
          </form>
        </Grid>
        <Grid item xl={6} lg={6}>
          <Paper variant="outlined" sx={styleData.paperForDateCalender}>
            <DateCalendarNotes locationId={locationId} employeeId={employeeId} />
          </Paper>
        </Grid>
      </Grid>
      <Dialog open={openSuccessDialog} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
            <img src={successDialogIcon} height="150" />
            <Typography
              sx={{
                marginTop: "28px",
                marginBottom: "28px",
                fontWeight: "600",
                fontSize: "18px",
                color: "#232429"
              }}
            >
              <b>{locales[language].DONE} !</b>
            </Typography>
            <Typography sx={{ marginBottom: "24px", fontWeight: "400", fontSize: "14px", color: "#84858F" }}>
              {locales[language].CUSTOM_AVAILABILITY_CREATED}
            </Typography>
            <Typography
              sx={{
                marginBottom: "16px",
                fontWeight: "600",
                fontSize: "14px",
                color: "#232429"
              }}
            >
              {selectedStartDate} - {selectedEndDate}
            </Typography>
            <Typography
              sx={{
                marginBottom: "16px",
                fontWeight: "600",
                fontSize: "14px",
                color: "#232429"
              }}
            >
              {convertTime(isStartTimeSet)} - {convertTime(isEndTimeSet)}
            </Typography>
            <Button autoFocus onClick={() => onDialogDone()} sx={CommonStyleConstants().saveChangesButton}>
              {locales[language].DONE}
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreateCustomAvaliablity;

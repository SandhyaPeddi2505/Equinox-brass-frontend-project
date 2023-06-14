import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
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
import { errorMessage } from "@config/app-config";
import { updateAvaiablity } from "@redux/slices/customAvaiablity.slice";
import { showSnackBar } from "@redux/slices/global";
import { getDateTime, getDurationBetweenTime, convertTime, formatDateDDMMMYYYY } from "@utils/date";
import { timeSlots } from "@utils/countDownTimer";
import { locales } from "@translations";
import CommonStyleConstants from "../../../../../components/CommonStyleConstants";
import { styleData } from "../../../practitionerStyles";
import moment from "moment";
import DateCalendarNotes from "./dateCalendarNotes";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";

const UpdateCustomAvaliablity = ({ setCustomUpdateView, customUpdateView, locationId, employeeId }) => {
  const { data } = customUpdateView;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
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
      startTime: data?.startTime,
      endTime: data?.endTime,
      note: data?.note
    }
  });
  useEffect(() => {
    setDayOff(data?.isDayOff);
    setStartTime(data?.startTime);
    setEndTime(data.endTime);
  }, []);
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
        setCalculatedHours("Total: " + hours + "h " + minutes + "mm");
      }
    }
  };
  const onSubmit = (data) => {
    setLoading(true);
    const timeSlots = data.isDayOff
      ? { start: "", end: "" }
      : {
          start: data.startTime,
          end: data.endTime
        };
    const payload = {
      customWorkingHours: [
        {
          workinghoursId: customUpdateView.data.id,
          employeeId,
          locationId,
          effectiveStartDate: moment(data.fromDate).format("YYYY-MM-DDTHH:mm:ss.sss[Z]"),
          effectiveEndDate: moment(data.toDate).format("YYYY-MM-DDTHH:mm:ss.sss[Z]"),
          isDayOff: data.isDayOff,
          startTime: timeSlots.start,
          endTime: timeSlots.end,
          note: data.note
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
        <Grid item xl={6} lg={6}>
          <form onSubmit={handleSubmit(onSubmit)}>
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
                      }}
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
                      sx={styleData.datepickerStyle}
                      onChange={(event) => {
                        onChange(event);
                      }}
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
                  <>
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
                            error={isEndLower}
                            helperText={isEndLower ? locales[language].END_TIME_GREATER_START_TIME : calculatedHours}
                            sx={styleData.endTime}
                          />
                        )}
                      />
                    )}
                  />
                </Box>
              </>
            )}
            {(data?.note || (isStartTimeSet && isEndTimeSet) || isDayOff) && (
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
              {locales[language].CUSTOM_AVAILABILITY_UPDATED}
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
export default UpdateCustomAvaliablity;

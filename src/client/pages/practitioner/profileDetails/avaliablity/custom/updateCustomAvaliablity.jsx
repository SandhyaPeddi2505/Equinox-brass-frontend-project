import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { Box, Grid, Typography, Switch, Autocomplete, Paper, TextField, Button, CircularProgress } from "@mui/material";
import TextFieldInput from "@components/textField";
import { successMessage } from "@config/app-config";
import { updateAvaiablity } from "@redux/slices/customAvaiablity.slice";
import { showSnackBar } from "@redux/slices/global";
import { getDateTime, getDurationBetweenTime } from "@utils/date";
import { timeSlots } from "@utils/countDownTimer";
import { locales } from "@translations";
import { styleData } from "../../../practitionerStyles";

import DateCalendarNotes from "./dateCalendarNotes";

const UpdateCustomAvaliablity = ({ setCustomUpdateView, customUpdateView, locationId, employeeId }) => {
  const { data } = customUpdateView;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [isStartTimeSet, setStartTime] = useState("");
  const [isEndTimeSet, setEndTime] = useState("");
  const [isEndLower, setEndTimeLower] = useState(false);
  const [isDayOff, setDayOff] = useState(false);
  const [calculatedHours, setCalculatedHours] = useState("");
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
      employeeId,
      locationId,
      avaiablity: {
        id: data?.id,
        fromDate: getDateTime(data.fromDate, true),
        toDate: getDateTime(data.toDate, true),
        isDayOff: data.isDayOff,
        note: data.note,
        timeSlots
      }
    };
    dispatch(updateAvaiablity(payload))
      .unwrap()
      .then((response) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.avaiablityCreated,
            type: "success"
          })
        );
        reset();
        setLoading(false);
        setCustomUpdateView({ viewState: false });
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
                      sx={{ width: 220, marginRight: "12px", svg: { color: "#8C71DF" } }}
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
                      sx={{ width: 220, marginRight: "12px", svg: { color: "#8C71DF" } }}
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
                      sx={{ width: 50, marginRight: "12px" }}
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
                <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                  <Controller
                    control={control}
                    name={"startTime"}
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
                            sx={{ width: 140, marginRight: "12px" }}
                          />
                        )}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name={"endTime"}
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
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <TextFieldInput type={"text"} id={"note"} label={"Comments"} control={control} />
              </Box>
            )}
            <Box sx={{ display: "flex", justifyContent: "end", marginBottom: "24px" }}>
              <Button
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1,
                  marginBottom: "12px",
                  marginRight: "8px"
                }}
                onClick={() => setCustomUpdateView({ viewState: false })}
              >
                {locales[language].CANCEL}
              </Button>
              <Button
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  },
                  marginBottom: "12px"
                }}
                onClick={handleSubmit(onSubmit)}
              >
                {isLoading ? <CircularProgress color="inherit" size={16} /> : locales[language].UPDATED}
              </Button>
            </Box>
          </form>
        </Grid>
        <Grid item xl={6} lg={6}>
          <Paper variant="outlined" sx={{ bgcolor: "#FAFAFA", borderRadius: "10px", width: "100%" }}>
            <DateCalendarNotes locationId={1} />
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};
export default UpdateCustomAvaliablity;

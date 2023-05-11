import React, { useState, useEffect } from "react";
import { successMessage } from "@config/app-config";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { useForm, Controller } from "react-hook-form";
import TextFieldInput from "@components/textField";
import { useDispatch, useSelector } from "react-redux";
import { createAvaiablity, customAvaiablityList } from "@redux/slices/customAvaiablity.slice";
import { Box, Grid, Typography, Switch, Autocomplete, Paper, TextField, Button, CircularProgress } from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import DateCalendarNotes from "./dateCalendarNotes";
import { locales } from "@translations";
import { timeSlots } from "@utils/countDownTimer";
import { getDurationBetweenTime } from "@utils/date";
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
    return () => {
      dispatch(customAvaiablityList(1));
    };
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
        setCalculatedHours("Total " + hours + "h " + minutes + "mm");
      }
    }
  };
  const onSubmit = (data) => {
    setLoading(true);
    const payload = {
      employeeId,
      locationId,
      avaiablity: {
        fromDate: data.fromDate,
        toDate: data.toDate,
        isDayOff: data.isDayOff,
        note: data.note,
        timeSlots: {
          start: data.startTime,
          end: data.endTime
        }
      }
    };
    dispatch(createAvaiablity(payload))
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
        setCustomCreateView(false);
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
        <Grid item lg={7}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Typography variant="h6" sx={{ marginBottom: "24px" }}>
              {locales[language].SELECT_DATE}
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
              <Controller
                name={"fromDate"}
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label={locales[language].START_DATE}
                      sx={{ width: 220, marginRight: "12px" }}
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
                      sx={{ width: 220, marginRight: "12px" }}
                      onChange={(event) => {
                        onChange(event);
                      }}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                )}
              />
            </Box>

            <Controller
              name={"isDayOff"}
              control={control}
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <>
                  Day off
                  <Switch
                    label={locales[language].DAY_OFF}
                    sx={{ width: 50, marginRight: "12px" }}
                    onChange={(event) => {
                      onChange(event);
                      setDayOff(!isDayOff);
                    }}
                  />
                </>
              )}
            />
            {!isDayOff && (
              <>
                <Typography variant="h6" sx={{ marginBottom: "24px" }}>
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
                            sx={{
                              width: 140,
                              marginRight: "12px",
                              "& .MuiFormHelperText-root": {
                                textAlign: "right"
                              }
                            }}
                          />
                        )}
                      />
                    )}
                  />
                </Box>
              </>
            )}
            {((isStartTimeSet && isEndTimeSet) || isDayOff) && (
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <TextFieldInput type={"text"} id={"note"} label={"Note"} control={control} />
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
                onClick={() => setCustomCreateView(false)}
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
                {isLoading ? <CircularProgress color="inherit" size={16} /> : locales[language].SAVE}
              </Button>
            </Box>
          </form>
        </Grid>
        <Grid item lg={5}>
          <Paper variant="outlined" sx={{ bgcolor: "#FAFAFA", borderRadius: "10px", width: "100%" }}>
            <DateCalendarNotes locationId={1} />
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

export default CreateCustomAvaliablity;

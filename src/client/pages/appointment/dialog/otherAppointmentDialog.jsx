import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Typography,
  TextField,
  Autocomplete
} from "@mui/material";
import { DATE_CONFIG, DURATIONS, OTHER_MEETINGS, errorMessage, CALENDAR_TIMINGS } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { first as _first, get, find as _find } from "lodash";
import { getOtherAppointmentCreate, getOtherAppointmentOptions } from "@redux/slices/universalCalendar.slice";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import CalendarIcon from "@assets/images/svg/calendar-dark-icon.svg";
import ClockIcon from "@assets/images/svg/clock-dark-icon.svg";
import CloseIcon from "@mui/icons-material/Close";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { getTimeSlotsFromStartTime, convertTimeToAMPM } from "@utils/countDownTimer";

export default function AddOtherDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const dispatch = useDispatch();
  const { event, selectedPractitionerSlots } = props;
  const [endTime, setEndTime] = useState(() => {
    const initialState = get(event, "end");
    return initialState;
  });
  const [startTime, setStartTime] = useState(() => {
    const initialState = get(event, "start");
    return initialState;
  });
  const [showError, setShowError] = useState(false);
  const [appointmentId, setAppointmentId] = useState();
  const [selectedDurationId, setSelectedDurationId] = useState(1);
  const [reasons, setReasons] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [appointmentReason, setAppointmentReason] = useState("");
  const [notes, setNotes] = useState('');
  const [notesError, setNotesError] = useState('');
  const [customStartTime, setCustomStartTime] = useState('');
  const [customTimeError, setCustomTimeError] = useState('');
  const [customEndTime, setCustomEndTime] = useState('');
  const [customEndTimeError, setCustomEndTimeError] = useState('');
  const [customTimeSlots, setCustomTimeSlots] = useState([]);
  const handleDurationChange = (id) => {
    setSelectedDurationId(id);
    if([3].includes(id)){
      const customTimeSlots = getTimeSlotsFromStartTime(moment(startTime).format(DATE_CONFIG.TIME_24_HRS), selectedPractitionerSlots);
      setCustomTimeSlots(customTimeSlots);
    }else {
      if ([1, 2].includes(id)) {
        const durationToAdd = DURATIONS[id].duration;
        const start = get(event, "start");
        const end = moment(start).add(durationToAdd, "minutes");
        setStartTime(start);
        setEndTime(end);
      } else {
        const start = moment(startTime)
          .set({ hour: CALENDAR_TIMINGS.START_TIME, minute: 0, second: 0, millisecond: 0 })
          .toDate();
        const end = moment(startTime)
          .set({ hour: CALENDAR_TIMINGS.END_TIME, minute: 0, second: 0, millisecond: 0 })
          .toDate();
        setStartTime(start);
        setEndTime(end);
      }
    }
  };

  useEffect(() => {
    getAppointmentOptions();
  }, []);

  const handleNotesChange = (event) => {
    setNotes(event.target.value);
    if(event.target.value.length > 0){
      setNotesError("");
    }
  };
  const getAppointmentOptions = () => {
    dispatch(getOtherAppointmentOptions())
      .unwrap()
      .then((response) => {
        if (response) {
          const events = _first(response?.result)?.events;
          if (events?.length) {
            setReasons(events);
          }
        }
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const handleChangeSelect = (event) => {
    const selected = event.target.value;
    const selectedReasions = _.find(reasons, { 'eventId': selected });
    setAppointmentReason(selectedReasions?.name);
    setAppointmentId(selected);
    setShowError(false);
  };

  const validateCustomTime = () => {
    if (customStartTime && customEndTime) {
      const start = moment(customStartTime, DATE_CONFIG.TIME_24_HRS);
      const end = moment(customEndTime, DATE_CONFIG.TIME_24_HRS);
      if(start.isSame(end)){
        setCustomTimeError(locales[language].START_END_TIME_SHOULD_NOT_SAME);
        return false;
      }
      if (start.isAfter(end)) {
        setCustomTimeError(locales[language].START_SHOULD_LESS_THEN_END);
        return false;
      }
      setCustomTimeError("");
      return true;
    }
    setCustomTimeError(locales[language].REQUIRED_START_END_TIME);
    return false;
  }
  const submitDetails = () => {
    if (!appointmentReason) setShowError(true);
    else {
      if(appointmentReason.toLowerCase() === "other" && notes.length === 0){
        setNotesError(locales[language].NOTES_REQUIRED);
        return;
      }
      let payload = {
        date: moment(startTime).format(DATE_CONFIG.YEAR_DATE_FORMAT),
        startTime: moment(startTime).format(DATE_CONFIG.TIME_24_HRS),
        endTime: moment(endTime).format(DATE_CONFIG.TIME_24_HRS),
        locationId: props?.selectedLocation,
        isAllDay: Boolean(selectedDurationId === 0),
        isCustom: false,
        notes: notes || "",
        eventTypeId: appointmentId, // event id need to pass
        employeeId: event?.resourceId || props?.trainerId,
        createdBy
      };
      if(selectedDurationId === 3){
        if(!validateCustomTime())
          return;
        payload = {
          date: moment(startTime).format(DATE_CONFIG.YEAR_DATE_FORMAT),
          startTime: customStartTime,
          endTime: customEndTime,
          locationId: props?.selectedLocation,
          isAllDay: Boolean(selectedDurationId === 0),
          isCustom: true,
          notes: notes || "",
          eventTypeId: appointmentId, // event id need to pass
          employeeId: event?.resourceId || props?.trainerId,
          createdBy
        };
      }
      setShowError(false);
      setIsLoading(true);   
      dispatch(getOtherAppointmentCreate(payload))
        .unwrap()
        .then((resp) => {
          setIsLoading(false);
          dispatch(
            showSnackBar({
              open: true,
              message: locales[language].CREATED_SUCCESSFULLY,
              type: "success"
            })
          );
          if (resp) {
            props.handleOtherClose();
            props.fetchEvents();
          }
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
          setIsLoading(false);
        });
    }
  };

  return (
    <>
      <Dialog
        fullWidth
        maxWidth="sm"
        open={open}
        aria-labelledby="responsive-dialog-title"
        sx={AppointmentStyles().otherAppointmentDialog}
      >
        <Paper variant="outlined" sx={AppointmentStyles().otherAppointmentDialogPaper}>
          <form>
            <Box>
              <DialogTitle id="responsive-dialog-title" sx={AppointmentStyles().otherAppointmentDialogTitleWrapper}>
                <Box sx={AppointmentStyles().otherAppointmentDialogWrapper}>
                  <Typography component="span" sx={AppointmentStyles().otherAppointmentDialogTitle}>
                    {locales[language].BLOCK}
                  </Typography>
                  <CloseIcon sx={AppointmentStyles().otherAppointmentDialogClose} onClick={props.close}></CloseIcon>
                </Box>
              </DialogTitle>
              <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
                <Divider sx={{ ml: 2, mr: 2, mb: 1 }}></Divider>
              </Box>
              <DialogContent sx={AppointmentStyles().otherAppointmentDialogContentBg}>
                <Box sx={AppointmentStyles().otherAppointmentDialogContent}>
                  {selectedDurationId === 3 ? (
                    <>
                      <Typography sx={AppointmentStyles().otherAppointmentDate}>
                        <img src={CalendarIcon} style={{ marginRight: "16px" }} />
                        {startTime ? moment(startTime).format(DATE_CONFIG.DAY_DATE_FORMAT) : ""}
                      </Typography>
                      <Typography sx={AppointmentStyles().otherAppointmentDate}>
                        <img src={ClockIcon} style={{ marginRight: "16px" }} />
                        {customStartTime ? convertTimeToAMPM(customStartTime): ""} {"- "}
                        {customEndTime ? convertTimeToAMPM(customEndTime): ""}
                      </Typography>
                    </>
                    ) : (
                      <>
                        <Typography sx={AppointmentStyles().otherAppointmentDate}>
                          <img src={CalendarIcon} style={{ marginRight: "16px" }} />
                          {startTime ? moment(startTime).format(DATE_CONFIG.DAY_DATE_FORMAT) : ""}
                        </Typography>
                        <Typography sx={AppointmentStyles().otherAppointmentDate}>
                          <img src={ClockIcon} style={{ marginRight: "16px" }} />
                          {startTime ? moment(startTime).format(DATE_CONFIG.TIME_FORMAT_AM_PM) : ""} {"- "}
                          {endTime ? moment(endTime).format(DATE_CONFIG.TIME_FORMAT_AM_PM) : ""}
                        </Typography>
                      </>
                    )
                  }
                </Box>
                <Box sx={AppointmentStyles().otherAppointmentTabSection}>
                  {DURATIONS &&
                    Object.values(DURATIONS).map((d) => {
                      return (
                        <Button
                          sx={
                            d?.id === selectedDurationId
                              ? AppointmentStyles().otherAppointmentTabButtonActive
                              : AppointmentStyles().otherAppointmentTabButton
                          }
                          onClick={() => handleDurationChange(d?.id)}
                        >
                          {d?.displayText}
                        </Button>
                      );
                    })}
                </Box>
                {selectedDurationId === 3 && (
                  <>
                    <Box sx={{ display: "flex", justifyContent: 'space-between' }}>
                      <Box sx={{ marginBottom: "15px", marginRight: "10px", width: "90%"}}>
                      <Autocomplete
                            freeSolo
                            options={customTimeSlots}
                            fullWidth
                            onChange={(event, values) => {
                              values ? setCustomStartTime(values) : setCustomStartTime("");
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={locales[language].START_TIME}
                                variant="outlined"
                                inputProps={{
                                  ...params.inputProps,
                                  readOnly: true,
                                  tabIndex: -1
                                }}
                              />
                            )}
                          />
                      </Box>
                      <Box sx={{ marginBottom: "15px", width: "90%" }}>
                      <Autocomplete
                            freeSolo
                            options={customTimeSlots}
                            fullWidth
                            onChange={(event, values) => {
                              values ? setCustomEndTime(values) : setCustomEndTime("");
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label={locales[language].END_TIME}
                                variant="outlined"
                                inputProps={{
                                  ...params.inputProps,
                                  readOnly: true,
                                  tabIndex: -1
                                }}
                              />
                            )}
                          />
                      </Box>
                    </Box>
                    {customTimeError && (<Typography sx={AppointmentStyles().otherApointmentErrorText}>{customTimeError}</Typography>)}
                  </>
                  )
                }
                <Box sx={{ marginBottom: "15px"}}>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Select Reason</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      onChange={handleChangeSelect}
                      label="Select Reason"
                    >
                      {reasons?.length > 0 &&
                        reasons.map((item) => {
                          return (
                            <MenuItem selected={item?.eventId === appointmentId} value={item?.eventId}>
                              {item?.name}
                            </MenuItem>
                          );
                        })}
                    </Select>
                    {showError && (
                      <Typography sx={AppointmentStyles().otherApointmentErrorText}>
                        {errorMessage?.selectReason}
                      </Typography>
                    )}
                  </FormControl>

                </Box>
                {appointmentReason.toLowerCase() === "other" && (
                  <Box sx={{ marginBottom: "15px" }}>
                    <FormControl fullWidth>
                      <TextField
                        multiline
                        maxRows={5}
                        id="notes"
                        name="notes"
                        label={locales[language].NOTES}
                        variant="outlined"
                        placeholder={locales[language].NOTES}
                        fullWidth
                        inputProps={{ maxLength: 100 }}
                        onChange={handleNotesChange}
                      />
                    </FormControl>
                    {notesError && (
                      <Typography sx={AppointmentStyles().otherApointmentErrorText}>
                        {notesError}
                      </Typography>
                    )}
                  </Box>
                )}
              </DialogContent>
              <DialogActions sx={{ justifyContent: "center" }}>
                <Button autoFocus sx={AppointmentStyles().otherAppointmentSubmitButton} onClick={submitDetails}>
                  {isLoading ? <CircularProgress color="inherit" size={16} /> : locales[language].SUBMIT}
                </Button>
              </DialogActions>
            </Box>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}

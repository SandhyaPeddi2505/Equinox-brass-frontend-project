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
  Typography
} from "@mui/material";
import { DATE_CONFIG, DURATIONS, OTHER_MEETINGS, errorMessage } from "@config/app-config";
import React, { useEffect, useRef, useState } from "react";
import { first as _first, get } from "lodash";
import {
  addOtherAppointment,
  getOtherAppointmentCreate,
  getOtherAppointmentOptions
} from "@redux/slices/universalCalendar.slice";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";

import AppointmentStyles from "../AppointmentStyleConstants";
import CalendarIcon from "@assets/images/svg/calendar-dark-icon.svg";
import ClockIcon from "@assets/images/svg/clock-dark-icon.svg";
import CloseIcon from "@mui/icons-material/Close";
import { getCachedUser } from "@config/msal-auth";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";

export default function AddOtherDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const currentUserId = navigations?.data?.userId;
  const currentEmployeeId = navigations?.data?.employeeId;
  const dispatch = useDispatch();
  const { event } = props;
  const [endTime, setEndTime] = useState(() => {
    const initialState = get(event, "end");
    return initialState;
  });
  const [startTime, setStartTime] = useState(() => {
    const initialState = get(event, "start");
    return initialState;
  });
  const [selectedMeetingType, setMeetingType] = useState(null);
  const [showError, setShowError] = useState(false);
  const [appointmentId, setAppointmentId] = useState();
  const [selectedDurationId, setDurationId] = useState(1);
  const [reasons, setReasons] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectReason, setSelectReason] = useState("");
  const setDuration = (id) => {
    setDurationId(id);
    if (id === 1 || id === 2) {
      const durationToAdd = DURATIONS[id].duration;
      const start = get(event, "start");
      const time = moment(startTime).add(durationToAdd, "minutes");
      setStartTime(start);
      setEndTime(time);
    } else {
      const start = moment(startTime).set({ hour: 7, minute: 0, second: 0, millisecond: 0 }).toDate();
      const end = moment(startTime).set({ hour: 22, minute: 0, second: 0, millisecond: 0 }).toDate();
      console.log(start)
      console.log(end)
      setStartTime(start);
      setEndTime(end);
    }
  };
  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    getAppointmentOptions();
  }, []);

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
    setSelectReason(selected);
    setShowError(false);
    const selectedMeeting = OTHER_MEETINGS.find((m) => {
      if (m.id === selected) {
        return m;
      }
    });
    setMeetingType(selectedMeeting?.name);
    setAppointmentId(selected);
  };

  const submitDetails = () => {
    if (!selectReason) setShowError(true);
    else {
      setShowError(false);
      setIsLoading(true);
      const payload = {
        date: moment(startTime).format(DATE_CONFIG.YEAR_DATE_FORMAT),
        startTime: moment(startTime).format(DATE_CONFIG.TIME_24_HRS),
        endTime: moment(endTime).format(DATE_CONFIG.TIME_24_HRS),
        locationId: props?.selectedLocation,
        eventTypeId: selectReason, // event id need to pass
        employeeId: event?.resourceId || props?.trainerId,
        createdBy: currentUserId
      };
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
          console.log(err);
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
                    Block
                  </Typography>
                  <CloseIcon sx={AppointmentStyles().otherAppointmentDialogClose} onClick={props.close}></CloseIcon>
                </Box>
              </DialogTitle>
              <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
                <Divider sx={{ ml: 2, mr: 2, mb: 1 }}></Divider>
              </Box>
              <DialogContent sx={AppointmentStyles().otherAppointmentDialogContentBg}>
                <Box sx={AppointmentStyles().otherAppointmentDialogContent}>
                  <Typography sx={AppointmentStyles().otherAppointmentDate}>
                    <img src={CalendarIcon} style={{ marginRight: "16px" }} />
                    {startTime ? moment(startTime).format(DATE_CONFIG.DAY_DATE_FORMAT) : ""}
                  </Typography>
                  <Typography sx={AppointmentStyles().otherAppointmentDate}>
                    <img src={ClockIcon} style={{ marginRight: "16px" }} />
                    {startTime ? moment(startTime).format(DATE_CONFIG.TIME_FORMAT_AM_PM) : ""} {"- "}
                    {endTime ? moment(endTime).format(DATE_CONFIG.TIME_FORMAT_AM_PM) : ""}
                  </Typography>
                </Box>
                <Box sx={AppointmentStyles().otherAppointmentTabSection}>
                  {Object.values(DURATIONS).map((d, index) => {
                    return (
                      <Button
                        sx={
                          d.id === selectedDurationId
                            ? AppointmentStyles().otherAppointmentTabButtonActive
                            : AppointmentStyles().otherAppointmentTabButton
                        }
                        onClick={() => setDuration(d.id)}
                      >
                        {d.displayText}
                      </Button>
                    );
                  })}
                </Box>
                <Box sx={{ marginBottom: "15px" }}>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Select Reason</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      onChange={handleChangeSelect}
                      label="Select Reason"
                    >
                      {reasons &&
                        reasons.map((m) => {
                          return (
                            <MenuItem selected={m.eventId === appointmentId} value={m.eventId}>
                              {m.name}
                            </MenuItem>
                          );
                        })}
                    </Select>
                    {showError && (
                      <Typography
                        sx={{
                          color: (theme) => theme.palette.error.main,
                          fontWight: "400",
                          fontSize: "0.75rem"
                        }}
                      >
                        {errorMessage.selectReason}
                      </Typography>
                    )}
                  </FormControl>
                </Box>
              </DialogContent>
              <DialogActions sx={{ justifyContent: "center" }}>
                <Button autoFocus sx={AppointmentStyles().otherAppointmentSubmitButton} onClick={submitDetails}>
                  {isLoading ? <CircularProgress color="inherit" size={16} /> : "Submit"}
                </Button>
              </DialogActions>
            </Box>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}

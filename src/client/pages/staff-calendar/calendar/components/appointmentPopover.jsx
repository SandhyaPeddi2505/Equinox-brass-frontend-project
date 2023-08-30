import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Dialog,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import React, { useEffect, useRef, useState } from "react";
import { cancelEvent, getAvailableSlots, updateCheckIn } from "@redux/slices/universalCalendar.slice";
import {
  convertTime12to24,
  getFullName,
  getFullServiceName,
  getInitials,
  getOtherAppointment,
  getTimeSlots
} from "@utils/appointment";
import { getPractitionersAvailabilities, updateAppointment } from "@redux/slices/appointmentSlice";
import { useDispatch, useSelector } from "react-redux";

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarBlueIcon from "@assets/images/svg/calendar-blue-icon.svg";
import CalendarStyles from "../calendarStyleConstants";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";
import CheckedInIcon from "@assets/images/svg/checked-in-icon.svg";
import CloseIcon from "@mui/icons-material/Close";
import { DATE_CONFIG } from "@config/app-config";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { REDUX_KEYS } from "@config/app-config";
import { first as _first } from "lodash";
import { decryptData } from "@utils/common";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { useNavigate } from "react-router-dom";
import warningIcon from "@assets/images/svg/exclaimation-icon.svg";

export default function AppointmentPopover({
  selectedEvent,
  onClose,
  isAppointmentUpdated,
  isAppointmentCheckedIn,
  fetchEvents,
  currentUserId,
  showMyCalendar,
  locationId,
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const test = useSelector((state) => state[REDUX_KEYS.APPOINTMENT])
  const [timeSlot, setTimeSlot] = useState(`${moment(new Date(selectedEvent?.start)).format("hh:mm A")} - ${moment(new Date(selectedEvent?.end)).format("hh:mm A")}`);
  const [isCheckIn, setIsCheckIn] = useState(selectedEvent?.isCheckedIn);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  
  const [selectedDate, setSelectedDate] = useState(moment(selectedEvent?.start).format(DATE_CONFIG.DATE_FORMAT));
  const [availableSlots, setAvailableSlots] = useState([]);
  const [isTimeSlotChanged, setIsTimeSlotChanged] = useState(false);
  const [isDateChanged, setIsDateChanged] = useState(false);
  const [openWarningDialog, setOpenWarningDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaveDisabled, setIsSaveDisabled] = useState(true);
  const [timeRange, setTimeRange] = useState([]);

  const _selectedDate = selectedEvent?.start ?? undefined;

  const getAvailableDateSlotsData = (startDate) => {
    const options = [];
    const numberOfDays = 15;
    const currentDate = new Date(startDate);

    for (let i = 0; i < numberOfDays; i++) {
      const nextDate = new Date(currentDate);
      nextDate.setDate(currentDate.getDate() + i);
      options.push(moment(nextDate).format(DATE_CONFIG.DATE_FORMAT)); // Format the date as a string
    }
    return options;
  };
  const dateOptions = getAvailableDateSlotsData(_selectedDate);
  const fetchTimeSlots = (selectedDate) => {
    //Fetching Time Slot Start
    const selectedService = selectedEvent?.services ?? [];
    if(selectedService.length) {
      const eventTypeId = selectedService[0]?.id;
      const addons = selectedService[0]?.addons;
      const resourceId = selectedEvent?.resourceId;
      const apiPayload = {
        locationId,
        eventTypeId,
        preference: {
          type: "PRACTITIONER",
          value: resourceId
        },
        addons,
        date: moment(selectedDate).format(DATE_CONFIG.YEAR_DATE_FORMAT)
      };
      const timeSlotsData = dispatch(getPractitionersAvailabilities(apiPayload))
      timeSlotsData.then((res) => {
        const practTimeSlots = res?.payload?.result?.filter((practitioner) => {
          return parseInt(practitioner?.employeeId) === parseInt(resourceId)
        })
        const arrPractTimeSlots  = practTimeSlots ?? []
        const timeSlotPrepData = []
        if(selectedEvent && !isDateChanged) {
          timeSlotPrepData.push({ 
            "title": moment(selectedEvent?.start, ["HH:mm"]).format("h:mm A") + " - " + moment(selectedEvent?.end, ["HH:mm"]).format("h:mm A")
          })
        }
        arrPractTimeSlots[0]?.timeSlots?.map((timeSlotObj) => {
          const st = moment(timeSlotObj?.startTime, ["HH:mm"]).format("h:mm A");
          const et = moment(timeSlotObj?.endTime, ["HH:mm"]).format("h:mm A");
          timeSlotPrepData.push({ "title": st + " - " + et });
        });
        setTimeRange(timeSlotPrepData ?? [])
      })
    }
    //Fetching Time Slot End    
  }

  const isSkip = useRef(true);

  useEffect(() => {
    fetchTimeSlots(selectedDate)
  }, [selectedDate])

  useEffect(() => {
    if (isSkip.current) {
      isSkip.current = false;
      return;
    }
    dispatch(getAvailableSlots(selectedEvent?.resourceId))
      .unwrap()
      .then((resp) => {
        if (resp[0]) {
          setAvailableSlots(resp[0].availableSlots);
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
  }, []);

  useEffect(() => {
    if(timeRange?.length === 0) {
      setIsSaveDisabled(true)
    } else {
      (isDateChanged || isTimeSlotChanged) && setIsSaveDisabled(false)
    }
    if(isDateChanged) {
      setTimeSlot(timeRange[0]?.title ?? "NA")
    }
  }, [isDateChanged, isTimeSlotChanged, timeRange])
  

  const handleCheckIn = () => {
    const body = {
      params: {
        isCheckIn: !selectedEvent?.isCheckIn,
        clientId: selectedEvent?.clientId,
        appointmentId: selectedEvent?.eventInstanceId,
        updatedBy: getCachedUser().username?.toLowerCase()
      },
      body: {}
    };
    dispatch(updateCheckIn(body))
      .unwrap()
      .then((resp) => {
        setIsCheckIn(true);
        isAppointmentCheckedIn();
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
  const formValues = {
    date: new Date(selectedEvent?.start),
    timeSlot: selectedEvent?.start + "-" + selectedEvent?.end
  };
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: formValues,
    values: formValues
  });

  const onSubmit = (data) => {
    const reschedulePayload = {
      appointmentId: selectedEvent?.eventInstanceId,
      payload: {
        applyToSeries: false,
        validationOnly: false,
        rescheduledBy: currentUserId,
        appointmentNotes: "Rescheduled",
        event: {
          startDate: moment(data?.date).format(DATE_CONFIG.YEAR_DATE_FORMAT),
          startTime: data?.timeSlot ? convertTime12to24(data?.timeSlot?.split("-")[0]?.trim()) : "",
        }
      }
    };
    
    rescheduleEvent(reschedulePayload);
  };

  const rescheduleEvent = (payload) => {
    dispatch(updateAppointment(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: `${locales[language].UPDATED} ${locales[language].SUCCESSFULLY}`,
            type: "success"
          })
        );
        isAppointmentUpdated();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        onClose();
      });
  };

  const onError = (data) => {};
  const navigate = useNavigate();

  const handleNavigateViewDetails = () => {
    if (isDateChanged || isTimeSlotChanged) {
      setOpenWarningDialog(true);
    } else {
      onClose();
      navigate("/appointment-details", { state: { selectedEvent, showMyCalendar } });
    }
  };

  const getTimeSlotsByDate = (date) => {
    const timeSlots = availableSlots?.find((x) => {
      return moment(x?.date).format(DATE_CONFIG.DATE_FORMAT) === moment(date).format(DATE_CONFIG.DATE_FORMAT);
    });
    return getTimeSlots(timeSlots?.timeSlots);
  };

  const handleClose = () => {
    setOpenWarningDialog(null);
  };

  const handleYesButton = () => {
    navigate("/appointment-details", { state: { selectedEvent, showMyCalendar } });
  };

  const cancelOtherEvent = () => {
    setIsLoading(true);
    const newReqPayload = {
      cancellationReasonId: 11,
      notes: "Other Appointment Cancellation",
      cancelledBy: currentUserId
    };
    const eventInstanceId = selectedEvent?.id;
    const payload = {
      newReqPayload,
      eventInstanceId
    };
    dispatch(cancelEvent(payload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].CANCELLATION_SUCCESSFUL,
            type: "success"
          })
        );
        onClose();
        fetchEvents();
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  };
  return (
    <>
      <Box
        sx={{
          position: "relative",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)",
          borderRadius: "10px",
          padding: "9px 15px 15px 27px",
          backgroundColor: "white",
          "&::before": {
            backgroundColor: "white",
            content: '""',
            display: "block",
            position: "absolute",
            width: 12,
            height: 12,
            top: "50%",
            transform: "translate(-50%, -50%) rotate(45deg)",
            left: "calc(1% - 6px)"
          }
        }}
      >
        <Box sx={CalendarStyles().popOverContent}>
          <Box sx={CalendarStyles().popOverHeader}>
            <Box sx={CalendarStyles().popOverInitials}>
              {getInitials(`${selectedEvent?.firstName} ${selectedEvent?.lastName}`)}
            </Box>
            <Box>
              <Typography component="div" sx={CalendarStyles().popOverHeaderText}>
                {selectedEvent?.otherAppointmentTypeId !== 0
                  ? getOtherAppointment(selectedEvent?.otherAppointmentTypeId)
                  : getFullName(selectedEvent?.firstName, selectedEvent?.lastName)}{" "}
                {selectedEvent?.otherAppointmentTypeId === 0 && (
                  <span style={CalendarStyles().popOverMemberText}>({selectedEvent?.clientType})</span>
                )}
              </Typography>
              {selectedEvent?.otherAppointmentTypeId === 0 && (
                <Typography component="div" sx={CalendarStyles().popOverCustomerIdText}>
                  <span style={CalendarStyles().popOverCustomerIdSpan}>
                    {locales[language].CUSTOMER_ID} {selectedEvent?.externalId}
                  </span>
                </Typography>
              )}
            </Box>
          </Box>
          <Box sx={CalendarStyles().textAlignEnd}>
            <IconButton size="small" sx={CalendarStyles().popOverCloseIcon} aria-label="close">
              <CloseIcon
                sx={CalendarStyles().closeIcon}
                onClick={() => {
                  onClose();
                }}
              />
            </IconButton>
            {selectedEvent?.otherAppointmentTypeId === 0 &&
              (!isCheckIn ? (
                <Typography sx={CalendarStyles().checkInText} onClick={handleCheckIn}>
                  <img src={CheckInIcon} style={CalendarStyles().loginIcon} />
                  {locales[language].CHECK_IN}
                </Typography>
              ) : (
                <Typography sx={CalendarStyles().popOverCheckInText}>
                  <img src={CheckedInIcon} />
                  {locales[language].CHECKED_IN}
                </Typography>
              ))}
          </Box>
        </Box>

        <Divider sx={CalendarStyles().divider}></Divider>

        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2}>
            <Grid item lg={6}>
              <Controller
                control={control}
                name={"date"}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    freeSolo
                    disabled={selectedEvent?.otherAppointmentTypeId !== 0}
                    options={dateOptions}
                    sx={{}}
                    value={selectedDate}
                    onChange={(event, value) => {
                      onChange(value);
                      setIsDateChanged(true);
                      value ? setSelectedDate(value) : setSelectedDate("");
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={locales[language].DATE}
                        variant="outlined"
                        disabled={selectedEvent?.otherAppointmentTypeId !== 0}
                        sx={CalendarStyles().autoCompleteText}
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <InputAdornment position="end">
                              <KeyboardArrowDownIcon />
                            </InputAdornment>
                          ),
                          startAdornment: (
                            <InputAdornment position="start">
                              <img src={CalendarBlueIcon} width={20} />
                            </InputAdornment>
                          )
                        }}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item lg={6}>
              <Controller
                control={control}
                name={"timeSlot"}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    freeSolo
                    disabled={selectedEvent?.otherAppointmentTypeId !== 0}
                    options={timeRange?.map((option) => option.title) ?? []}
                    sx={CalendarStyles().autoCompleteTextFeild}
                    value={timeSlot}
                    onChange={(event, value) => {
                      onChange(value);
                      setIsTimeSlotChanged(true);
                      value ? setTimeSlot(value) : setTimeSlot("");
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={locales[language].TIME_SLOTS}
                        variant="outlined"
                        disabled={selectedEvent?.otherAppointmentTypeId !== 0}
                        sx={CalendarStyles().autoCompleteText}
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <InputAdornment position="end">
                              <KeyboardArrowDownIcon />
                            </InputAdornment>
                          ),
                          startAdornment: (
                            <InputAdornment position="start">
                              <AccessTimeIcon sx={CalendarStyles().timeIcon} />
                            </InputAdornment>
                          )
                        }}
                      />
                    )}
                  />
                )}
              />
            </Grid>
          </Grid>
          <Box sx={CalendarStyles().serviceContainer}>
            <Grid container>
              <Grid item lg={6}>
                {selectedEvent?.otherAppointmentTypeId === 0 && (
                  <>
                    <Typography component="div" sx={CalendarStyles().serviceTitles}>
                      {locales[language].SERVICES}
                    </Typography>

                    <Typography component="div" sx={CalendarStyles().serviceText}>
                      {selectedEvent?.services
                        ? selectedEvent?.services?.map((x) => {
                          if(x.eventInstanceId === selectedEvent.eventInstanceId) {
                            return getFullServiceName({ parentServiceName: x?.parentServiceName, name: x?.name })
                          }
                        })
                        : ""}
                    </Typography>
                  </>
                )}
              </Grid>
              <Grid item lg={6}>
                <Typography component="div" sx={CalendarStyles().serviceTitles}>
                  {locales[language].LOCATION}
                </Typography>
                <Typography component="div" sx={CalendarStyles().serviceText}>
                  {selectedEvent?.locationName || ""}
                </Typography>
              </Grid>
            </Grid>
          </Box>
          <Box sx={CalendarStyles().serviceContainer}>
            {selectedEvent?.otherAppointmentTypeId === 0 && (
              <>
                <Typography component="div" sx={CalendarStyles().serviceTitles}>
                  {locales[language].ADD_ONS}
                </Typography>
                <Typography component="div" sx={{ ...CalendarStyles().serviceText, ...CalendarStyles().textCaptilize }}>
                  {selectedEvent?.services &&
                    selectedEvent?.services?.filter((x) => x.eventInstanceId === selectedEvent.eventInstanceId)[0]
                      ?.addOn?.map((x) => x.name)
                      .join(", ")}
                </Typography>
              </>
            )}
          </Box>
          <Box sx={CalendarStyles().serviceContainer}>
            {selectedEvent?.otherAppointmentTypeId === 0 && (
              <>
                <Typography component="div" sx={CalendarStyles().serviceTitles}>
                  {locales[language].NOTES}
                </Typography>
                <Typography component="div" sx={CalendarStyles().serviceTextNotes}>
                  {selectedEvent?.appointmentNotes?.notes && decryptData(selectedEvent?.appointmentNotes?.notes)}
                </Typography>
              </>
            )}
          </Box>
          <Box sx={CalendarStyles().footerButtons}>
            {selectedEvent?.otherAppointmentTypeId === 0 ? (
              <>
                <Button onClick={handleNavigateViewDetails} sx={CalendarStyles().viewDetails}>
                  {locales[language].VIEW_DETAILS}
                </Button>
                <Button
                  disabled={isSaveDisabled}
                  autoFocus
                  onClick={handleSubmit(onSubmit)}
                  sx={
                    isSaveDisabled
                      ? CalendarStyles().disabledButton
                      : CalendarStyles().saveButton
                  }
                >
                  {locales[language].SAVE}
                </Button>
              </>
            ) : (
              <Button onClick={cancelOtherEvent} sx={CalendarStyles().viewDetails}>
                {isLoading ? <CircularProgress color="inherit" size={16} /> : locales[language].CANCEL_APPOINTMENT}
              </Button>
            )}
          </Box>
        </form>
        {/* Confirm Dialog */}
        <Dialog open={openWarningDialog} onClose={handleClose} sx={CalendarStyles().warningConfirmContainer}>
          <Box sx={CalendarStyles().textAlignEnd}>
            <CloseIcon onClick={handleClose} sx={CalendarStyles().closeIcon}></CloseIcon>
          </Box>
          <Box component="div" sx={CalendarStyles().confirmDialog}>
            <img src={warningIcon} />
            <Box component="div" sx={CalendarStyles().warningTitle}>
              {locales[language].ARE_YOU_SURE}
            </Box>

            <Box component="div" sx={CalendarStyles().warningTextViewDetails}>
              {locales[language].VIEWDETAILS_WARNING}
            </Box>
          </Box>
          <Box sx={{ textAlign: "center", marginTop: "32px" }}>
            <Button onClick={handleClose} sx={CalendarStyles().noButton}>
              {locales[language].NO}
            </Button>
            <Button onClick={() => handleYesButton()} sx={CalendarStyles().yesButton}>
              {locales[language].YES}
            </Button>
          </Box>
        </Dialog>
      </Box>
    </>
  );
}

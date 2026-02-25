import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { DATE_CONFIG, PREFERENCES, TIME_UNITS } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { cancelEvent, updateCheckIn } from "@redux/slices/universalCalendar.slice";
import { convertTime12to24, getFullName, getFullServiceName, getInitials, getSumOfDuration } from "@utils/appointment";
import { getPractitionersAvailabilities, updateAppointment } from "@redux/slices/appointmentSlice";
import { useDispatch, useSelector } from "react-redux";
import EmailSettings from "../../../appointment/components/emailSettings";

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Backdrop from "@components/loader";
import CalendarBlueIcon from "@assets/images/svg/calendar-blue-icon.svg";
import CalendarStyles from "../calendarStyleConstants";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";
import CheckedInIcon from "@assets/images/svg/checked-in-icon.svg";
import CloseIcon from "@mui/icons-material/Close";
import ConfirmationDialog from "./confirmationDialog";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { first as _first } from "lodash";
import { convertDateToAMPM, getDateFormatByCountry } from "@utils/date";
import { decryptData, getSelectedCountryCode } from "@utils/common";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
function AppointmentPopover({
  selectedEvent,
  onClose,
  isAppointmentUpdated,
  isAppointmentCheckedIn,
  fetchEvents,
  currentUserId,
  showMyCalendar,
  calendarView,
  filters,
  selectedFilter
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const [timeSlot, setTimeSlot] = useState(
    `${convertDateToAMPM(new Date(selectedEvent?.start))} - ${convertDateToAMPM(new Date(selectedEvent?.end))}`
  );
  const [isCheckIn, setIsCheckIn] = useState(selectedEvent?.isCheckedIn);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const [showTimeRangeErrorMessage, setShowTimeRangeErrorMessage] = useState(false);
  const [selectedDate, setSelectedDate] = useState(moment(Date(selectedEvent?.start)).format(dateFormat));
  const [isTimeSlotChanged, setIsTimeSlotChanged] = useState(false);
  const [isDateChanged, setIsDateChanged] = useState(false);
  const [openWarningDialog, setOpenWarningDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaveDisabled, setIsSaveDisabled] = useState(true);
  const [timeRange, setTimeRange] = useState([]);
  const totalDateCount = 14;
  const [emailSettingValues, setEmailSettingValues] = useState({
    sendConfirmation: selectedEvent?.sendConfirmation ?? true,
    sendReminder: selectedEvent?.sendReminder ?? true,
  });
  const isPaidAppointment = selectedEvent?.isPaid || selectedEvent?.isCardCharged;
  const handleEmailSettingChange = (emailSettingName, value) => {
    setEmailSettingValues((prevState) => ({
      ...prevState,
      [emailSettingName]: value,
    }));
  };

  const _selectedDate = selectedEvent?.start ?? undefined;

  const getDatesRange = (startDate, endDate) => {
    const dates = [];
    const currentDate = moment();

    // Check if today is within 7 days before the start date
    if (startDate.isBefore(currentDate) || startDate.isSame(currentDate)) {
      startDate = currentDate; // Start from today
    }

    for (let i = 0; i <= totalDateCount; i++) {
      const date = startDate.clone().add(i, "days");

      dates.push(date.format(dateFormat));
    }

    return dates;
  };
  const getAvailableDateSlotsData = (startDate) => {
    const xDate = moment(startDate);
    const sevenDaysBeforeX = xDate.clone().subtract(totalDateCount / 2, "days");
    const sevenDaysAfterX = xDate.clone().add(totalDateCount / 2, "days");
    return getDatesRange(sevenDaysBeforeX, sevenDaysAfterX);
  };
  const dateOptions = getAvailableDateSlotsData(_selectedDate);
  const fetchTimeSlots = (selectedDate) => {
    // Fetching Time Slot Start
    const selectedService = selectedEvent?.services ?? [];
    if (selectedService.length) {
      const eventTypeId = selectedEvent?.services?.find(
        (item) => item.eventInstanceId === selectedEvent?.eventInstanceId
      )?.id;

      const addons = _first(selectedService)?.addOn?.map((addon) => addon.id);
      const resourceId = selectedEvent?.resourceId;
      const apiPayload = {
        locationId: selectedEvent?.locationId,
        eventTypeId,
        eventInstanceId: selectedEvent?.eventInstanceId,
        preference: {
          type: PREFERENCES.PRACTITIONER,
          value: resourceId
        },
        addons,
        date: moment(selectedDate, dateFormat).format(DATE_CONFIG.YEAR_DATE_FORMAT)
      };
      dispatch(getPractitionersAvailabilities(apiPayload)).then((res) => {
        const practTimeSlots = res?.payload?.result?.filter((practitioner) => {
          return parseInt(practitioner?.employeeId) === parseInt(resourceId);
        });
        const arrPractTimeSlots = practTimeSlots ?? [];
        const timeSlotPrepData = [];
        if (selectedEvent && !isDateChanged) {
          timeSlotPrepData.push({
            title: convertDateToAMPM(selectedEvent?.start) + " - " + convertDateToAMPM(selectedEvent?.end)
          });
        }
        _first(arrPractTimeSlots)?.timeSlots?.map((timeSlotObj) => {
          const st = convertDateToAMPM(timeSlotObj?.startTime);
          const et = convertDateToAMPM(timeSlotObj?.endTime);
          const title = st + " - " + et;
          if (timeSlotPrepData?.length ? timeSlotPrepData.find((e) => e.title !== title) : true) {
            timeSlotPrepData.push({ title });
          }
        });
        setTimeRange(timeSlotPrepData ?? []);
        if (timeSlotPrepData?.length === 0) {
          setShowTimeRangeErrorMessage(true);
        } else {
          setShowTimeRangeErrorMessage(false);
        }
      });
    }
    // Fetching Time Slot End
  };
  useEffect(() => {
    fetchTimeSlots(selectedDate);
  }, [selectedDate]);
  useEffect(() => {
    if (!timeRange?.length) {
      setIsSaveDisabled(true);
    } else {
      (isDateChanged || isTimeSlotChanged) && setIsSaveDisabled(false);
    }
    if (isDateChanged && !isTimeSlotChanged && timeRange?.length) {
      setTimeSlot(_first(timeRange)?.title ?? "NA");
    }
  }, [isDateChanged, isTimeSlotChanged, timeRange]);

  const handleCheckIn = () => {
    const body = {
      params: {
        isCheckIn: !isCheckIn,
        clientId: selectedEvent?.clientId,
        appointmentId: selectedEvent?.eventInstanceId,
        updatedBy: getCachedUser().username?.toLowerCase()
      },
      body: {}
    };
    dispatch(updateCheckIn(body))
      .unwrap()
      .then((resp) => {
        if (resp) {
          setIsCheckIn(!isCheckIn);
          isAppointmentCheckedIn();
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
  const formValues = {
    date: new Date(selectedEvent?.start),
    timeSlot: selectedEvent?.start + "-" + selectedEvent?.end
  };
  const { handleSubmit, control } = useForm({
    defaultValues: formValues,
    values: formValues
  });
  const isDisableReschedule = () => {
    const yesterdayDateTime = moment().subtract(1, "days");
    const date = moment(selectedDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    const startTime = timeSlot ? convertTime12to24(_first(timeSlot?.split("-"))?.trim()) : "";
    const momentDate = timeSlot ? moment(`${date} ${startTime}:00`, "YYYY-MM-DD HH:mm:ss") : moment(date);

    console.log(momentDate.isSameOrBefore(yesterdayDateTime), { isSaveDisabled });
    return momentDate.isSameOrBefore(yesterdayDateTime) || isSaveDisabled;
  };
  const onSubmit = () => {
    const reschedulePayload = {
      appointmentId: selectedEvent?.eventInstanceId,
      payload: {
        applyToSeries: false,
        validationOnly: false,
        isRebookEvent: selectedEvent?.isRebookEvent || false,
        rescheduledBy: currentUserId,
        event: {
          startDate: moment(selectedDate, dateFormat).format(DATE_CONFIG.YEAR_DATE_FORMAT),
          startTime: timeSlot ? convertTime12to24(_first(timeSlot?.split("-"))?.trim()) : ""
        },
        sendConfirmation: emailSettingValues?.sendConfirmation,
        sendReminder: emailSettingValues?.sendReminder
      }
    };
    rescheduleEvent(reschedulePayload);
  };

  const rescheduleEvent = (payload) => {
    setIsLoading(true);
    dispatch(updateAppointment(payload))
      .unwrap()
      .then(() => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: `${locales[language].UPDATED} ${locales[language].SUCCESSFULLY}`,
            type: "success"
          })
        );
        isAppointmentUpdated(payload?.payload?.event?.startDate);
      })
      .catch((err) => {
        setIsLoading(false);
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

  const navigate = useNavigate();
  const handleNavigateViewDetails = () => {
    if (isDateChanged || isTimeSlotChanged) {
      setOpenWarningDialog(true);
    } else {
      onClose();
      navigate("/appointment-details", {
        state: { selectedEvent, showMyCalendar, calendarView, filters, selectedFilter }
      });
    }
  };

  const handleClose = () => {
    setOpenWarningDialog(null);
  };

  const handleYesButton = () => {
    navigate("/appointment-details", {
      state: { selectedEvent, showMyCalendar, calendarView, filters, selectedFilter }
    });
  };

  const cancelOtherEvent = () => {
    setIsLoading(true);
    const newReqPayload = {
      cancellationReasonId: 11,
      notes: "Other Appointment Cancellation",
      cancelledBy: currentUserId
    };
    const eventInstanceId = selectedEvent?.eventInstanceId;
    const payload = {
      newReqPayload,
      eventInstanceId
    };
    dispatch(cancelEvent(payload))
      .unwrap()
      .then(() => {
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
  const serviceWithAddOns = _first(
    selectedEvent?.services?.filter((x) => x.eventInstanceId === selectedEvent.eventInstanceId)
  )?.addOn;

  return (
    <Box
      sx={{
        position: "relative",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)",

        borderRadius: "10px",
        padding: "9px 15px 15px 27px",
        backgroundColor: "white",
        maxWidth: "442px"
      }}
    >
      <Backdrop open={isLoading} />
      <Box sx={CalendarStyles().popOverContent}>
        <Box sx={CalendarStyles().popOverHeader}>
          <Box sx={CalendarStyles().popOverInitials}>
            {getInitials(
              selectedEvent?.otherAppointmentName || `${selectedEvent?.firstName} ${selectedEvent?.lastName}`
            )}
          </Box>
          <Box>
            <Typography component="div" sx={CalendarStyles().popOverHeaderText}>
              {selectedEvent?.otherAppointmentTypeId !== 0
                ? selectedEvent?.otherAppointmentName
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
              <Typography sx={CalendarStyles().popOverCheckInText} onClick={handleCheckIn}>
                <img src={CheckedInIcon} />
                {locales[language].CHECKED_IN}
              </Typography>
            ))}
        </Box>
      </Box>

      <Divider sx={CalendarStyles().divider}></Divider>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item lg={6}>
            <Controller
              control={control}
              name={"date"}
              render={({ field: { onChange } }) => (
                <Autocomplete
                  freeSolo
                  disabled={isCheckIn ? true : selectedEvent?.otherAppointmentTypeId !== 0 || isPaidAppointment}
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
                      disabled={isCheckIn || selectedEvent?.otherAppointmentTypeId !== 0 || isPaidAppointment}
                      sx={isCheckIn || isPaidAppointment ? CalendarStyles().autoCompleteTextDisabled : CalendarStyles().autoCompleteText}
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
              render={({ field: { onChange } }) => (
                <Autocomplete
                  freeSolo
                  disabled={isCheckIn || selectedEvent?.otherAppointmentTypeId !== 0 || isPaidAppointment}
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
                      disabled={isCheckIn || selectedEvent?.otherAppointmentTypeId !== 0 || isPaidAppointment}
                      sx={isCheckIn || isPaidAppointment ? CalendarStyles().autoCompleteTextDisabled : CalendarStyles().autoCompleteText}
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
        {showTimeRangeErrorMessage && (
          <Box sx={CalendarStyles().errorMessage}> {locales[language].NO_TIMESLOTS_ERRO_MSG}</Box>
        )}
        <Box sx={CalendarStyles().serviceContainer}>
          <Grid container>
            {selectedEvent?.otherAppointmentTypeId === 0 && (
              <Grid item lg={6}>
                <>
                  <Typography component="div" sx={CalendarStyles().serviceTitles}>
                    {locales[language].SERVICES}
                  </Typography>

                  <Typography component="div" sx={CalendarStyles().serviceTextWithWidth}>
                    {selectedEvent?.services
                      ? selectedEvent?.services?.map((x) => {
                          if (x.eventInstanceId === selectedEvent.eventInstanceId) {
                            return getFullServiceName({ parentServiceName: x?.parentServiceName, name: x?.name });
                          }
                        })
                      : ""}
                  </Typography>
                </>
              </Grid>
            )}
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
                {selectedEvent?.services?.length &&
                  _first(selectedEvent?.services?.filter((x) => x.eventInstanceId === selectedEvent.eventInstanceId))
                    ?.addOn?.map((x) => x.name)
                    .join(", ")}
              </Typography>
            </>
          )}
        </Box>
        <Box sx={CalendarStyles().serviceContainer}>
          <Grid container>
            {selectedEvent?.otherAppointmentTypeId === 0 && (
              <>
                <Grid item lg={4}>
                  <Typography component="div" sx={CalendarStyles().serviceTitles}>
                    {locales[language].DURATION}
                  </Typography>

                  <Typography component="div" sx={CalendarStyles().serviceText}>
                    {selectedEvent?.services
                      ? selectedEvent?.services?.map((x) => {
                          if (x.eventInstanceId === selectedEvent.eventInstanceId) {
                            return x?.totalDuration - x?.cleanupTime || 0;
                          }
                        })
                      : "0"}{" "}
                    {TIME_UNITS.MIN}
                  </Typography>
                </Grid>

                <Grid item lg={4}>
                  <Typography component="div" sx={CalendarStyles().serviceTitles}>
                    {locales[language].CLEANUP_TIME}
                  </Typography>
                  <Typography component="div" sx={CalendarStyles().serviceText}>
                    {selectedEvent?.services
                      ? selectedEvent?.services?.map((x) => {
                          if (x.eventInstanceId === selectedEvent.eventInstanceId) {
                            return x?.cleanupTime;
                          }
                        })
                      : "0"}{" "}
                    {TIME_UNITS.MIN}
                  </Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography component="div" sx={CalendarStyles().serviceTitles}>
                    {locales[language].ADD_ON_DURATIONS}
                  </Typography>
                  <Typography component="div" sx={CalendarStyles().serviceText}>
                    {selectedEvent?.services?.length && serviceWithAddOns?.length > 0
                      ? getSumOfDuration(serviceWithAddOns)
                      : 0}{" "}
                    {TIME_UNITS.MIN}
                  </Typography>
                </Grid>
              </>
            )}
          </Grid>
        </Box>
        <Box sx={CalendarStyles().serviceContainer}>
          <EmailSettings onChange={handleEmailSettingChange} isQuickReschedule={true} defaultValues={emailSettingValues}/>
        </Box>
        <Box sx={CalendarStyles().serviceContainer}>
          {selectedEvent?.otherAppointmentTypeId === 0 && (
            <>
              <Typography component="div" sx={CalendarStyles().serviceTitles}>
                {locales[language].NOTES}
              </Typography>
              <Typography component="div" sx={CalendarStyles().serviceTextNotes}>
                {selectedEvent?.appointmentNotes && decryptData(selectedEvent?.appointmentNotes)}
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
                disabled={isDisableReschedule() || isPaidAppointment}
                autoFocus
                onClick={handleSubmit(onSubmit)}
                sx={isDisableReschedule() ? CalendarStyles().disabledButton : CalendarStyles().saveButton}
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
      <ConfirmationDialog
        handleClose={handleClose}
        handleYesButton={handleYesButton}
        openWarningDialog={openWarningDialog}
        language={language}
      />
    </Box>
  );
}
AppointmentPopover.propTypes = {
  selectedEvent: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  isAppointmentUpdated: PropTypes.func.isRequired,
  isAppointmentCheckedIn: PropTypes.func.isRequired,
  fetchEvents: PropTypes.func.isRequired,
  currentUserId: PropTypes.string.isRequired,
  showMyCalendar: PropTypes.bool.isRequired,
  calendarView: PropTypes.string.isRequired,
  filters: PropTypes.object.isRequired,
  selectedFilter: PropTypes.object
};
export default AppointmentPopover;

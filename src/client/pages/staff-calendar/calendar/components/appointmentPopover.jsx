import React, { useState, useEffect } from "react";

import {
  Box,
  Grid,
  Typography,
  Button,
  IconButton,
  Divider,
  TextField,
  Autocomplete,
  InputAdornment
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckedInIcon from "@assets/images/svg/checked-in-icon.svg";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";
import popoverBgImage from "@assets/images/appointment-details-popup.png";
import { locales } from "@translations";
import { DATE_CONFIG } from "@config/app-config";
import { getTimeSlots, getInitials, getFullName } from "@utils/appointment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import CalendarStyles from "../calendarStyleConstants";
import { getAvailableSlots, updateCheckIn } from "@redux/slices/universalCalendar.slice";
import { showSnackBar } from "@redux/slices/global";
import { getCachedUser } from "@config/msal-auth";
import { first as _first } from "lodash";

export default function AppointmentPopover({ selectedEvent, onClose }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const [isCheckIn, setIsCheckIn] = useState(selectedEvent?.isCheckedIn);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState(moment(selectedEvent.date).format(DATE_CONFIG.DATE_FORMAR_SLASH));
  const [availableSlots, setAvailableSlots] = useState([]);
  const [timeSlot, setTimeSlot] = useState(
    `${moment(new Date(selectedEvent.start)).format(DATE_CONFIG.TIME_FORMAT)}- ${moment(
      new Date(selectedEvent.end)
    ).format(DATE_CONFIG.TIME_FORMAT)}`
  );
  useEffect(() => {
    return () => {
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
    };
  }, []);

  const handleCheckIn = () => {
    const body = {
      params: {
        isCheckIn: !selectedEvent?.isCheckIn,
        clientId: selectedEvent?.customerId,
        appointmentId: selectedEvent?.id,
        updatedBy: getCachedUser().username?.toLowerCase()
      },
      body: {}
    };
    dispatch(updateCheckIn(body))
      .unwrap()
      .then((resp) => {
        setIsCheckIn(true);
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
    date: new Date(selectedEvent.start),
    time: selectedEvent.start + selectedEvent.end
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

  const onSubmit = (data) => {};

  const onError = (data) => {};
  const navigate = useNavigate();

  const handleNavigateViewDetails = () => {
    onClose();
    navigate("/appointment-details", { state: { selectedEvent } });
  };

  const getAvailableDateSlots = (slots) => {
    const dateSlots = slots?.map((x) => moment(x.date).format(DATE_CONFIG.DATE_FORMAR_SLASH));
    return [...new Set(dateSlots)];
  };
  const getTimeSlotsByDate = (date) => {
    const timeSlots = availableSlots?.find((x) => {
      return moment(x?.date).format(DATE_CONFIG.YEAR_DATE_FORMAT) === moment(date).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    });
    return getTimeSlots(timeSlots);
  };
  return (
    <>
      <Box
        sx={{
          padding: "18px",
          maxWidth: "428px",
          backgroundImage: `url(${popoverBgImage})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "436px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)",
          borderRadius: "10px"
        }}
      >
        <Box sx={CalendarStyles().popOverContent}>
          <Box sx={CalendarStyles().popOverHeader}>
            <Box sx={CalendarStyles().popOverInitials}>
              {getInitials(`${selectedEvent?.clientFirstName} ${selectedEvent?.clientLastName}`)}
            </Box>
            <Box>
              <Typography component="div" sx={CalendarStyles().popOverHeaderText}>
                {getFullName(selectedEvent?.clientFirstName, selectedEvent?.clientLastName)}{" "}
                <span style={CalendarStyles().popOverMemberText}>({selectedEvent?.clientType})</span>
              </Typography>
              <Typography component="div" sx={CalendarStyles().popOverCustomerIdText}>
                <span style={CalendarStyles().popOverCustomerIdSpan}>
                  {locales[language].CUSTOMER_ID} ({selectedEvent?.customerId})
                </span>
              </Typography>
            </Box>
          </Box>
          <Box sx={CalendarStyles().textAlignEnd}>
            <IconButton size="small" sx={{}} aria-label="close">
              <CloseIcon sx={CalendarStyles().closeIcon} fontSize="small" onClick={onClose} />
            </IconButton>
            {!isCheckIn ? (
              <Typography sx={CalendarStyles().checkInText} onClick={handleCheckIn}>
                <img src={CheckInIcon} style={CalendarStyles().loginIcon} />
                {locales[language].CHECK_IN}
              </Typography>
            ) : (
              <Typography sx={CalendarStyles().popOverCheckInText}>
                <img src={CheckedInIcon} />
                {locales[language].CHECKED_IN}
              </Typography>
            )}
          </Box>
        </Box>

        <Divider sx={CalendarStyles().divider}></Divider>

        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2}>
            <Grid item lg={6}>
              <Autocomplete
                freeSolo
                options={getAvailableDateSlots(availableSlots)}
                sx={{}}
                value={selectedDate}
                onChange={(event, value) => {
                  value ? setSelectedDate(value) : setSelectedDate("");
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={locales[language].DATE}
                    variant="outlined"
                    sx={CalendarStyles().autoCompleteText}
                  />
                )}
              />
            </Grid>
            <Grid item lg={6}>
              <Autocomplete
                freeSolo
                options={getTimeSlotsByDate(selectedDate)}
                sx={{}}
                value={timeSlot}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={locales[language].TIME_SLOTS}
                    variant="outlined"
                    sx={CalendarStyles().autoCompleteText}
                  />
                )}
              />
            </Grid>
          </Grid>
          <Box sx={CalendarStyles().serviceContainer}>
            <Typography component="div" sx={CalendarStyles().serviceText}>
              {locales[language].SERVICES}
            </Typography>
            <Typography component="div" sx={CalendarStyles().serviceTitles}>
              {selectedEvent?.services ? selectedEvent?.services.map((x) => x?.name) : ""}
            </Typography>
          </Box>
          <Box sx={CalendarStyles().serviceContainer}>
            <Typography component="div" sx={CalendarStyles().serviceText}>
              {locales[language].ADD_ONS}
            </Typography>
            <Typography component="div" sx={CalendarStyles().serviceTitles}>
            {selectedEvent?.services &&
                _first(selectedEvent?.services)
                  .addOn?.map((x) => x.name)
                  .join(", ")}
            </Typography>
          </Box>
          <Box sx={CalendarStyles().serviceContainer}>
            <Typography component="div" sx={CalendarStyles().serviceText}>
              {locales[language].NOTES}
            </Typography>
            <Typography component="div" sx={CalendarStyles().serviceTitles}>
            {selectedEvent?.appointmentNotes && selectedEvent?.appointmentNotes?.notes}
            </Typography>
          </Box>
          <Box sx={CalendarStyles().footerButtons}>
            <Button onClick={handleNavigateViewDetails} sx={CalendarStyles().viewDetails}>
              {locales[language].VIEW_DETAILS}
            </Button>
            <Button disabled="true" autoFocus onClick={{}} sx={CalendarStyles().saveButton}>
              {locales[language].SAVE}
            </Button>
          </Box>
        </form>
      </Box>
    </>
  );
}

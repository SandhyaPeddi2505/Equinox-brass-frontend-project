import React, { useState } from "react";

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
import LoginIcon from "@mui/icons-material/Login";
import { locales } from "@translations";
import { DATE_CONFIG } from "@config/app-config";
import { getTimeSlots, getInitials, getFullName } from "@utils/appointment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import CalendarStyles from "../calendarStyleConstants";

export default function AppointmentPopover({ selectedEvent, onClose }) {
  console.log(selectedEvent)
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [selectedDate, setSelectedDate] = useState(moment(selectedEvent.date).format(DATE_CONFIG.DATE_FORMAR_SLASH));

  const [timeSlot, setTimeSlot] = useState(
    `${moment(new Date(selectedEvent.start)).format(DATE_CONFIG.TIME_FORMAT)}- ${moment(
      new Date(selectedEvent.end)
    ).format(DATE_CONFIG.TIME_FORMAT)}`
  );

  const formValues = {
    date: new Date(selectedEvent.start),
    time: selectedEvent.start + selectedEvent.end,
  };
  const timeSlots = [];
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
    navigate("/appointment-details", { state: { selectedEvent } });
  };

  const availableSlots = [
    {
      date: "2023-07-03",
      timeSlots: [
        {
          startTime: "08:00 AM",
          endTime: "08:30 AM"
        },
        {
          startTime: "09:00 AM",
          endTime: "09:30 AM"
        }
      ]
    },
    {
      date: "2023-07-03",
      _timeSlots: [
        {
          startTime: "00:00 AM",
          endTime: "00:30 AM"
        },
        {
          startTime: "01:00 AM",
          endTime: "02:30 AM"
        }
      ]
    }
  ];

  const getAvailableDateSlots = (slots) => {
    const dateSlots = slots?.map((x) => moment(x.date).format(DATE_CONFIG.DATE_FORMAR_SLASH));
    return [...new Set(dateSlots)];
  };
  const getTimeSlotsByDate = (date) => {
    const timeSlots = availableSlots?.find((x) => {
      console.log(new Date(x.date));
      console.log(new Date(date));

      return new Date(x?.date) === new Date(date);
    })?.timeSlots;
    console.log(timeSlots, "Time Slots");
    return getTimeSlots(timeSlots);
  }
  return (
    <>
      <Box sx={CalendarStyles().popOverContainer}>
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
            <Typography component="div" sx={{}}>
              <IconButton size="small" aria-label="checkIn" sx={CalendarStyles().loginIcon}>
                <LoginIcon fontSize="small" />
              </IconButton>
              <span style={CalendarStyles().popOverCheckInText}>{locales[language].CHECK_IN}</span>
            </Typography>
          </Box>
        </Box>

        <Divider sx={CalendarStyles().divider}></Divider>

        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2}>
            <Grid item lg={6}>
              {/* <Controller
                name="Date"
                control={control}
                render={({ field: { value, ...rest } }) => (
                  <DatePicker
                    value={moment(value)}
                    name={"date"}
                    sx={CalendarStyles().datePicker}
                    label={locales[language].DATE}
                    {...rest}
                    error={!!errors.date}
                    onChange={(newValue) => {}}
                    helperText={errors.date ? errors.dob.message : null}
                  />
                )}
              /> */}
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
              {selectedEvent?.services.map((x) => x.adons)?.join(", ")}
            </Typography>
          </Box>
          <Box sx={CalendarStyles().serviceContainer}>
            <Typography component="div" sx={CalendarStyles().serviceText}>
              {locales[language].NOTES}
            </Typography>
            <Typography component="div" sx={CalendarStyles().serviceTitles}>
              {selectedEvent?.services?.notes}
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

import React, { useMemo, useState, useCallback, lazy, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import { DATE_CONFIG, dayOfWeek } from "@config/app-config";
import { Divider, Button, Box, Typography } from "@mui/material";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import Popover from "@mui/material/Popover";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { standardAvailabilityList } from "@redux/slices/standardAvailability.slice.js";
import { getDayNameFromDate, getMilitaryTime, getDateTime, convertTimeTo24Hour } from "@utils/date";
import ConfirmDialog from "@components/dialog/confirmDialog";
import map from "lodash.map";
import flatten from "lodash.flatten";
import "./react-big-calendar-practitioner.scss";
import { locales } from "@translations";
import { styleData } from "../../../../practitionerStyles";
import { deleteAvailability } from "@redux/slices/standardAvailability.slice";
import purpleBullet from "@assets/images/svg/purple-bullet.svg";
import greyBullet from "@assets/images/svg/grey-bullet.svg";
import cancelAppointmentIcon from "@assets/images/svg/exclaimation-icon.svg";
import DeleteAction from "@assets/images/svg/delete-icon-black.svg";
import EditAction from "@assets/images/svg/editAction.svg";
import AllLocationsIcon from "@assets/images/svg/all-locations-pin-icon.svg";
import Backdrop from "@components/loader";
import { getCountryCodeByLocationId } from "@utils/common";
import { convertTimeToAMPM } from "@utils/countDownTimer";

const localizer = momentLocalizer(moment);
const DragAndDropCalendar = withDragAndDrop(Calendar);

const CreateAvailabilityDialog = lazy(() => import("./dialog/createAvailabilityDialog"));
const UpdateAvailabilityDialog = lazy(() => import("./dialog/updateAvailabilityDialog"));

const StandardAvaliablity = ({ locationId: selectedLocationId, employeeId, timezone }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [eventDetails, setevent] = useState([]);
  const [state, setstate] = useState([]);
  const [isOpen, setOpen] = useState(false);
  const [workingHoursId, setWorkingHoursId] = useState("");
  const [isUpdateOpen, setUpdateOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState("");
  const dispatch = useDispatch();
  const [isPopOver, setIsPopOver] = React.useState(null);
  const [showAllLocations, setShowAllLocations] = useState(true);
  const [allLocationRecords, setAllLocationsRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [locationName, setLocationName] = useState("");
  const [slotDate, setSlotDate] = useState("");
  const [updateView, setUpdateView] = useState(false);
  const countryCode = getCountryCodeByLocationId(selectedLocationId);

  useEffect(() => {
    setIsLoading(true);
    dispatch(standardAvailabilityList({ employeeId }))
      .unwrap()
      .then((resp) => {
        setAllLocationsRecords(resp);
        const scheduledData = getScheduleSlotsByLocations(resp, selectedLocationId);
        setevent(scheduledData);
        setIsLoading(false);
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
  }, [updateView]);

  const getDateByDay = (day) => {
    switch (day.toLowerCase()) {
      case dayOfWeek.SUNDAY.toLowerCase():
        return "2023-05-07";
      case dayOfWeek.MONDAY.toLowerCase():
        return "2023-05-08";
      case dayOfWeek.TUESDAY.toLowerCase():
        return "2023-05-09";
      case dayOfWeek.WEDNESDAY.toLowerCase():
        return "2023-05-10";
      case dayOfWeek.THRUSDAY.toLowerCase():
        return "2023-05-11";
      case dayOfWeek.FRIDAY.toLowerCase():
        return "2023-05-12";
      case dayOfWeek.SATURDAY.toLowerCase():
        return "2023-05-13";
    }
  };

  const getScheduleSlotsByLocations = (standardAvaliabilityRecords, locationId) => {
    if (locationId && standardAvailabilityList) {
      const currentLocationDetails = standardAvaliabilityRecords?.empWorkingHours?.find(
        (x) => parseInt(x.locationId) === parseInt(locationId)
      );
      const tempData = [];
      setWorkingHoursId(currentLocationDetails?.id);
      const locationName = currentLocationDetails?.locationName ? currentLocationDetails?.locationName : "";
      const scheduledData = map(currentLocationDetails?.avalabilities, (availability, key) => {
        const availabilityDate = moment(getDateByDay(availability?.dayOfWeek)).format(DATE_CONFIG.FORMAT);
        return map(availability?.timeSlots, (timeSlots, key) => {
          const dateWitStartTime = availabilityDate + " " + timeSlots.startTime;
          const dateWitEndTime = availabilityDate + " " + timeSlots.endTime;
          tempData.push({
            id: 0,
            title: locationName,
            start: new Date(dateWitStartTime),
            end: new Date(dateWitEndTime),
            locationId
          });
        })[0];
      });
      return tempData;
    }
  };

  const getScheduleSlotsAllLocations = (standardAvaliabilityRecords) => {
    const tempData = [];
    const scheduledData = map(standardAvaliabilityRecords.empWorkingHours, (record, key) => {
      const locationName = record.locationName ? record.locationName : ""; // temporary purpose
      const locationId = record.locationId;
      setWorkingHoursId(record.id);
      return map(record.avalabilities, (availability, key) => {
        const availabilityDate = moment(getDateByDay(availability?.dayOfWeek)).format(DATE_CONFIG.FORMAT);
        return map(availability.timeSlots, (timeSlots, key) => {
          const dateWitStartTime = availabilityDate + " " + timeSlots.startTime;
          const dateWitEndTime = availabilityDate + " " + timeSlots.endTime;
          tempData.push({
            id: 0,
            title: locationName,
            start: new Date(dateWitStartTime),
            end: new Date(dateWitEndTime),
            locationId
          });
        })[0];
      });
    });
    setevent(flatten(tempData));
  };
  const { views, formats } = useMemo(
    () => ({
      views: {
        week: true,
        date: false
      },
      formats: {
        // the 'date' on each day cell of the 'month' view
        dateFormat: "D",
        // the day of the week header in the 'month' view
        // weekdayFormat: (date, culture, localizer) => localizer.format(date, "dddd", culture),
        // the day header in the 'week' and 'day' (Time Grid) views
        dayFormat: (date, culture, localizer) => localizer.format(date, "dddd", culture),
        // the time in the gutter in the Time Grid views
        timeGutterFormat: (date, culture, localizer) => localizer.format(date, countryCode === 'UK' ? 'HH:mm' : 'h A', culture)
      }
    }),
    []
  );
  const defaultDate = useMemo(() => new Date(2023, 4, 7), []);
  const handleDialogCreateOpen = () => {
    setOpen(!isOpen);
    setUpdateView(!updateView);
  };
  const handleDialogUpdateOpen = () => {
    setUpdateOpen(!isUpdateOpen);
    setUpdateView(!updateView);
    handleClose();
  };
  const handleDialogDeleteOpen = () => {
    setDeleteOpen(!isDeleteOpen);
    setUpdateView(!updateView);
    handleClose();
  };
  // const onEventDrop = ({ event, start, end }) => {}; // this event we will be used for drag and drop
  const handleSelectSlot = useCallback(
    ({ start, end }) => {
      setSelectedDay(getDayNameFromDate(new Date(start)));
      handleDialogCreateOpen();
    },
    [state]
  );

  const handleClose = () => {
    setIsPopOver(null);
  };
  const open = Boolean(isPopOver);
  const popOverId = open ? "simple-popover" : undefined;
  const handleSelectedEvent = (event, e) => {
    const { id, title, start, end, desc } = event;
    setStartTime(getMilitaryTime(start));
    setEndTime(getMilitaryTime(end));
    setSlotDate(getDateTime(start, false));
    setLocationName(title);
    if (selectedLocationId === event.locationId) setIsPopOver(e.target);
  };
  const resizeEvent = useCallback(
    ({ event, start, end }) => {
      const existing = eventDetails.find((ev) => ev.id === event.id) ?? {};
      const filtered = eventDetails.filter((ev) => ev.id !== event.id);
    },
    [eventDetails]
  );

  const handleSlotVisibility = (data) => {
    setShowAllLocations(!showAllLocations);
    if (showAllLocations) {
      getScheduleSlotsAllLocations(allLocationRecords);
    } else {
      const scheduledData = getScheduleSlotsByLocations(allLocationRecords, selectedLocationId);
      setevent(scheduledData);
    }
  };
  const handleDelete = (prefID) => {
    const data = {
      queryParams: {
        userId: employeeId,
        locationId: selectedLocationId,
        slotDate: moment(slotDate).format(DATE_CONFIG.DATE_DAY_FORMAT)
      },
      body: {
        startTime,
        endTime
      }
    };
    dispatch(deleteAvailability(data))
      .then((resp) => {
        const errMsg = resp?.error?.message;
        dispatch(
          showSnackBar({
            open: true,
            message:
              errMsg ||
              locales[language].AVAILABILITY.concat(
                " ",
                locales[language].DELETED,
                " ",
                locales[language].SUCCESSFULLY
              ),
            type: errMsg ? "error" : "success"
          })
        );
        handleDialogDeleteOpen(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        handleDialogDeleteOpen(false);
      });
  };
  const eventStyleGetter = (event, start, end, isSelected) => {
    let backgroundColor = "#BAAAEC";
    let color = "#232429";

    if (parseInt(event?.locationId) !== parseInt(selectedLocationId)) {
      backgroundColor = "#F0F0F0";
      color = "rgba(132, 133, 143, 0.8)";
    }
    const style = {
      backgroundColor,
      color,
      border: "0px",
      display: "block",
      borderRadius: "4px",
      fontWeight: "600",
      fontSize: "10px",
      padding: "10px 8px"
    };
    return {
      style
    };
  };

  const CustomEvent = ({ event }) => {
    const startTime = countryCode === 'UK' ? convertTimeTo24Hour(moment(event?.start).format('HH:mm')) : convertTimeToAMPM(moment(event?.start).format('HH:mm'));
    const endTime = countryCode === 'UK' ? convertTimeTo24Hour(moment(event?.end).format('HH:mm')) : convertTimeToAMPM(moment(event?.end).format('HH:mm'));
    return (
    <Box>
      <Typography sx={styleData.eventDurationTest}>
        {startTime} - {endTime}
      </Typography>
      <Typography sx={styleData.eventDurationTest}>
        {event.title}
      </Typography>
    </Box>
    );
  }

  return !isLoading ? (
    <div className="standardAvailability">
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "12px"
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          <Typography
            sx={{
              fontWeight: "400",
              fontSize: "12px",
              color: (theme) => theme.palette.header.groupText,
              marginRight: "24px",
              alignSelf: "center"
            }}
          >
            <img src={purpleBullet} style={{ marginRight: "8px", marginBottom: "-3px" }} />
            {locales[language].CURRENT_LOCATION}
          </Typography>
          <Typography
            sx={{
              fontWeight: "400",
              fontSize: "12px",
              color: (theme) => theme.palette.header.groupText,
              alignSelf: "center"
            }}
          >
            <img src={greyBullet} style={{ marginRight: "8px", marginBottom: "-3px" }} />
            {locales[language].DIFFERENT_LOCATION}
          </Typography>
        </Box>
        <Button
          type="submit"
          sx={{
            backgroundColor: (theme) => theme.palette.background.backgroundFilter,
            padding: "8px 28px",
            textTransform: "capitalize",
            border: 1,
            borderColor: (theme) => (showAllLocations ? theme.palette.button.main : theme.palette.chip.main), // change all location button color on toggle
            color: (theme) => theme.palette.button.main
          }}
          onClick={() => handleSlotVisibility(allLocationRecords)}
        >
          {locales[language].ALL_LOCATIONS} <img src={AllLocationsIcon} style={{ marginLeft: "8px" }} />
        </Button>
      </Box>
      <DragAndDropCalendar
        defaultDate={defaultDate}
        events={eventDetails}
        components={{
          event: CustomEvent // Override the default Event component
        }}
        // onEventDrop={onEventDrop} // this event we will be used for drag and drop
        onSelectSlot={handleSelectSlot}
        onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
        onEventResize={resizeEvent}
        defaultView={Views.WEEK}
        views={views}
        localizer={localizer}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 475 }}
        toolbar={false}
        step={30}
        formats={formats}
        selectable
        resizable
        eventPropGetter={eventStyleGetter}
        min={new Date(0, 0, 0, 5, 0, 0)}
        max={new Date(0, 0, 0, 22, 5, 0)}
      />
      <Popover
        id={popOverId}
        open={open}
        anchorEl={isPopOver}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "center",
          horizontal: "center"
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left"
        }}
        sx={{ width: "125px", height: "auto" }}
      >
        <Button
          disableRipple
          disableElevation
          sx={styleData.popOverButton}
          onClick={() => {
            handleDialogUpdateOpen();
          }}
        >
          <img src={EditAction} style={{ marginRight: "8px", height: "12px" }} />
          {locales[language].EDIT}
        </Button>
        <Divider sx={{ ml: 2, mr: 2 }}></Divider>
        <Button disableRipple disableElevation sx={styleData.popOverButton} onClick={() => handleDialogDeleteOpen()}>
          <img src={DeleteAction} style={{ marginRight: "8px" }} />
          {locales[language].DELETE}
        </Button>
      </Popover>
      <CreateAvailabilityDialog
        isOpen={isOpen}
        timezone={timezone}
        onClose={handleDialogCreateOpen}
        locationId={selectedLocationId}
        employeeId={employeeId}
        selectedDay={selectedDay}
      />
      <UpdateAvailabilityDialog
        isOpen={isUpdateOpen}
        onClose={handleDialogUpdateOpen}
        locationId={selectedLocationId}
        locationName={locationName}
        timezone={timezone}
        workingHoursId={workingHoursId}
        employeeId={employeeId}
        slotStartTime={startTime}
        slotEndTime={endTime}
        slotDate={slotDate}
      />
      <ConfirmDialog
        open={isDeleteOpen}
        onClose={handleDialogDeleteOpen}
        showStandard={true}
        onSave={() => handleDelete()}
      >
        <Box sx={{ textAlign: "center", padding: "32px , 52px", marginTop: "0px" }}>
          <img src={cancelAppointmentIcon} height="50" />
          <Typography
            sx={{ color: "#232429", fontSize: "19px", fontWeight: "600", marginBottom: "18px", marginTop: "26px" }}
          >
            {locales[language].ARE_YOU_SURE}
          </Typography>
          <Typography sx={{ color: "#232429", fontSize: "14px", fontWeight: "600" }}>
            {locales[language].DELETE_AVAILABILITY}
          </Typography>
          <Typography sx={{ color: "#232429", fontSize: "14px", fontWeight: "600" }}>{locationName}</Typography>
        </Box>
      </ConfirmDialog>
    </div>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default StandardAvaliablity;

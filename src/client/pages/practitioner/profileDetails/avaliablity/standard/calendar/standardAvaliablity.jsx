import React, { useMemo, useState, useCallback, lazy, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import { Divider, Button, Box } from "@mui/material";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import Popover from "@mui/material/Popover";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { standardAvailabilityList } from "@redux/slices/standardAvailability.slice.js";
import { getDayNameFromDate, getTime, getMilitaryTime, getDateTime } from "@utils/date";
import ConfirmDialog from "@components/dialog/confirmDialog";
import map from "lodash.map";
import "./react-big-calendar.css";
import { locales } from "@translations";
import { deleteAvailability } from "@redux/slices/standardAvailability.slice";

const localizer = momentLocalizer(moment);
const DragAndDropCalendar = withDragAndDrop(Calendar);

const CreateAvailabilityDialog = lazy(() => import("./dialog/createAvailabilityDialog"));
const UpdateAvailabilityDialog = lazy(() => import("./dialog/updateAvailabilityDialog"));

const StandardAvaliablity = ({ locationId, userId }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [eventDetails, setevent] = useState([]);
  const [state, setstate] = useState([]);
  const [isOpen, setOpen] = useState(false);
  const [isUpdateOpen, setUpdateOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState("");
  const dispatch = useDispatch();
  const [isPopOver, setIsPopOver] = React.useState(null);
  const [confirmDeleteID, setConfirmDeleteID] = useState(false);

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [locationName, setLocationName] = useState("");
  const [slotDate, setSlotDate] = useState("");

  useEffect(() => {
    return () => {
      dispatch(standardAvailabilityList({ locationId: 1, userId: 1 }))
        .unwrap()
        .then((resp) => {
          console.log("resp ", resp);
          const scheduledData = getScheduleArray(resp[0]);
          setevent(scheduledData);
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

  const getScheduleArray = (scheduledObject) => {
    const locationName = scheduledObject.locationName;
    const scheduledData = map(scheduledObject.availability, (availability, key) => {
      const availabilityDate = availability.date;
      return map(availability.timeSlots, (timeSlots, key) => {
        const dateWitStartTime = availabilityDate + " " + timeSlots.start;
        const dateWitEndTime = availabilityDate + " " + timeSlots.end;
        return {
          id: 0,
          title: locationName,
          start: new Date(dateWitStartTime),
          end: new Date(dateWitEndTime)
        };
      })[0];
    });
    return scheduledData;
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
        timeGutterFormat: (date, culture, localizer) => localizer.format(date, "hh:mm a", culture)
      }
    }),
    []
  );
  const defaultDate = useMemo(() => new Date(2023, 4, 7), []);
  const handleDialogCreateOpen = () => {
    setOpen(!isOpen);
  };
  const handleDialogUpdateOpen = () => {
    setUpdateOpen(!isUpdateOpen);
  };
  const onEventDrop = ({ event, start, end }) => {
    console.log("onEventDrop", event);
  };
  const handleSelectSlot = useCallback(
    ({ start, end }) => {
      setSelectedDay(getDayNameFromDate(new Date(start)));
      console.log("handleSelectSlo", selectedDay);
      handleDialogCreateOpen();
      console.log("handleSelectSlot ", start);
      console.log("handleSelectSlot ", end);
      // localStorage.setItem("start", start);
      // localStorage.setItem("end", end);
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
    setIsPopOver(e.target);
  };
  const resizeEvent = useCallback(
    ({ event, start, end }) => {
      const existing = eventDetails.find((ev) => ev.id === event.id) ?? {};
      const filtered = eventDetails.filter((ev) => ev.id !== event.id);
      console.log("resizeEvent", existing);
      console.log("resizeEvent", filtered);
    },
    [eventDetails]
  );

  const handleDelete = (prefID) => {
    setConfirmDeleteID(false);
    const payload = {
      userId: 1,
      locationId: 1,
      startTime: startTime,
      endTime: endTime,
      slotDate: slotDate
    };

    dispatch(deleteAvailability(payload))
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].PREFERENCE.concat(
              " ",
              locales[language].DELETED,
              " ",
              locales[language].SUCCESSFULLY
            ),
            type: "success"
          })
        );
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
  return (
    <>
      <DragAndDropCalendar
        defaultDate={defaultDate}
        events={eventDetails}
        onEventDrop={onEventDrop}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={(event, e) => handleSelectedEvent(event, e)}
        onEventResize={resizeEvent}
        defaultView={Views.WEEK}
        views={views}
        localizer={localizer}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
        toolbar={false}
        step={30}
        formats={formats}
        selectable
        resizable
      />
      ;
      <Popover
        id={popOverId}
        open={open}
        anchorEl={isPopOver}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left"
        }}
      >
        <Button
          sx={{ p: 2 }}
          onClick={() => {
            handleDialogUpdateOpen();
          }}
        >
          Edit
        </Button>
        <Divider sx={{ ml: 2, mr: 2 }}></Divider>
        <Button sx={{ p: 2 }} onClick={() => setConfirmDeleteID(1)}>
          Delete
        </Button>
      </Popover>
      <CreateAvailabilityDialog
        isOpen={isOpen}
        onClose={handleDialogCreateOpen}
        locationId={1}
        employeeId={1}
        selectedDay={selectedDay}
      />
      <UpdateAvailabilityDialog
        isOpen={isUpdateOpen}
        onClose={handleDialogUpdateOpen}
        locationId={1}
        locationName={locationName}
        employeeId={1}
        selectedDay={selectedDay}
        slotStartTime={startTime}
        slotEndTime={endTime}
        slotDate={slotDate}
      />
      <ConfirmDialog
        open={confirmDeleteID}
        onClose={() => setConfirmDeleteID(false)}
        btnTxt={locales[language].YES}
        onSave={() => handleDelete(confirmDeleteID)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default StandardAvaliablity;

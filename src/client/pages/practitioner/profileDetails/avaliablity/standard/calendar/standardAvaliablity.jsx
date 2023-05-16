import React, { useMemo, useState, useCallback, lazy, useEffect } from "react";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import { Button } from "@mui/material";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import Popover from "@mui/material/Popover";
import moment from "moment";
import { useDispatch } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { standardAvailabilityList } from "@redux/slices/standardAvailability.slice.js";
import { getDayNameFromDate } from "@utils/date";
import Typography from "@mui/material/Typography";
import map from "lodash.map";
import "./react-big-calendar.css";
const localizer = momentLocalizer(moment);
const DragAndDropCalendar = withDragAndDrop(Calendar);

const CreateAvailabilityDialog = lazy(() => import("./dialog/createAvailabilityDialog"));

const StandardAvaliablity = ({ locationId, userId }) => {
  const [eventDetails, setevent] = useState([]);
  const [state, setstate] = useState([]);
  const [isOpen, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState("");
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = React.useState(null);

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
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const popOverId = open ? "simple-popover" : undefined;
  const handleSelectedEvent = (event, e) => {
    const { id, title, start, end, desc } = event;

    console.log("Event", event);
    console.log("E", e.target);

    setAnchorEl(e.target);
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
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left"
        }}
      >
        <Typography sx={{ p: 2 }}>Edit</Typography>
        <Typography sx={{ p: 2 }}>Delete</Typography>
      </Popover>
      <CreateAvailabilityDialog
        isOpen={isOpen}
        onClose={handleDialogCreateOpen}
        locationId={1}
        employeeId={1}
        selectedDay={selectedDay}
      />
    </>
  );
};

export default StandardAvaliablity;

import React, { useMemo, useState, useCallback, lazy, useEffect } from "react";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import moment from "moment";
import { useDispatch } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { standardvaiablityList } from "@redux/slices/standardAvaiablity.slice.js";
import map from "lodash.map";
import "./react-big-calendar.css";
const localizer = momentLocalizer(moment);
const DragAndDropCalendar = withDragAndDrop(Calendar);

const CreateAvaiablity = lazy(() => import("./dialog/createAvaiablityDialog"));
const StandardAvaliablity = () => {
  const [eventDetails, setevent] = useState([]);
  const [state, setstate] = useState([]);
  const [isOpen, setOpen] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    return () => {
      dispatch(standardvaiablityList({ locationId: 1, userId: 1 }))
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
    console.log("scheduledObject ", scheduledObject);
    const locationName = scheduledObject.locationName;
    const scheduledData = map(scheduledObject.avaiablity, (avaiablity, key) => {
      const avaiablityDate = avaiablity.date;
      return map(avaiablity.timeSlots, (timeSlots, key) => {
        const dateWitStartTime = avaiablityDate + " " + timeSlots.start;
        const dateWitEndTime = avaiablityDate + " " + timeSlots.end;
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
      handleDialogCreateOpen();
      console.log("handleSelectSlot ", start);
      console.log("handleSelectSlot ", end);
      // localStorage.setItem("start", start);
      // localStorage.setItem("end", end);
    },
    [state]
  );
  const handleSelectedEvent = (event) => {
    const { id, title, start, end, desc } = event;
    console.log("handleSelectedEvent", start);
    console.log("handleSelectedEvent", end);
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
        onSelectEvent={(e) => handleSelectedEvent(e)}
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
      <CreateAvaiablity isOpen={isOpen} onClose={handleDialogCreateOpen} />
    </>
  );
};

export default StandardAvaliablity;

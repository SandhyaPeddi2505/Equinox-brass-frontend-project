import "./react-big-calendar.css";

import { Box, Tooltip, Typography } from "@mui/material";
import { Calendar, Views, momentLocalizer } from "react-big-calendar";
import React, { useCallback, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import InputLabel from "@mui/material/InputLabel";
import PropTypes from "prop-types";
import moment from "moment";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";

const DragAndDropCalendar = withDragAndDrop(Calendar);

const events = [
  {
    id: 0,
    trainerPref: "Female",
    clientType: "Member",
    clientName: "Hannah Busing",
    services: ["Bodywork 50 min", "Addon 1", "Addon 2"],
    start: new Date(2023, 5, 11, 9, 0, 0),
    end: new Date(2023, 5, 11, 10, 0, 0),
    resourceId: 1,
    color: "blue"
  },
  {
    id: 1,
    trainerFirstName: "Kristen",
    trainerLastName: "Williams",
    clientName: "Scarlet Johnson",
    trainerPref: "Male",
    clientType: "Non-Member",
    services: ["Bodywork 50 min"],
    start: new Date(2023, 5, 11, 14, 0, 0),
    end: new Date(2023, 5, 11, 16, 30, 0),
    resourceId: 2,
    color: "red"
  },
  {
    id: 2,
    trainerFirstName: "John",
    trainerLastName: "Davis",
    clientName: "Amelia Davis",
    trainerPref: "Male",
    clientType: "Member",
    services: ["Bodywork 50 min", "Addon 1", "Addon 2"],
    start: new Date(2023, 5, 11, 8, 30, 0),
    end: new Date(2023, 5, 11, 12, 30, 0),
    resourceId: 3,
    color: "blue"
  },
  {
    id: 10,
    trainerFirstName: "Maria",
    trainerLastName: "Anderson",
    clientName: "Isabella Smith",
    trainerPref: "Female",
    clientType: "Non-Member",
    services: ["Bodywork 50 min", "Addon 1", "Addon 2"],
    start: new Date(2023, 5, 11, 23, 0, 0),
    end: new Date(2023, 5, 11, 23, 59, 0),
    resourceId: 1
  },
  {
    id: 11,
    trainerFirstName: "Lee",
    trainerLastName: "Taylor",
    clientName: "Kendal Swanepoel",
    trainerPref: "Female",
    clientType: "Member",
    services: ["Bodywork 50 min", "Addon 1", "Addon 2"],
    start: new Date(2023, 5, 11, 7, 0, 0),
    end: new Date(2023, 5, 11, 10, 30, 0),
    resourceId: 4
  },
  {
    id: 12,
    trainerFirstName: "Tara",
    trainerLastName: "Clark",
    trainerPref: "Female",
    clientType: "Member",
    services: ["Bodywork 50 min", "Addon 1", "Addon 2"],
    start: new Date(2023, 5, 11, 23, 59, 0),
    end: new Date(2023, 5, 11, 13, 0, 0),
    resourceId: 1
  },
  {
    id: 13,
    trainerFirstName: "Lucy",
    trainerLastName: "Miller",
    clientName: "Hannah Busing",
    trainerPref: "Female",
    clientType: "Member",
    services: ["Bodywork 50 min", "Addon 1", "Addon 2"],
    start: new Date(2023, 5, 11, 23, 50, 0),
    end: new Date(2023, 5, 11, 13, 0, 0),
    resourceId: 2
  }
];

const resourceMap = [
  { resourceId: 1, trainerFirstName: "Alley", trainerLastName: "Johnson", resourceSkill: "LE", gender: "Female" },
  { resourceId: 2, trainerFirstName: "Kristen", trainerLastName: "Williams", resourceSkill: "LNT", gender: "Male" },
  { resourceId: 3, trainerFirstName: "John", trainerLastName: "Davis", resourceSkill: "D", gender: "Male" },
  { resourceId: 4, trainerFirstName: "Maria", trainerLastName: "Anderson", resourceSkill: "LE", gender: "Female" },
  { resourceId: 5, trainerFirstName: "Lee", trainerLastName: "Taylor", resourceSkill: "LE", gender: "Female" },
  { resourceId: 6, trainerFirstName: "Tara", trainerLastName: "Raynold", resourceSkill: "LE", gender: "Female" },
  { resourceId: 7, trainerFirstName: "Joseph", trainerLastName: "Raynold", resourceSkill: "LE", gender: "Non-Binary" }
];

const localizer = momentLocalizer(moment);

const CalenderView = () => {
  const [myEvents, setMyEvents] = useState(events);
  const [copyEvent, setCopyEvent] = useState(true);

  const toggleCopyEvent = useCallback(() => setCopyEvent((val) => !val), []);

  const eventStyleGetter = (event, start, end, isSelected) => {
    const style = {
      position: "absolute",
      width: "215px",
      height: "91px",
      left: "227px",
      top: "153px",
      background: getTrainerPrefColors(event.trainerPref).primaryColor,
      borderRadius: "4px",
      border: "none",
      borderLeft: `3px solid ${getTrainerPrefColors(event.trainerPref).secondaryColor}`
    };

    return {
      style
    };
  };

  const moveEvent = useCallback(
    ({ event, start, end, resourceId, isAllDay: droppedOnAllDaySlot = false }) => {
      const { allDay } = event;
      if (!allDay && droppedOnAllDaySlot) {
        event.allDay = true;
      }

      setMyEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end, resourceId, allDay }];
      });
    },
    [setMyEvents, copyEvent]
  );

  const resizeEvent = useCallback(
    ({ event, start, end }) => {
      setMyEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end }];
      });
    },
    [setMyEvents]
  );

  const { views, formats } = useMemo(
    () => ({
      views: {
        month: true,
        day: true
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

  const { defaultDate, scrollToTime } = useMemo(
    () => ({
      defaultDate: new Date(),
      scrollToTime: new Date()
    }),
    []
  );

  const getEventServicesFormatted = (services) => {
    const inputString = services.map((item) => item).join(" + ");

    // Split the input string by "+"
    const parts = inputString.split(" + ");

    // Filter out the "Bodywork" and "50 min" parts
    const mainPart = parts.filter((part) => !part.includes("Addon")).join(" + ");

    // Filter out the "Addon" parts and count them
    const addonCount = parts.filter((part) => part.includes("Addon")).length;

    return `${mainPart} ${addonCount > 0 ? `+ ${addonCount} Add ons` : ""}`;
  };

  const getTimeDurationFormatted = (startDate, endDate) => {
    // Format start time
    const startTime = startDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });

    // Format end time
    const endTime = endDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });

    // Calculate duration in minutes
    const duration = Math.round((endDate - startDate) / 1000 / 60);

    // Construct the final output string
    return `${startTime.toUpperCase()} - ${endTime.toUpperCase()} | ${duration} Min`;
  };

  const getTrainerPrefColors = (genderPreference) => {
    switch (genderPreference) {
      case "Male":
        return { primaryColor: "#EDF2FA", secondaryColor: "#4F7BD0" };
      case "Female":
        return { primaryColor: "#F9DBE2", secondaryColor: "#DF4970" };
      case "Non Binary":
        return { primaryColor: "#F3F1FC", secondaryColor: "#8C71DF" };
      case "Any":
        return { primaryColor: "#E4FAF4", secondaryColor: "#56D8B7" };
      case "Request":
        return { primaryColor: "#FFDBDC", secondaryColor: "#F26469" };
      default:
        return { primaryColor: "#FFF2DA", secondaryColor: "#FFBF45" };
    }
  };

  const getInitials = (fullName) => {
    const names = fullName.split(" ");
    let initials = "";

    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      if (name.length > 0) {
        initials += name[0].toUpperCase();
      }
    }

    return initials;
  };

  const resourceTitleAccessor = (resource) => {
    console.log(resource);
    // Return a JSX element with the custom resource title component
    return (
      <Box sx={{ display: "flex" }}>
        <Box
          sx={{
            width: "35px",
            height: "35px",
            background: "#F5F6FA",
            color: "#8C71DF",
            borderRadius: "18px",
            lineHeight: "34px",
            marginLeft: "14px"
          }}
        >
          {getInitials(`${resource.trainerFirstName} ${resource.trainerLastName}`)}
        </Box>
        <Box sx={{ marginLeft: "14px" }}>
          <Typography
            component="div"
            sx={{
              width: "36px",
              height: "16px",
              marginTop: "3px",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: 700,
              fontSize: "12px",
              lineHeight: "16px",
              display: "flex",
              alignItems: "center",
              color: "#2C2E48"
            }}
          >
            {resource.trainerFirstName}
          </Typography>
          <Typography
            sx={{
              width: "12px",
              height: "16px",
              marginTop: "3px",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "16px",
              display: "flex",
              alignItems: "center",
              color: "#A1A2AE"
            }}
          >
            {resource.resourceSkill}
          </Typography>
        </Box>
      </Box>
    );
  };

  const CustomEvent = ({ event }) => {
    return (
      <div>
        <Tooltip>
          <div>
            {getEventServicesFormatted(event.services)}
          </div>
        </Tooltip>
        <Typography
          component="span"
          sx={{
            position: "absolute",
            width: "98px",
            height: "8px",
            left: "13px",
            top: "13px",
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: 600,
            fontSize: "12px",
            lineHeight: "18px",
            textIndent: 0, // Adjust this value based on the desired leading
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            letterSpacing: "-0.03em",
            // display: 'inline',
            color: getTrainerPrefColors(event.trainerPref).secondaryColor
          }}
        >
          {event.clientName}
        </Typography>
        <Typography
          component="span"
          sx={{
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            padding: "4px 9px",
            gap: "10px",
            position: "absolute",
            left: "155px",
            top: "8px",
            background: "rgba(255, 255, 255, 0.5)",
            border: "0.6px solid #FFFFFF",
            borderRadius: "55px",
            height: "20px",
            color: "#737485",
            fontSize: "10px",
            fontWeight: "600",
            lineHeight: "12px",
            textTransform: "uppercase"
          }}
        >
          {event.trainerPref}
        </Typography>
        <Typography
          component="span"
          sx={{
            position: "absolute",
            width: "75px",
            height: "7px",
            left: "13px",
            top: "32px",
            fontFamily: "Poppins",
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: "10px",
            lineHeight: "18px",
            textIndent: 0, // Adjust this value based on the desired leading
            display: "flex",
            alignItems: "center",
            letterSpacing: "-0.03em",
            color: "#737485"
          }}
        >
          {event.clientType}
        </Typography>
        <Typography
          component="span"
          sx={{
            position: "absolute",
            width: "183px",
            height: "9px",
            left: "13px",
            top: "50px",
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "16px",
            textIndent: 0, // Adjust this value based on the desired leading
            display: "flex",
            alignItems: "center",
            color: "#232429"
          }}
        >
          {getEventServicesFormatted(event.services)}
        </Typography>
        <Typography
          component="span"
          sx={{
            position: "absolute",
            width: "170px",
            height: "9px",
            left: "13px",
            top: "70px",
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "18px",
            textIndent: 0, // Adjust this value based on the desired leading
            display: "flex",
            alignItems: "center",
            letterSpacing: "-0.03em",
            color: "#44455D"
          }}
        >
          {getTimeDurationFormatted(event.start, event.end)}
        </Typography>
      </div>
    );
  };

  return (
    <>
      <Box sx={{ width: "100%", backgroundColor: "#fff" }}>
        <DragAndDropCalendar
          defaultDate={defaultDate}
          defaultView={Views.DAY}
          onEventDrop={moveEvent}
          onEventResize={resizeEvent}
          views={views}
          events={myEvents}
          localizer={localizer}
          resourceIdAccessor="resourceId"
          resources={resourceMap}
          resourceTitleAccessor={resourceTitleAccessor}
          startAccessor="start"
          endAccessor="end"
          toolbar={true}
          formats={formats}
          scrollToTime={new Date()}
          selectable
          resizable
          components={{
            event: CustomEvent // Override the default Event component
          }}
          step={15}
          eventPropGetter={eventStyleGetter}
        />
      </Box>
    </>
  );
};

export default CalenderView;

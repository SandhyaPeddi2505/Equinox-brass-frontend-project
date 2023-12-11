import { DATE_CONFIG, MEMBERSHIP_TYPE, CALENDAR_TIMINGS } from "@config/app-config";
import {
  find as _find,
  toLower as _toLower,
  toUpper as _toUpper,
  trim as _trim,
  filter as _filter,
  every as _every
} from "lodash";

import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Chip } from "@mui/material";
import React from "react";
import { getFullServiceName, getTrainerPrefColors } from "./appointment";
import { locales } from "@translations";
import moment from "moment";

export const calculateServiceDuration = (service) => {
  return moment(service?.timeSlots?.end, DATE_CONFIG.HOUR_MINUTE)
    .add(service?.cleanupTime, DATE_CONFIG.ADD_MINUTES)
    .format(DATE_CONFIG.HOUR_MINUTE);
};

export const getEventServicesFormatted = (services, language, parentServiceName) => {
  let serviceName = "";
  if (services?.length > 0) {
    services?.forEach((item) => {
      const addOnsLength = item?.addOn?.length;
      const addonsInfo = addOnsLength > 0 ? `+ ${addOnsLength} ${locales[language].ADDONS}` : "";
      serviceName = `${getFullServiceName({ parentServiceName, name: item?.name })} ${addonsInfo}`;

      return serviceName;
    });
  }
  return serviceName;
};
export const getServiceByEventInstanceId = (services, eventInstanceId) => {
  return _find(services, (service) => service?.eventInstanceId === eventInstanceId);
};
export const getTimeDurationFormatted = (startDate, endDate, cleanup = 0) => {
  // Format start time
  const startTime = startDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  // Format end time
  const endTime = endDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  // Calculate duration in minutes
  const duration = Math.round((endDate - startDate) / 1000 / 60);

  if (duration >= 780) {
    return `${startTime.toUpperCase()} - ${endTime.toUpperCase()} | All Day`;
  } else {
    // Construct the final output string
    return `${startTime.toUpperCase()} - ${endTime.toUpperCase()} | ${duration} Min`;
  }
};
export function removeSpecialCharacters(str) {
  return str.replace(/[^a-zA-Z0-9]/g, "");
}
export const renderMemberStatus = (status) => {
  const lowerCaseText = (string) => {
    return removeSpecialCharacters(_toLower(_trim(string)));
  };
  if (lowerCaseText(status) === lowerCaseText(MEMBERSHIP_TYPE.member))
    return <Chip label={_toUpper(MEMBERSHIP_TYPE.member)} sx={AppointmentStyles().memberChip}></Chip>;
  if (lowerCaseText(status) === lowerCaseText(MEMBERSHIP_TYPE.nonMember))
    return <Chip label={_toUpper(MEMBERSHIP_TYPE.nonMember)} sx={AppointmentStyles().nonMemberChip}></Chip>;
  if (lowerCaseText(status) === lowerCaseText(MEMBERSHIP_TYPE.employee))
    return <Chip label={_toUpper(MEMBERSHIP_TYPE.employee)} sx={AppointmentStyles().employeeChip}></Chip>;
  if (lowerCaseText(status) === lowerCaseText(MEMBERSHIP_TYPE.cancelled))
    return <Chip label={_toUpper(MEMBERSHIP_TYPE.cancelled)} sx={AppointmentStyles().cancelledChip}></Chip>;
  else return <Chip label={_toUpper(MEMBERSHIP_TYPE.expired)} sx={AppointmentStyles().expiredChip}></Chip>;
};
export const calculateTypographyWidth = (trainerPref) => {
  const widths = {
    any: {
      doublelg: "59%",
      lg: "56%",
      tripplelg: "63%",
      xxl: "73%",
      xxxl: "74%"
    },
    male: {
      doublelg: "59%",
      lg: "56%",
      tripplelg: "63%",
      xxl: "73%",
      xxxl: "74%"
    },
    request: {
      doublelg: "43%",
      lg: "38%",
      tripplelg: "47%",
      xxl: "62%",
      xxxl: "74%"
    },
    female: {
      doublelg: "49%",
      lg: "44%",
      tripplelg: "53%",
      xxl: "66%",
      xxxl: "74%"
    },
    non_binary: {
      doublelg: "33%",
      lg: "24%",
      tripplelg: "36%",
      xxl: "54%",
      xxxl: "74%"
    }
  };
  return (
    widths[trainerPref] || {
      doublelg: "100%",
      lg: "100%",
      tripplelg: "100%",
      xxl: "100%",
      xxxl: "100%"
    }
  );
};
// Function to return unavailable slots for a given date
export function getUnavailableSlots(inputData, selectedDate) {
  const date = moment(selectedDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
  const availabilityForDate = inputData?.availability?.find((item) => item.date === date);

  const allSlots = [];
  // Create an array of all possible slots for the given date
  for (let hour = CALENDAR_TIMINGS.START_TIME; hour < CALENDAR_TIMINGS.END_TIME_FOR_SLOTS; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const startTime = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
      const minutes = minute + 30;
      const endTime = `${(minutes === 60 ? hour + 1 : hour).toString().padStart(2, "0")}:${(minutes === 60
        ? "00"
        : minutes
      )
        .toString()
        .padStart(2, "0")}`;
      allSlots.push({ startTime, endTime, date, employeeId: inputData?.employeeId?.toString() });
    }
  }
  const availableSlots = availabilityForDate?.slots;
  if (!availabilityForDate || !availableSlots?.length) {
    // No availability data for the given date, so all slots are unavailable
    return allSlots;
  }

  // Filter out the unavailable slots by comparing with available slots
  const unavailableSlots = allSlots.filter(
    (slot) =>
      !availableSlots.some(
        (availableSlot) => slot.startTime >= availableSlot.startTime && slot.endTime <= availableSlot.endTime
      )
  );

  return unavailableSlots;
}

export const eventStyleGetter = (event) => {
  let style = {};
  if (event.dummyEvent) {
    style = {
      backgroundColor: "rgba(0, 0, 0, 0.38)",
      cursor: "not-allowed",
      pointerEvents: "none",
      maxWidth: "100% !important",
      border: "none",
      borderRadius: "inherit",
      opacity: 0.2,
      left: "0% !important",
      top: "0%",
      padding: 0,
      margin: "0px !important",
      zIndex: 1
    };
  } else {
    style = {
      background: getTrainerPrefColors(event.trainerPref, event.otherAppointmentTypeId).primaryColor,
      borderRadius: "4px",
      zIndex: 2,
      border: "none",
      cursor: "pointer",
      padding: "0px 6px 4px 0px",
      borderLeft: `3px solid ${getTrainerPrefColors(event.trainerPref, event.otherAppointmentTypeId).secondaryColor}`
    };
  }
  return {
    style
  };
};
export function isTimeInSlots(givenTime, slots) {
  const givenMoment = moment(givenTime, DATE_CONFIG.HOUR_MINUTE);
  return (
    slots?.length &&
    slots.some((slot) => {
      const startMoment = moment(slot.startTime, DATE_CONFIG.HOUR_MINUTE);
      const endMoment = moment(slot.endTime, DATE_CONFIG.HOUR_MINUTE);
      return givenMoment.isBetween(startMoment, endMoment, null, "[]");
    })
  );
}
export function findUnoverlappedSlot(eventObj, dummyEventObj) {
  const start1 = moment(eventObj.start);
  const end1 = moment(eventObj.end);
  const start2 = moment(dummyEventObj.start);
  const end2 = moment(dummyEventObj.end);

  // Check for overlap
  if (start1.isBefore(end2) && start2.isBefore(end1)) {
    // There is an overlap, calculate unoverlapped slots in dummyEventObj
    const overlappedStart = start1.isBefore(start2) ? start2 : start1;
    const overlappedEnd = end1.isBefore(end2) ? end1 : end2;

    const unoverlappedSlots = [];

    // Add the unoverlapped slot before the overlap in dummyEventObj
    if (start2.isBefore(overlappedStart)) {
      unoverlappedSlots.push({
        start: dummyEventObj.start,
        end: overlappedStart?.toDate()
      });
    }

    // Add the unoverlapped slot after the overlap in dummyEventObj
    if (end2.isAfter(overlappedEnd)) {
      unoverlappedSlots.push({
        start: overlappedEnd?.toDate(),
        end: dummyEventObj.end
      });
    }

    return unoverlappedSlots;
  }
}
export function get7DaysFromDate(startDate) {
  const dates = [];
  const currentDate = moment(startDate);

  for (let i = 0; i < 7; i++) {
    dates.push(currentDate.format(DATE_CONFIG.YEAR_DATE_FORMAT));
    currentDate.add(1, "days");
  }

  return dates;
}
export function isDummySlotOverlapWithEventSlot(eventObj, dummyEventObj) {
  const start1 = eventObj.start.getTime();
  const end1 = eventObj.end.getTime();
  const start2 = dummyEventObj.start.getTime();
  const end2 = dummyEventObj.end.getTime();

  // Check if there is an overlap
  return Number(eventObj.employeeId) === Number(dummyEventObj.employeeId) && start1 < end2 && end1 > start2;
}
export const getAllEvents = (events, unAvailableDummyEvents) => {
  const newEvents = events?.length ? [...events] : [];
  if (unAvailableDummyEvents?.length) {
    unAvailableDummyEvents.forEach((e) => {
      if (events?.length) {
        const isOverlapResult = events.find((item) => isDummySlotOverlapWithEventSlot(item, e));
        if (isOverlapResult) {
          const unOverlappedTimeSlots = findUnoverlappedSlot(isOverlapResult, e);
          if (unOverlappedTimeSlots?.length) {
            unOverlappedTimeSlots.forEach((element) => {
              newEvents.push({
                resourceId: e.employeeId?.toString(),
                employeeId: e.employeeId?.toString(),
                dummyEvent: true,
                start: element.start,
                end: element.end
              });
            });
          }
        } else if (!isOverlapResult) {
          newEvents.push(e);
        }
      } else {
        newEvents.push(e);
      }
    });
  }
  return newEvents;
};

export function areArraysOfObjectsEqual(arr1, arr2) {
  if (arr1?.length !== arr2?.length) {
    return false; // If the array lengths are different, the arrays are not equal.
  }

  const compareArrays = (a1, a2) => {
    a1.sort((item1, item2) => item1?.id - item2?.id);
    a2.sort((item1, item2) => item1?.id - item2?.id);
    return JSON.stringify(a1) === JSON.stringify(a2);
  };

  return compareArrays(arr1, arr2);
}

export function getByAvailableSlots(fields) {
  return _filter(fields, (item) => {
    if (!_every(item.availability, (availability) => availability.slots === null)) {
      return item;
    }
  });
}

import { DATE_CONFIG, MEMBERSHIP_TYPE } from "@config/app-config";
import { find as _find, toLower as _toLower, toUpper as _toUpper, trim as _trim } from "lodash";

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
    }
  };
  return (
    widths[trainerPref] || {
      doublelg: "33%",
      lg: "24%",
      tripplelg: "36%",
      xxl: "54%",
      xxxl: "74%"
    }
  );
};
// Function to return unavailable slots for a given date
export function getUnavailableSlots(inputData, selectedDate) {
  const date = moment(selectedDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
  const availabilityForDate = inputData?.availability?.find((item) => item.date === date);

  if (!availabilityForDate) {
    // No availability data for the given date, so all slots are unavailable
    return [];
  }

  const availableSlots = availabilityForDate.slots;
  const allSlots = [];
  // Create an array of all possible slots for the given date
  for (let hour = 7; hour < 23; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const startTime = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
      const minutes = minute + 30;
      const endTime = `${(minutes === 60 ? hour + 1 : hour).toString().padStart(2, "0")}:${(minutes === 60
        ? "00"
        : minutes
      )
        .toString()
        .padStart(2, "0")}`;
      allSlots.push({ startTime, endTime, date, employeeId: inputData?.employeeId });
    }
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
      opacity: 0.5,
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
      // margin: "3px",
      padding: "0px 6px 4px 0px",
      borderLeft: `3px solid ${getTrainerPrefColors(event.trainerPref, event.otherAppointmentTypeId).secondaryColor}`
    };
  }
  return {
    style
  };
};
export function isTimeInSlots(givenTime, slots) {
  const givenMoment = moment(givenTime, "HH:mm");
  if (slots?.length) {
    for (const slot of slots) {
      const startMoment = moment(slot.startTime, "HH:mm");
      const endMoment = moment(slot.endTime, "HH:mm");

      if (
        givenMoment.isBetween(startMoment, endMoment) ||
        givenMoment.isSame(startMoment) ||
        givenMoment.isSame(endMoment)
      ) {
        return true; // The given time falls within one of the slots
      }
    }
  }

  return false; // The given time does not fall within any of the slots
}
export function findUnoverlappedSlot(newObj1, newObj2) {
  const start1 = moment(newObj1.start);
  const end1 = moment(newObj1.end);
  const start2 = moment(newObj2.start);
  const end2 = moment(newObj2.end);

  // Check for overlap
  if (start1.isBefore(end2) && start2.isBefore(end1)) {
    // There is an overlap, calculate unoverlapped slots in newObj2
    const overlappedStart = start1.isBefore(start2) ? start2 : start1;
    const overlappedEnd = end1.isBefore(end2) ? end1 : end2;

    const unoverlappedSlots = [];

    // Add the unoverlapped slot before the overlap in newObj2
    if (start2.isBefore(overlappedStart)) {
      unoverlappedSlots.push({
        start: newObj2.start,
        end: overlappedStart?.toDate()
      });
    }

    // Add the unoverlapped slot after the overlap in newObj2
    if (end2.isAfter(overlappedEnd)) {
      unoverlappedSlots.push({
        start: overlappedEnd?.toDate(),
        end: newObj2.end
      });
    }

    return unoverlappedSlots;
  }
}
export function get7DaysFromDate(startDate) {
  const dates = [];
  const currentDate = moment(startDate);

  for (let i = 0; i < 7; i++) {
    dates.push(currentDate.format("YYYY-MM-DD"));
    currentDate.add(1, "days");
  }

  return dates;
}
export function isDummySlotOverlapWithEventSlot(obj1, obj2) {
  //obj1 is event slot object
  //obj2 is dummy slot object
  const start1 = obj1.start.getTime();
  const end1 = obj1.end.getTime();
  const start2 = obj2.start.getTime();
  const end2 = obj2.end.getTime();

  // Check if there is an overlap
  return obj1.employeeId === obj2.employeeId && start1 < end2 && end1 > start2;
}

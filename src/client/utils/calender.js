import { DATE_CONFIG, MEMBERSHIP_TYPE } from "@config/app-config";
import { find as _find, toLower as _toLower, toUpper as _toUpper, trim as _trim } from "lodash";

import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Chip } from "@mui/material";
import React from "react";
import { getFullServiceName } from "./appointment";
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

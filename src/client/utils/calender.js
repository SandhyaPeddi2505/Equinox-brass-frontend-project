import React from "react";
import { Chip } from "@mui/material";
import { locales } from "@translations";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { toLower as _toLower, trim as _trim, toUpper as _toUpper, find as _find } from "lodash";
import { MEMBERSHIP_TYPE, DATE_CONFIG } from "@config/app-config";
import { getFullServiceName } from "./appointment";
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
  const duration = Math.round((endDate - startDate) / 1000 / 60) + cleanup;
  console.log("✅ endDate    ", endDate);
  console.log("✅ startDate    ", startDate);

  const durations = Math.round((endDate - startDate) / 1000 / 60);
  console.log("✅ duration    ", durations);
  if (duration > 1000) {
    return `${startTime.toUpperCase()} - ${endTime.toUpperCase()} | 1 Day`;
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

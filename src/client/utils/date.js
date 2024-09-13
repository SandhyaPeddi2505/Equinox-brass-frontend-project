import { DATE_CONFIG, COUNTRY_DATE_FORMAT } from "@config/app-config";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { isEmpty, has as _has } from "lodash";
import map from "lodash.map";

const moment = require("moment");
require("moment-timezone");
export const getTime = (time) => moment(time).format("hh:mm A");
export const convertTime = (time) => moment(time, ["HH:mm"]).format("hh:mm A");
export const formatDateDDMMMYYYY = (date) => moment(date).format("DD MMM YYYY");
export const getMilitaryTime = (time) => moment(time).format("HH:mm");
let selectedSpaLocaion;

export const getDateTime = (dateTime, showTime = true) => {
  const dateFormat = showTime ? "MM/DD/YYYY hh:mm A" : "MM/DD/YYYY";
  return moment(dateTime).format(dateFormat);
};
export const getDateUtc = (dateTime) => {
  moment.utc(dateTime);
};

export const getDayFromDates = (dateArray) => {
  return map(dateArray, (value, key) => {
    return moment(value.date).date();
  });
};

export const getDayNameFromDate = (date) => {
  return moment(date).format("dddd");
};

export const getMonthFromDate = (date) => {
  return moment(date).month() + 1;
};

export const getYearFromDate = (date) => {
  return moment(date).year();
};

export const getDurationBetweenTime = (startTime, endTime) => {
  const duration = moment.duration(moment(endTime, "HH:mm").diff(moment(startTime, "HH:mm"))).asHours();
  const hours = moment.duration(moment(endTime, "HH:mm").diff(moment(startTime, "HH:mm"))).hours();
  const minutes = moment.utc(moment(endTime, "HH:mm").diff(moment(startTime, "HH:mm"))).format("mm");
  return { hours, minutes, duration };
};
export const isDateInRange = (inputDate, startDate, endDate) => {
  const momentGivenDate = moment(inputDate);
  const momentStartDate = moment(startDate);
  const momentEndDate = moment(endDate);

  return momentGivenDate.isSameOrAfter(momentStartDate) && momentGivenDate.isSameOrBefore(momentEndDate);
};

export const getDateISO = (date) => {
  return new Date(date).toISOString();
};
export const getEventDateInISO = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const isoDate = `${year}-${month}-${day}`;
  return isoDate;
};
export const getYearMonthDateFormat = (date, format) => {
  const dateFormat = format || DATE_CONFIG.YEAR_DATE_FORMAT;
  return moment(new Date(date)).format(dateFormat);
};
export function getTimeFromDate(dateString) {
  const date = moment(dateString);
  const time = date.format("HH:mm");
  return time;
}
export const getTimeStampFormat = (date) => {
  const givenDate = new Date(date);

  return givenDate.toISOString().slice(0, 19).replace("T", " ") + ".000";
};

// Converting to local date time with and without given timezone
export function convertToLocalTime(utcDateTime, inputFormat, timezone) {
  const options = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  };
  // Parse the UTC datetime string and get the UTC  timestamp
  const utcTimestamp = Date.parse(utcDateTime);
  // If a specific timezone is provided, convert to that timezone
  if (timezone) {
    options.timeZone = timezone;
  }
  // Create a new Date object with the UTC timestamp and the specified options
  const localDateTime = new Date(utcTimestamp).toLocaleString(undefined, options);
  if (inputFormat && localDateTime) {
    return moment(new Date(localDateTime)).format(inputFormat);
  } else {
    return moment(new Date(localDateTime)).format(DATE_CONFIG.GLOBAL_FORMAT);
  }
}

// Function to convert local date and time to UTC using moment.js
export function convertDateToUTC(localDateTime, isLocal = false, inputFormat = DATE_CONFIG.YEAR_DATE_FORMAT) {
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    selectedSpaLocaion = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation")) || [];
  }
  if (isLocal) {
    return moment(localDateTime).format(inputFormat);
  }
  return moment(localDateTime).format(DATE_CONFIG.YEAR_DATE_FORMAT);
}

// Converting to UTC
export function convertTimeToUTC(inputTime, timeZone = null, format) {
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    selectedSpaLocaion = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation")) || [];
  }
  return moment
    .tz(inputTime, DATE_CONFIG.HOUR_MINUTE, timeZone || selectedSpaLocaion?.timezone)
    .utc()
    .format(format || DATE_CONFIG.HOUR_MINUTE);
}

// Converting to local time with and without given timezone
export function timeToLocal(utcTime, timeZone) {
  const [hours, minutes, seconds = 0] = utcTime.split(":").map(Number);
  const dateObject = new Date(Date.UTC(2000, 0, 1, hours, minutes, seconds));

  // If a timezone is provided, convert the date to that timezone
  if (timeZone) {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: false
    });

    const parts = formatter.formatToParts(dateObject);
    const localHours = parseInt(parts.find((part) => part.type === "hour").value);
    const localMinutes = parseInt(parts.find((part) => part.type === "minute").value);
    const formattedTimeWithTimeZone = `${localHours.toString().padStart(2, "0")}:${localMinutes
      .toString()
      .padStart(2, "0")}`;
    // Format the local time in the desired format (you can customize the output format as needed)
    return moment(formattedTimeWithTimeZone, DATE_CONFIG.HOUR_MINUTE_SECOND).format(DATE_CONFIG.HOUR_MINUTE);
  }

  // If no timezone is provided, use the local timezone
  const localHours = dateObject.getHours();
  const localMinutes = dateObject.getMinutes();
  const localSeconds = dateObject.getSeconds();
  const formattedLocalTime = `${localHours.toString().padStart(2, "0")}:${localMinutes
    .toString()
    .padStart(2, "0")}:${localSeconds.toString().padStart(2, "0")}`;
  // Format the local time in the desired format (you can customize the output format as needed)
  return moment(formattedLocalTime, DATE_CONFIG.HOUR_MINUTE_SECOND).format(DATE_CONFIG.HOUR_MINUTE);
}

// Get timezone abbreviation values
export function getTimeZoneAbbreviation(timeZoneName) {
  const momentTime = moment.tz(new Date(), timeZoneName);
  return momentTime.zoneAbbr();
}

export const convertDateToAMPM = (date) => {
  return moment(date, ["HH:mm"]).format("h:mm A");
};
export const getMomentDate = (date) => {
  return moment(date, DATE_CONFIG.DATETIME_FORMAT).toDate();
};
export const getDayDateFormat = (date) => {
  return moment(date).format(`${DATE_CONFIG.DATE_DAY_FORMAT} ${DATE_CONFIG.DATE_FORMAT}`);
};
export const getDayDateFormatByCountry = (date, format) => {
  return moment(date).format(`${DATE_CONFIG.DATE_DAY_FORMAT} ${format}`);
};

export const getDateFormatByCountry = (countryCode) => {
  const country = countryCode?.toUpperCase();
  if (_has(COUNTRY_DATE_FORMAT, country)) {
    return COUNTRY_DATE_FORMAT[country];
  } else {
    return COUNTRY_DATE_FORMAT.US;
  }
};

export const convertTimeTo24Hour = (time) => {
  const [timePart, period] = time.split(' ');
  let [hours, minutes] = timePart.split(':').map(Number);

  if (period === 'PM' && hours !== 12) {
    hours += 12;
  } else if (period === 'AM' && hours === 12) {
    hours = 0;
  }

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};
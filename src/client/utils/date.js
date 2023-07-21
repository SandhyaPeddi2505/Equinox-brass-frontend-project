import map from "lodash.map";
import { DATE_CONFIG } from "@config/app-config";

const moment = require("moment");
export const getTime = (time) => moment(time).format("hh:mm A");
export const convertTime = (time) => moment(time, ["HH:mm"]).format("hh:mm A");
export const formatDateDDMMMYYYY = (date) => moment(date).format("DD MMM YYYY");
export const getMilitaryTime = (time) => moment(time).format("HH:mm");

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
export const isDateInRange = (date, startDate, endDate) => {
  return date >= startDate && date <= endDate;
};

export const getDateISO = (date) => {
  return new Date(date).toISOString();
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

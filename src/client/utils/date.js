import map from "lodash.map";
const moment = require("moment");
export const getTime = (time) => moment(time).format("hh:mm A");

export const getDateTime = (dateTime, showTime = true) => {
  const dateFormat = showTime ? "MM/DD/YYYY hh:mm A" : "MM/DD/YYYY";
  return moment(dateTime).format(dateFormat);
};
export const getDateUtc = (dateTime) => {
  moment.utc(dateTime);
};

export const getDayFromDates = (dateArray) => {
  return map(dateArray, (value, key) => {
    return moment(value.date).date() - 1;
  });
};

export const getDayNameFromDate = (date) => {
  return moment(date).format("dddd");
};

export const getMonthFromDate = (date) => {
  return moment(date).month() + 1;
};

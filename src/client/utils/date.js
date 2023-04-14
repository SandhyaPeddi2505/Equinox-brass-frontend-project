const moment = require("moment");

export const getTime = (time) => moment(time).format("hh:mm A");

export const getDateTime = (dateTime, showTime = true) =>
  moment(dateTime).format(showTime ? "MM/DD/YYYY hh:mm A" : "MM/DD/YYYY");
export const getDateUtc = (dateTime) => {
  moment.utc(dateTime);
};

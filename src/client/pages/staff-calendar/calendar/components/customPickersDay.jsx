import { styled } from "@mui/material/styles";
import React, { lazy, useCallback, useEffect, useMemo, useState } from "react";
import { Badge, Box, Button, Checkbox, Menu, MenuItem, Select, Typography } from "@mui/material";
import { DATE_CONFIG } from "@config/app-config";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";
import CalendarStyles from "../calendarStyleConstants";
import moment from "moment";
import { PickersDay, PickersDayProps } from "@mui/x-date-pickers/PickersDay";

const CustomPickersDay = styled(PickersDay, {
  shouldForwardProp: (prop) => prop !== "dayIsBetween" && prop !== "isFirstDay" && prop !== "isLastDay"
})(({ theme, dayIsBetween, isFirstDay, isLastDay }) => ({
  ...(dayIsBetween && {
    borderRadius: 0,
    backgroundColor: "rgba(220, 212, 242, 1)",
    color: theme.palette.common.black,
    "&:hover, &:focus": {
      backgroundColor: "rgba(220, 212, 242, 0.7)",
      border: "1px solid #A4A4A4"
    }
  }),
  ...(isFirstDay && {
    borderTopLeftRadius: "50%",
    borderBottomLeftRadius: "50%"
  }),
  ...(isLastDay && {
    borderTopRightRadius: "50% !important",
    borderBottomRightRadius: "50% !important"
  })
}));

export const HeaderDateDayView = (defaultDate) => {
  return (
    <Box sx={{ display: "flex" }}>
      <img src={calendarIcon} style={CalendarStyles().leftArrowImg} />
      {moment(defaultDate).format(DATE_CONFIG.DAY_MONTH_DATE_FORMAT)}
      {", "}
      <span style={CalendarStyles().yearText}>{moment(defaultDate).format(DATE_CONFIG.DATE_YEAR_FORMAT)}</span>
    </Box>
  );
};

export const HeaderDateWeekView = (weekStartDate, endOfWeek) => {
  return (
    <Box sx={{ display: "flex" }}>
      <img src={calendarIcon} style={CalendarStyles().leftArrowImg} />
      {moment(weekStartDate).format("DD")}
      {"-"}
      {moment(endOfWeek).format(DATE_CONFIG.DATE_AND_MONTH_FORMAT)}{" "}
      <span style={CalendarStyles().yearText}>{moment(endOfWeek).format(DATE_CONFIG.DATE_YEAR_FORMAT)}</span>
    </Box>
  );
};

export const CustomHeaderWeek = (data) => {
  return (
    <Box sx={{ textAlign: "start" }}>
      <Typography sx={CalendarStyles().changeTrainerCalendarViewText}>
        {moment(data?.date).format(DATE_CONFIG.DATE_DAY_FORMAT)}
      </Typography>
      <Typography sx={CalendarStyles().changeTrainerCalendarViewSubText}>
        {moment(data?.date).format(DATE_CONFIG.DATE_AND_MONTH_FORMAT)}
      </Typography>
    </Box>
  );
};

export default CustomPickersDay;

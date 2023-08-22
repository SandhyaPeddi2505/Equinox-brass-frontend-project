import React, { useEffect, useState } from "react";
import {
  ACTUAL_WEEK_VALUES,
  RECURRENT_WEEK_VALUES,
  constants as CONSTANTS,
  days as DAYS,
  RECURRING_TYPES_V2,
  week as WEEK
} from "@config/app-config";
import { daysCheckBoxes, getAppointmentRecurrenceValue } from "@utils/recurringAppointment";
import { Box, Checkbox, FormControl, Input, MenuItem, Select, Typography } from "@mui/material";
import AppointmentStyles from "../../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import RescheduleStyles from "./RescheduleStyles";
import { first as _first } from "lodash";

function ReccuringComponent({ reccuringData, setReccuringValues }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [weekDaysOptions, setWeekDaysOptions] = useState(daysCheckBoxes);
  const [weekOrder, setWeekOrder] = useState("");
  const [weekDay, setWeekDay] = useState("");
  const [dateOfMonth, setDateOfMonth] = useState("");

  useEffect(() => {
    let values, weekIndex;
    if (reccuringData.recurringType === RECURRING_TYPES_V2.WEEKLY) {
      const filteredDays = weekDaysOptions.filter((item) => item.isChecked);
      const selectedValues = filteredDays?.map((item) => item.id);
      if (selectedValues?.length) {
        values = getAppointmentRecurrenceValue(selectedValues);
      }
    } else if (dateOfMonth && reccuringData.recurringType === RECURRING_TYPES_V2.DATE_OF_MONTH) {
      values = [dateOfMonth];
    } else if (weekDay && weekOrder && reccuringData.recurringType === RECURRING_TYPES_V2.DAY_OF_MONTH) {
      values = [RECURRENT_WEEK_VALUES[weekDay]];
      weekIndex = [weekOrder];
    }
    if (values || weekIndex) {
      setReccuringValues({ weekIndex, values });
    } else {
      setReccuringValues(null);
    }
  }, [weekDaysOptions, weekOrder, weekDay, dateOfMonth]);

  useEffect(() => {
    if (reccuringData?.recurringValues) {
      const values = JSON.parse(reccuringData.recurringValues);
      if (reccuringData.recurringType === RECURRING_TYPES_V2.WEEKLY) {
        const newValues = getAppointmentRecurrenceValue(values, true);
        const newCheckBoxes = weekDaysOptions.map((item) => {
          if (newValues.includes(item.id)) {
            return {
              ...item,
              isChecked: true
            };
          } else {
            return { ...item };
          }
        });
        setWeekDaysOptions(newCheckBoxes);
      } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DATE_OF_MONTH) {
        setDateOfMonth(Number(_first(values)));
      } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DAY_OF_MONTH) {
        const value = Number(_first(values));
        setWeekDay(ACTUAL_WEEK_VALUES[value]);
        setWeekOrder(Number(_first(values)));
      }
    }
  }, [reccuringData]);

  const handleWeekDaySelection = (id) => {
    const newCheckBoxes = weekDaysOptions.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          isChecked: !item.isChecked
        };
      } else {
        return { ...item };
      }
    });
    setWeekDaysOptions(newCheckBoxes);
  };
  const renderRecurringCriteria = () => {
    if (reccuringData.recurringType === RECURRING_TYPES_V2.WEEKLY) {
      return (
        <>
          <Typography sx={RescheduleStyles().captionSpan}>
            {locales[language].REPEAT_EVERY} {reccuringData.recurringFrequency} {locales[language].WEEK}{" "}
          </Typography>

          {weekDaysOptions?.length > 0 &&
            weekDaysOptions.map((option, index) => {
              return (
                <>
                  <Checkbox
                    disableRipple
                    disableElevation
                    icon={<img src={option.icon} />}
                    checkedIcon={<img src={option.iconChecked} />}
                    checked={option.isChecked}
                    onChange={() => handleWeekDaySelection(option.id)}
                    disabled={option.readOnly}
                    sx={{ ...AppointmentStyles().checkBoxStyle, paddingLeft: index === 0 ? "0px" : "9px" }}
                  />
                </>
              );
            })}
        </>
      );
    } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DATE_OF_MONTH) {
      return (
        <>
          <Typography sx={RescheduleStyles().captionSpan}>
            {locales[language].REPEAT_EVERY} {reccuringData.recurringFrequency} {locales[language].MONTH}{" "}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography sx={RescheduleStyles().captionSpan}>{locales[language].ON} </Typography>
            <Input
              type="tel"
              value={dateOfMonth}
              sx={RescheduleStyles().inputStyle}
              onChange={(e) => {
                if (Number(e.target.value) <= 31) {
                  setDateOfMonth(e.target.value);
                }
              }}
              placeholder={CONSTANTS.DAY}
            />
          </Box>
        </>
      );
    } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DAY_OF_MONTH) {
      return (
        <Box>
          <Typography sx={RescheduleStyles().captionSpan}>
            {locales[language].REPEAT_EVERY} {reccuringData.recurringFrequency} {locales[language].MONTH}{" "}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography sx={RescheduleStyles().captionSpan}>{locales[language].ONTHE} </Typography>{" "}
            <FormControl variant="standard">
              <Select sx={{ margin: "0 10px" }} value={weekOrder} onChange={(e) => setWeekOrder(e.target.value)}>
                {WEEK.map((option) => (
                  <MenuItem key={option.label} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl variant="standard">
              <Select value={weekDay} onChange={(e) => setWeekDay(e.target.value)}>
                {DAYS.map((option) => (
                  <MenuItem key={option.label} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>
      );
    }
  };
  return (
    <Box sx={RescheduleStyles().recurringBox}>
      <Typography sx={AppointmentStyles().checkBoxTitle}>{locales[language].THIS_IS_RECURRING_EVENT} </Typography>
      {renderRecurringCriteria()}
      <Typography sx={RescheduleStyles().appointmentsRemaining}>
        {locales[language].APPOINTMENTS_REMAINING} <span style={RescheduleStyles().captionSpanData}> 5</span>
      </Typography>
    </Box>
  );
}

export default ReccuringComponent;

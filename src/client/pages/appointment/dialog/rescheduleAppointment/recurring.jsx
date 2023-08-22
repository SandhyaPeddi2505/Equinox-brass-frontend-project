import React, { useEffect, useState } from "react";
import { constants as CONSTANTS, days as DAYS, RECURRING_TYPES_V2, week as WEEK } from "@config/app-config";
import { daysCheckBoxes, getAppointmentRecurrenceValue } from "@utils/recurringAppointment";
import { Box, Checkbox, FormControl, Input, MenuItem, Select, Typography } from "@mui/material";
import AppointmentStyles from "../../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import RescheduleStyles from "./RescheduleStyles";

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
      const selectedValues = weekDaysOptions.filter((item) => item.isChecked)?.map((item) => item.id);
      values = getAppointmentRecurrenceValue(selectedValues);
    } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DATE_OF_MONTH) {
      values = [dateOfMonth];
    } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DAY_OF_MONTH) {
      values = [weekDay];
      weekIndex = [weekOrder];
    }
    setReccuringValues({ weekIndex, values });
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
        setDateOfMonth(Number(_first(reccuringData?.recurringValues)));
      } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DAY_OF_MONTH) {
        setWeekDay(Number(_first(reccuringData?.recurringValues)));
        setWeekOrder(Number(_first(reccuringData?.recurringValues)));
      }
    }
  }, [reccuringData]);

  const handelWeekOrderChange = (id) => {
    setWeekOrder(id);
  };
  const handelWeekDayChange = (id) => {
    setWeekDay(id);
  };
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
        <Box>
          <Typography sx={RescheduleStyles().captionSpan}>
            {locales[language].REPEAT_EVERY} {reccuringData.recurringFrequency} {locales[language].MONTH}{" "}
          </Typography>

          <Input
            type="tel"
            value={dateOfMonth}
            onChange={(e) => {
              setDateOfMonth(e.target.value);
            }}
            placeholder={CONSTANTS.DAY}
          />
        </Box>
      );
    } else if (reccuringData.recurringType === RECURRING_TYPES_V2.DAY_OF_MONTH) {
      return (
        <Box>
          <Typography sx={RescheduleStyles().captionSpan}>
            {locales[language].REPEAT_EVERY} {reccuringData.recurringFrequency} {locales[language].MONTH}{" "}
          </Typography>

          <FormControl variant="standard">
            <Select value={weekOrder} onChange={handelWeekOrderChange}>
              {WEEK.map((option) => (
                <MenuItem key={option.label} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl variant="standard">
            <Select value={weekDay} onChange={handelWeekDayChange}>
              {DAYS.map((option) => (
                <MenuItem key={option.label} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      );
    }
  };
  return (
    <Box sx={RescheduleStyles().recurringBox}>
      <Typography sx={AppointmentStyles().checkBoxTitle}>{locales[language].THIS_IS_RECURRING_EVENT} </Typography>
      {renderRecurringCriteria()}
      <Typography sx={RescheduleStyles().captionSpan}>
        {locales[language].APPOINTMENTS_REMAINING} <span style={RescheduleStyles().captionSpanData}> 5</span>
      </Typography>
    </Box>
  );
}

export default ReccuringComponent;

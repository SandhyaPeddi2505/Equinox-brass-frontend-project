import {
  ACTUAL_WEEK_VALUES,
  RECURRENT_WEEK_VALUES,
  RECURRING_TYPES,
  RECURRING_TYPES_V2_ENUM,
  constants,
  dayOfWeek,
  week
} from "@config/app-config";
import { convertDateToUTC, getDayNameFromDate, getMomentDate, getYearMonthDateFormat } from "./date";

import React from "react";
import { first as _first } from "lodash";
import ficon from "@assets/images/svg/ficon.svg";
import ficonselected from "@assets/images/svg/ficonselected.svg";
import { locales } from "@translations";
import micon from "@assets/images/svg/micon.svg";
import miconselected from "@assets/images/svg/miconselected.svg";
import moment from "moment";
import sicon from "@assets/images/svg/sicon.svg";
import siconselected from "@assets/images/svg/siconselected.svg";
import ticon from "@assets/images/svg/ticon.svg";
import ticonselected from "@assets/images/svg/ticonselected.svg";
import wicon from "@assets/images/svg/wicon.svg";
import wiconselected from "@assets/images/svg/wiconselected.svg";

export const daysCheckBoxes = [
  {
    id: 7,
    name: dayOfWeek.SUNDAY,
    icon: sicon,
    iconChecked: siconselected,
    readOnly: false,
    isChecked: false
  },
  {
    id: 1,
    name: dayOfWeek.MONDAY,
    icon: micon,
    iconChecked: miconselected,
    readOnly: false,
    isChecked: false
  },
  {
    id: 2,
    name: dayOfWeek.TUESDAY,
    icon: ticon,
    iconChecked: ticonselected,
    readOnly: false,
    isChecked: false
  },
  {
    id: 3,
    name: dayOfWeek.WEDNESDAY,
    icon: wicon,
    iconChecked: wiconselected,
    readOnly: false,
    isChecked: false
  },
  {
    id: 4,
    name: dayOfWeek.THRUSDAY,
    icon: ticon,
    iconChecked: ticonselected,
    readOnly: false,
    isChecked: false
  },
  {
    id: 5,
    name: dayOfWeek.FRIDAY,
    icon: ficon,
    iconChecked: ficonselected,
    readOnly: false,
    isChecked: false
  },
  {
    id: 6,
    name: dayOfWeek.SATURDAY,
    icon: sicon,
    iconChecked: siconselected,
    readOnly: false,
    isChecked: false
  }
];

export const renderRecurringText = (selections, recurringType, recurringFrequency, language) => {
  switch (recurringType) {
    case constants.DAY:
      return <>{selections.day > 1 ? `${selections.day} ${locales[language].DAYS}` : locales[language].DAY}</>;
    case constants.MONTH:
      let criteria = "";
      if (selections.month?.day_of_month) {
        const daysDetails = selections.month?.day_of_month;
        const weekDayString = daysCheckBoxes.find((e) => e.id === daysDetails.day)?.name;
        const order = week.find((e) => e.value === daysDetails.week)?.label;
        criteria = `${locales[language].ONTHE} ${order} ${weekDayString}`;
      } else {
        criteria = `${locales[language].ONDAY} ${selections.month?.date_of_month}`;
      }
      return (
        <>
          {recurringFrequency > 1
            ? `${recurringFrequency} ${locales[language].MONTHS} ${criteria}`
            : `${locales[language].MONTH} ${criteria}`}
        </>
      );
    case constants.WEEK:
      const selectedDays = daysCheckBoxes.filter((dayCheckBox) => selections.week.includes(dayCheckBox.id));

      let dayString = "";
      if (selectedDays.length === 7) {
        dayString = locales[language].EVERYDAY;
      } else {
        dayString = selectedDays.map((dayCheckBox, idx) => (idx > 0 ? ", " : "") + dayCheckBox.name).join("");
      }
      return (
        <>
          {recurringFrequency > 1 ? `${recurringFrequency} ${locales[language].WEEKSON} ` : ""}
          {dayString}
        </>
      );
  }
};
export function getWeekdayOccurrences(startDate, endDate, selectedWeekdays, recurrenceFrequencyInWeeks) {
  const appointmentDates = [];
  let currentDate = moment(startDate);
  const weekdays = selectedWeekdays.map((day) => (day === 7 ? 0 : day)); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  while (currentDate.isSameOrBefore(endDate)) {
    const currentDayOfWeek = currentDate.day();

    if (weekdays.includes(currentDayOfWeek)) {
      appointmentDates.push(currentDate.clone());
    }

    currentDate.add(1, "day");
    if (currentDayOfWeek === 6) {
      currentDate.add(recurrenceFrequencyInWeeks - 1, "weeks");
    }
  }

  return appointmentDates;
}

// Helper function to get  number of appointments for a given date range and recurring data
export const getNumberOfAppointments = (recurringData) => {
  let momentStartDate = moment(recurringData.start);
  const momentEndDate = moment(recurringData.end);
  let totalAppointments = 0;
  const frequency = recurringData.recurring_frequency;
  if (recurringData.recurring_type === RECURRING_TYPES.WEEK) {
    const selectedWeekdays = recurringData?.recurring_type_selections?.week;
    const occurrences = getWeekdayOccurrences(momentStartDate, momentEndDate, selectedWeekdays, Number(frequency));

    totalAppointments = occurrences?.length;
  } else if (recurringData.recurring_type === RECURRING_TYPES.DAY) {
    const daysInterval = Number(recurringData?.recurring_type_selections?.day);
    while (momentStartDate.isSameOrBefore(momentEndDate)) {
      totalAppointments++;
      momentStartDate = momentStartDate.add(daysInterval, "days");
    }
  } else if (recurringData.recurring_type === RECURRING_TYPES.MONTH) {
    const monthData = recurringData?.recurring_type_selections?.month;
    if (monthData?.date_of_month) {
      const dateOfMonth = Number(monthData?.date_of_month);
      while (momentStartDate.isSameOrBefore(momentEndDate)) {
        if (Number(getMomentDate(momentStartDate).getDate()) === dateOfMonth) {
          totalAppointments++;
        }
        momentStartDate = momentStartDate.add(1, "days");
      }
    } else if (monthData?.day_of_month) {
      // replacing 7 with 0 as in moment 0 will be considered as sunday
      const dayOfWeek = monthData?.day_of_month?.day === 7 ? 0 : monthData?.day_of_month?.day;
      const weekNumber = monthData?.day_of_month?.week;
      while (momentStartDate.isSameOrBefore(momentEndDate)) {
        const weekOccurrence = getWeekOccurrence(getMomentDate(momentStartDate));
        if (
          Number(getMomentDate(momentStartDate).getDay()) === Number(dayOfWeek) &&
          (weekOccurrence === Number(weekNumber) ||
            (weekOccurrence === 4 && !isOccurrencePossibleInDate(weekNumber, dayOfWeek, momentStartDate)))
        ) {
          totalAppointments++;
        }
        momentStartDate = momentStartDate.add(1, "days");
      }
    }
  }
  if (
    [RECURRING_TYPES.MONTH].includes(recurringData.recurring_type) &&
    Number(frequency) > 1 &&
    totalAppointments > 1
  ) {
    const appointmentsNumber = totalAppointments / Number(frequency);
    totalAppointments = appointmentsNumber % 1 === 0 ? appointmentsNumber : Math.ceil(appointmentsNumber);
  }
  return totalAppointments;
};
export const getAppointmentRecurrenceValue = (values, isActualValues) => {
  // recurrence week values
  // actual consideration in entire app : appointment payload consideration
  return isActualValues
    ? values.map((item) => ACTUAL_WEEK_VALUES[item])
    : values.map((item) => RECURRENT_WEEK_VALUES[item]);
};

export function formDateWithSameMonthAndYear(givenDateValue, date) {
  const currentDate = moment(date);
  const year = currentDate.year();
  const month = currentDate.month();

  const newDate = getMomentDate(moment([year, month, givenDateValue]));

  return newDate;
}

export function getKeyByValue(object, value) {
  for (const key in object) {
    if (object.hasOwnProperty(key) && object[key] === value) {
      return key;
    }
  }
  return null;
}
export const getStartDateBasedOnWeekDays = (weekData, inputDate) => {
  let startDate = moment(inputDate);
  weekData.sort((a, b) => a - b);

  const selectedDay = getDayNameFromDate(startDate);
  let selectedDayId = daysCheckBoxes.find((e) => e.name.toLowerCase() === selectedDay.toLowerCase())?.id;
  while (selectedDayId !== _first(weekData) && !weekData.includes(selectedDayId)) {
    startDate = startDate.add(1, "days");

    if (selectedDayId >= 7) {
      selectedDayId = 1;
    } else {
      selectedDayId++;
    }
  }
  return startDate;
};
export const getRecurringTypeData = (recurringData) => {
  let startDate = recurringData.start;
  const recurrenceType = {
    instances: 0,
    interval: recurringData.recurring_frequency,
    endsOnDate: convertDateToUTC(recurringData.end, true),
    values: []
  };
  const recurringTypeSelections = recurringData?.recurring_type_selections;
  if (recurringData.recurring_type === RECURRING_TYPES.DAY) {
    recurrenceType.typeId = RECURRING_TYPES_V2_ENUM.DAILY;
  } else if (recurringData.recurring_type === RECURRING_TYPES.WEEK) {
    recurrenceType.typeId = RECURRING_TYPES_V2_ENUM.WEEKLY;
    recurrenceType.values = getAppointmentRecurrenceValue(recurringTypeSelections.week);
    // for getting startDate
    const weekData = [...recurringTypeSelections.week];
    startDate = getStartDateBasedOnWeekDays(weekData, startDate);
  } else {
    const monthData = recurringTypeSelections?.month;
    if (monthData?.day_of_month) {
      recurrenceType.typeId = RECURRING_TYPES_V2_ENUM.DAY_OF_MONTH;
      recurrenceType.values = getAppointmentRecurrenceValue([monthData?.day_of_month?.day]);
      // for getting startDate
      startDate = getDateForOccurrenceOfDayInMonth(
        monthData?.day_of_month?.week,
        monthData?.day_of_month?.day,
        startDate
      );
      recurrenceType.weekIndex = [monthData?.day_of_month?.week];
    } else if (monthData?.date_of_month) {
      recurrenceType.typeId = RECURRING_TYPES_V2_ENUM.DATE_OF_MONTH;
      recurrenceType.values = [monthData?.date_of_month];
      // for getting startDate
      startDate = formDateWithSameMonthAndYear(monthData.date_of_month, recurringData.start);
    }
  }
  return { recurrenceType, startDate };
};

export const getAppointmentsRemainingCount = (recurringDates, appointmentDate) => {
  const formattedAppointmentDate = moment(getYearMonthDateFormat(appointmentDate));
  let count = 0;
  if (recurringDates?.length && appointmentDate) {
    recurringDates.forEach((eachDate) => {
      if (moment(eachDate).isSameOrAfter(formattedAppointmentDate)) {
        count++;
      }
    });
  }
  return count;
};
// checking whether given week occurence is possible or not in that month/year
function isOccurrencePossibleInDate(occurrence, dayOfWeek, inputDate) {
  const [year, month] = [inputDate.year(), inputDate.month()];

  const firstDayOfMonth = moment([year, month, 1]);
  const firstDayOfWeek = firstDayOfMonth.day();

  const daysInMonth = moment([year, month]).daysInMonth();

  const daysToAdd = ((dayOfWeek + 7 - firstDayOfWeek) % 7) + (occurrence - 1) * 7;
  const possibleDate = firstDayOfMonth.date() + daysToAdd;

  return possibleDate <= daysInMonth;
}

// returning  date based on given week index and day index with provided month/year
export function getDateForOccurrenceOfDayInMonth(occurrence, weekDayNumber, inputDate) {
  const dayOfWeek = weekDayNumber === 7 ? 0 : weekDayNumber;
  const date = moment(inputDate);
  const [monthIndex, targetYear] = [date.month(), date.year()];

  if (occurrence === 5 && !isOccurrencePossibleInDate(occurrence, dayOfWeek, date)) {
    return getDateForOccurrenceOfDayInMonth(occurrence - 1, weekDayNumber, inputDate);
  }
  const firstDayOfMonth = moment([targetYear, monthIndex, 1]);
  const firstDayOfWeek = (dayOfWeek - firstDayOfMonth.day() + 7) % 7;

  const daysInMonth = moment([targetYear, monthIndex]).daysInMonth();
  const targetDate = moment([targetYear, monthIndex, firstDayOfWeek + (occurrence - 1) * 7 + 1]);
  if (targetDate.date() > daysInMonth) {
    return moment([targetYear, monthIndex, daysInMonth]);
  }

  return targetDate.toDate();
}
export function getWeekOccurrence(inputDate, weekOrder, weekDayNumber) {
  const dayOfWeek = weekDayNumber === 7 ? 0 : weekDayNumber;
  const date = moment(inputDate);
  const [monthIndex, targetYear] = [date.month(), date.year()];
  const firstDayOfMonth = moment([targetYear, monthIndex, 1]);
  const daysIntoMonth = Math.floor((date - firstDayOfMonth) / (24 * 60 * 60 * 1000)) + 1;
  const weekOccurrence = Math.ceil(daysIntoMonth / 7);
  if (weekOrder === 5 && weekOccurrence === 4) {
    return weekDayNumber && !isOccurrencePossibleInDate(weekOrder, dayOfWeek, moment(date))
      ? weekOrder
      : weekOccurrence;
  }
  return weekOccurrence;
}
export const isValuePossible = (value, date) => {
  const currentDate = moment(date);
  const maxDayOfMonth = currentDate.daysInMonth();
  return value >= 1 && value <= maxDayOfMonth;
};

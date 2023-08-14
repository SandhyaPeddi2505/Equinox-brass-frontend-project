import React from "react";
import sicon from "@assets/images/svg/sicon.svg";
import micon from "@assets/images/svg/micon.svg";
import wicon from "@assets/images/svg/wicon.svg";
import ticon from "@assets/images/svg/ticon.svg";
import ficon from "@assets/images/svg/ficon.svg";
import siconselected from "@assets/images/svg/siconselected.svg";
import miconselected from "@assets/images/svg/miconselected.svg";
import wiconselected from "@assets/images/svg/wiconselected.svg";
import ticonselected from "@assets/images/svg/ticonselected.svg";
import ficonselected from "@assets/images/svg/ficonselected.svg";
import { dayOfWeek, constants, week } from "@config/app-config";
import { locales } from "@translations";
import { RECURRING_TYPES, RECURRING_TYPES_V2 } from "@config/app-config";
import { convertDateToUTC } from "./date";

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
    isChecked: true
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
            ? `${recurringFrequency} ${locales[language].MONTHS} `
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
          {recurringFrequency > 1 ? `${recurringFrequency} ${locales[language].WEEKSON}` : ""}
          {dayString}
        </>
      );
  }
};
export const getWeekdayOccurrences = (startDate, endDate, selectedWeekdays) => {
  const weekdaysOccurrences = [0, 0, 0, 0, 0, 0, 0];
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    const weekday = currentDate.getDay();
    if (selectedWeekdays.includes(weekday)) {
      weekdaysOccurrences[weekday]++;
    }
    currentDate = new Date(currentDate.setDate(currentDate.getDate() + 1));
  }

  return weekdaysOccurrences;
};

// Helper function to get the week number of the month for a given date
const getWeekNumber = (date) => {
  const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const dayOfWeek = firstDayOfMonth.getDay();
  const adjustedDate = date.getDate() + dayOfWeek - 1;
  return Math.floor(adjustedDate / 7) + 1;
};

// Helper function to get  number of appointments for a given date range and recurring data
export const getNumberOfAppointments = (recurringData) => {
  let startDate = new Date(recurringData.start);
  let endDate = new Date(recurringData.end);
  let totalAppointments = 0;
  const frequency = recurringData.recurring_frequency;
  if (recurringData.recurring_type === RECURRING_TYPES.WEEK) {
    const selectedWeekdays = recurringData?.recurring_type_selections?.week;
    const occurrences = getWeekdayOccurrences(startDate, endDate, selectedWeekdays);
    totalAppointments = occurrences.reduce((acc, count) => acc + count, 0);
  } else if (recurringData.recurring_type === RECURRING_TYPES.DAY) {
    const daysInterval = Number(recurringData?.recurring_type_selections?.day);
    while (startDate <= endDate) {
      totalAppointments++;
      startDate = new Date(startDate.setDate(startDate.getDate() + daysInterval));
    }
  } else if (recurringData.recurring_type === RECURRING_TYPES.MONTH) {
    if (recurringData?.recurring_type_selections?.date_of_month) {
      while (startDate <= endDate) {
        if (startDate.getDate() === dayOfMonth) {
          totalAppointments++;
        }
        startDate = new Date(startDate.setMonth(startDate.getMonth() + 1));
      }
    } else {
      const dayOfWeek = recurringData?.recurring_type_selections?.day_of_month?.day;
      const weekNumber = recurringData?.recurring_type_selections?.day_of_month?.week;
      while (startDate <= endDate) {
        if (startDate.getDay() === dayOfWeek && getWeekNumber(startDate) === weekNumber) {
          totalAppointments++;
        }
        startDate = new Date(startDate.setMonth(startDate.getMonth() + 1));
      }
    }
  }
  if (frequency && totalAppointments > 1) {
    totalAppointments = Math.floor(totalAppointments / frequency);
  }

  return totalAppointments;
};
export const getRecurringTypeData = (recurringData) => {
  let recurrenceType = {
    instances: 0,
    interval: recurringData.recurring_frequency,
    endsOnDate: convertDateToUTC(recurringData.end, true),
    values: []
  };
  const recurringTypeSelections = recurringData?.recurring_type_selections;
  if (recurringData.recurring_type === RECURRING_TYPES.DAY) {
    recurrenceType.type = RECURRING_TYPES_V2.DAILY;
  } else if (recurringData.recurring_type === RECURRING_TYPES.WEEK) {
    recurrenceType.type = RECURRING_TYPES_V2.WEEKLY;
    recurrenceType.values = [recurringData.week];
  } else if (recurringTypeSelections?.day_of_month) {
    recurrenceType.type = RECURRING_TYPES_V2.DAY_OF_MONTH;
    recurrenceType.values = [recurringTypeSelections?.date_of_month?.day];
    recurrenceType.weekIndex = [recurringTypeSelections?.date_of_month?.week];
  } else if (recurringTypeSelections?.date_of_month) {
    recurrenceType.type = RECURRING_TYPES_V2.DATE_OF_MONTH;
    recurrenceType.values = [recurringTypeSelections?.date_of_month];
  }
  return recurrenceType;
};

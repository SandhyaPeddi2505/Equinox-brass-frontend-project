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
import { REGEX, dayOfWeek, constants, DATE_CONFIG, days, week, months, calenderInverval } from "@config/app-config";
import { locales } from "@translations";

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
      return <>{recurringFrequency > 1 ? `${recurringFrequency} ${locales[language].MONTHS} ` : ""}</>;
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

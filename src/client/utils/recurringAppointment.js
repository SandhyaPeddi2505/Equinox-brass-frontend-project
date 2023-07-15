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
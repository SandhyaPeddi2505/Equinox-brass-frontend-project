import { DATE_CONFIG, APPOINTMENT_CONSTANSTS } from "@config/app-config";
import { renderSlot } from "./appointment";
import { getMilitaryTime, getYearMonthDateFormat } from "./date";
import { sortBy as _sortBy } from "lodash";

export const TIMESLOT_DATE = getYearMonthDateFormat(new Date(), DATE_CONFIG.YEAR_DATE_FORMAT_SLASH);

export function sortTimeSlots(timeSlots) {
  const timeToMinutes = (timeString) => {
    const [hours, minutes] = timeString.split(":").map(Number);
    return hours * 60 + minutes;
  };
  return _sortBy(timeSlots, (event) => timeToMinutes(event.startTime));
}
export function checkOverlap(slotStartTime, slotEndTime, existingStartTime, existingEndTime) {
  return (
    (slotStartTime >= existingStartTime && slotStartTime < existingEndTime) ||
    (slotEndTime > existingStartTime && slotEndTime <= existingEndTime) ||
    (slotStartTime <= existingStartTime && slotEndTime >= existingEndTime)
  );
}

export const uniqueSlotsWithOutOverlapping = (timeSlots, selectedSlots) => {
  let uniqueSlots = [];
  timeSlots.forEach((element) => {
    const isOverlap = checkOverlap;
    //filtering selected employee slots to hide overlapped slots with all practitioner
    if (
      !isOverlap ||
      (selectedSlots?.length &&
        selectedSlots.find(
          (e) =>
            e.employeeId === employeeId &&
            e.timeData.start === slotTimes.startTime &&
            e.timeData.end === slotTimes.endTime
        ))
    ) {
      uniqueSlots.push(slotTimes);
    }
  });
};
export function getUniqueSlotsWithOutOverlapping(timeSlots, selectedSlots, employeeId) {
  const uniqueSlots = [];
  if (timeSlots?.length) {
    timeSlots.forEach((eachTimeSlot) => {
      const { startTime, endTime } = eachTimeSlot;
      const givenTimeSlots = selectedSlots?.length
        ? selectedSlots.map((item) => {
            return {
              employeeId: item?.employeeId,
              timeSlot: `${renderSlot(item?.timeData?.start)} - ${renderSlot(item?.timeData?.end)}`
            };
          })
        : [];
      // Convert start and end time to Date objects
      const startDate = new Date(`${TIMESLOT_DATE} ${startTime}`);
      const endDate = new Date(`${TIMESLOT_DATE} ${endTime}`);

      const slotStartTime = new Date(startDate); // Initialize slot start time with the start date
      const slotEndTime = new Date(endDate);

      const isOverlap =
        givenTimeSlots?.length &&
        givenTimeSlots.some((existingSlot) => {
          const [existingStartTime, existingEndTime] = existingSlot?.timeSlot?.split(" - ");
          const existingStartTimeObj = new Date(`${TIMESLOT_DATE} ${existingStartTime}`);
          const existingEndTimeObj = new Date(`${TIMESLOT_DATE} ${existingEndTime}`);
          return (
            employeeId === existingSlot?.employeeId &&
            checkOverlap(slotStartTime, slotEndTime, existingStartTimeObj, existingEndTimeObj)
          );
        });
      const slotTimes = { startTime: getMilitaryTime(slotStartTime), endTime: getMilitaryTime(slotEndTime) };
      //filtering selected employee slots to hide overlapped slots with all practitioner
      if (
        !isOverlap ||
        (selectedSlots?.length &&
          selectedSlots.find(
            (e) =>
              e.employeeId === employeeId &&
              e.timeData.start === slotTimes.startTime &&
              e.timeData.end === slotTimes.endTime
          ))
      ) {
        uniqueSlots.push(slotTimes);
      }
    });
  }
  return uniqueSlots;
}
export function breakTimingsIntoSlots(timeSlot, duration, selectedSlots, employeeId) {
  const { startTime, endTime } = timeSlot;
  const dividedTimeSlots = [];
  const givenTimeSlots = selectedSlots?.length
    ? selectedSlots.map((item) => {
        return `${renderSlot(item.timeData.start)} - ${renderSlot(item.timeData.end)}`;
      })
    : [];
  // Convert start and end time to Date objects
  const startDate = new Date(`${TIMESLOT_DATE} ${startTime}`);
  const endDate = new Date(`${TIMESLOT_DATE} ${endTime}`);

  // Generate the time slots
  let slotStartTime = new Date(startDate); // Initialize slot start time with the start date
  while (slotStartTime < endDate) {
    const slotEndTime = new Date(slotStartTime.getTime() + duration * 60000);
    if (slotEndTime <= endDate) {
      const isOverlap =
        givenTimeSlots?.length &&
        givenTimeSlots.some((existingSlot) => {
          const [existingStartTime, existingEndTime] = existingSlot.split(" - ");
          const existingStartTimeObj = new Date(`${TIMESLOT_DATE} ${existingStartTime}`);
          const existingEndTimeObj = new Date(`${TIMESLOT_DATE} ${existingEndTime}`);
          return checkOverlap(slotStartTime, slotEndTime, existingStartTimeObj, existingEndTimeObj);
        });
      const slotTimes = { startTime: getMilitaryTime(slotStartTime), endTime: getMilitaryTime(slotEndTime) };
      //filtering selected employee slots to hide overlapped slots with all practitioner
      if (
        !isOverlap ||
        (selectedSlots?.length &&
          selectedSlots.find(
            (e) =>
              e.employeeId === employeeId &&
              e.timeData.start === slotTimes.startTime &&
              e.timeData.end === slotTimes.endTime
          ))
      ) {
        dividedTimeSlots.push(slotTimes);
      }
    }
    slotStartTime = new Date(slotStartTime.getTime() + APPOINTMENT_CONSTANSTS.TIME_SLOT_INTERVAL * 60000); // Increment slot start time by 30 minutes
  }
  return dividedTimeSlots;
}
export function isTimeGreaterThanOrEqual(dateString, timeString) {
  const currentTime = new Date();
  const splitString = timeString?.split(":");
  const [hours, minutes] = splitString?.length ? splitString.map(Number) : [];

  const givenTime = new Date(dateString);
  givenTime.setHours(hours);
  givenTime.setMinutes(minutes);

  return givenTime >= currentTime;
}
export const getTotalServiceDuration = (selectedService, serviceAddOns) => {
  const selectedServiceAddOns = serviceAddOns?.length
    ? serviceAddOns.filter((e) => e.serviceId === selectedService.id)
    : [];
  const selectedServiceAddOnsDuration = selectedServiceAddOns?.length
    ? selectedServiceAddOns.reduce((sum, addOn) => sum + Number(addOn.duration || 0), 0)
    : 0;
  return Number(selectedService?.duration || 0) + selectedServiceAddOnsDuration;
};

import { renderSlot } from "./appointment";
import { getMilitaryTime } from "./date";

export function checkOverlap(slotStartTime, slotEndTime, existingStartTime, existingEndTime) {
  return (
    (slotStartTime >= existingStartTime && slotStartTime < existingEndTime) ||
    (slotEndTime > existingStartTime && slotEndTime <= existingEndTime) ||
    (slotStartTime <= existingStartTime && slotEndTime >= existingEndTime)
  );
}
export function breakTimingsIntoSlots(timeSlot, duration, selectedSlots) {
  const { startTime, endTime } = timeSlot;
  const dividedTimeSlots = [];
  const givenTimeSlots = selectedSlots?.length
    ? selectedSlots.map((item) => {
        return `${renderSlot(item.timeData.start)} - ${renderSlot(item.timeData.end)}`;
      })
    : [];
  // Convert start and end time to Date objects
  const startDate = new Date(`1970/01/01 ${startTime}`);
  const endDate = new Date(`1970/01/01 ${endTime}`);

  // Generate the time slots
  let slotStartTime = new Date(startDate); // Initialize slot start time with the start date
  while (slotStartTime < endDate) {
    const slotEndTime = new Date(slotStartTime.getTime() + duration * 60000);
    const isOverlap =
      givenTimeSlots?.length &&
      givenTimeSlots.some((existingSlot) => {
        const [existingStartTime, existingEndTime] = existingSlot.split(" - ");
        const existingStartTimeObj = new Date(`1970/01/01 ${existingStartTime}`);
        const existingEndTimeObj = new Date(`1970/01/01 ${existingEndTime}`);
        return checkOverlap(slotStartTime, slotEndTime, existingStartTimeObj, existingEndTimeObj);
      });
    if (!isOverlap) {
      dividedTimeSlots.push({ startTime: getMilitaryTime(slotStartTime), endTime: getMilitaryTime(slotEndTime) });
    }

    slotStartTime = new Date(slotStartTime.getTime() + 30 * 60000); // Increment slot start time by 30 minutes
  }

  return dividedTimeSlots;
}

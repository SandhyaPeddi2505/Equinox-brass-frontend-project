import React, { useState, useEffect } from "react";
import moment from "moment";

export const useCountdown = (targetDate) => {
  let remainingTime = targetDate;
  targetDate = targetDate % 3600;
  const [countDown, setCountDown] = useState(targetDate);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountDown(--remainingTime);
    }, 1000);
    return () => clearInterval(interval);
  }, [remainingTime]);

  return getTimeValues(countDown);
};

const getTimeValues = (countDown) => {
  const hours = moment.duration(countDown, "seconds").hours();
  const minutes = moment.duration(countDown, "seconds").minutes();
  const seconds = moment.duration(countDown, "seconds").seconds();
  return [hours, minutes, seconds];
};

const formatTime = (time) => {
  time = time?.toString();
  return time?.length === 1 ? "0" + time : time;
};

export const CountdownTimer = ({ targetDate }) => {
  const [hours, minutes, seconds] = useCountdown(targetDate);
  return <span>{formatTime(hours) + "h:" + formatTime(minutes) + "m:" + formatTime(seconds) + "s"}</span>;
};

export const timeSlots = Array.from({ length: (22 - 5) * 2 + 1 }, (_, index) => {
  const totalMinutes = index * 30;
  const hours = Math.floor(totalMinutes / 60) + 5;
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
});

export const convertTimeToAMPM = (timeString) => {
  const [hours, minutes] = timeString.split(":").map(Number);
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHours = (hours % 12 || 12).toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');
  
  return `${formattedHours}:${formattedMinutes} ${ampm}`;
}

export const getTimeSlotsFromStartTime = (startTime, timeSlotsArray) => {
  const result = [];

  timeSlotsArray.forEach(slot => {
    const [slotStartHour, slotStartMinute] = slot.startTime.split(":").map(Number);
    const [slotEndHour, slotEndMinute] = slot.endTime.split(":").map(Number);

    if (startTime >= slot.startTime && startTime <= slot.endTime) {
      const startTotalMinutes = parseInt(startTime.split(":")[0]) * 60 + parseInt(startTime.split(":")[1]);
      const slotStartTotalMinutes = slotStartHour * 60 + slotStartMinute;

      // Ensure the first time slot generated starts exactly from the provided start time within the time slot
      let totalMinutes = Math.floor((startTotalMinutes - slotStartTotalMinutes) / 15) * 15 + slotStartTotalMinutes;

      // Ensure we are not generating time slots beyond the end time of the slot
      totalMinutes = Math.min(totalMinutes, slotEndHour * 60 + slotEndMinute);

      for (let minutes = totalMinutes; minutes <= slotEndHour * 60 + slotEndMinute; minutes += 15) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        result.push(`${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`);
      }
    }
  });

  return result;
}

export const rescheduleTimeSlots = Array.from(new Array(31)).map((_, index) => {
  const hour = Math.floor(index / 2) + 5;
  const minute = index % 2 === 0 ? "00" : "30";
  return `${hour.toString().padStart(2, "0")}:${minute}`;
});
function convertToMilliseconds(time) {
  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  return date.getTime();
}
export function findClosestTimeSlot() {
  const now = new Date();

  let closestTimeSlot = rescheduleTimeSlots[0];
  let closestTimeDifference = Math.abs(convertToMilliseconds(rescheduleTimeSlots[0]) - now.getTime());

  for (const timeSlot of rescheduleTimeSlots) {
    const timeDifference = Math.abs(convertToMilliseconds(timeSlot) - now.getTime());
    if (timeDifference < closestTimeDifference) {
      closestTimeSlot = timeSlot;
      closestTimeDifference = timeDifference;
    }
  }

  return closestTimeSlot;
}

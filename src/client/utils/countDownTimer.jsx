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

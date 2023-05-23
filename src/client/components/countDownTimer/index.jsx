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

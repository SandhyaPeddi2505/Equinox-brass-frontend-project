import { locales } from "@translations";

export const getEventServicesFormatted = (services, language) => {
  let serviceName = "";
  if (services?.length > 0) {
    services?.forEach((item) => {
      const addOnsLength = item?.addOn?.length;
      const addonsInfo = addOnsLength > 0 ? `+ ${addOnsLength} ${locales[language].ADDONS}` : "";
      serviceName = `${item?.name} ${addonsInfo}`;

      return serviceName;
    });
  }
  return serviceName;
};
export const getTimeDurationFormatted = (startDate, endDate) => {
  // Format start time
  const startTime = startDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  // Format end time
  const endTime = endDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  // Calculate duration in minutes
  const duration = Math.round((endDate - startDate) / 1000 / 60);

  // Construct the final output string
  return `${startTime.toUpperCase()} - ${endTime.toUpperCase()} | ${duration} Min`;
};

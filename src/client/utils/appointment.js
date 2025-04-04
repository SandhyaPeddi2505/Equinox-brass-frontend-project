import {
  ANY_PRACTITIONER_IDS,
  DATE_CONFIG,
  GRATUITY,
  GRATUITY_TYPE,
  OTHER_MEETINGS,
  SERVICE_TYPES
} from "@config/app-config";
import { find as _find, isEmpty, first as _first } from "lodash";

import Icons from "@assets/images/icons";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { locales } from "@translations";
import moment from "moment";

require("moment-timezone");
export const getGroupIconURL = (groupIconName = "na") => {
  const icn = _find(Icons, { name: groupIconName.toLowerCase() });
  return icn ? icn.url : "";
};
// BFS algorithm to find node by his ID
export const bfsSearch = (graph, targetId) => {
  const queue = [...graph];

  while (queue.length > 0) {
    const currNode = queue.shift();
    if (currNode.serviceId === targetId || currNode.id === targetId) {
      return currNode;
    }
    if (currNode.services) {
      queue.push(...currNode.services);
    }
  }
  return []; // Target node not found
};

// Get all father IDs from specific node
export const getAllFathers = (id, data, list = []) => {
  const node = bfsSearch(data, id);
  if (node.parentServiceId) {
    list.push(node.parentServiceId);

    return getAllFathers(node.parentServiceId, data, list);
  }
  return list;
};
// Get IDs of specific node
export const findServiceElementId = (value, data, list = [], searchById) => {
  for (const item of data) {
    const name = item.name.toLowerCase();
    if (searchById ? item.id === value : name.includes(value.toLowerCase())) {
      list.push(item);
    }
    if (item.services?.length) {
      findServiceElementId(value, item.services, list, searchById);
    }
  }
  return list;
};

export const getTimeSlots = (timeSlots) => {
  const data = [];
  timeSlots?.forEach((x) => {
    data.push(`${renderSlot(x.startTime)} - ${renderSlot(x.endTime)}`);
  });
  return data;
};

export const getInitials = (fullName) => {
  const names = fullName.split(" ");
  let initials = "";

  for (let i = 0; i < Math.min(2, names.length); i++) {
    const name = names[i];
    if (name.length > 0) {
      initials += name[0].toUpperCase();
    }
  }

  return initials;
};

export const renderSlot = (slot) => {
  if (slot) {
    const hour = Number(slot.substring(0, 2));
    const minutes = Number(slot.substring(3, 5));
    if (hour === 12) {
      return `${slot} PM`;
    } else if (hour >= 12) {
      return `${hour - 12}:${minutes.toString().padStart(2, "0")} PM`;
    } else {
      return `${slot} AM`;
    }
  }
};

export const convertTime12to24 = (time12h) => {
  const timeRegex = /^(0?[1-9]|1[0-2]):[0-5][0-9]\s[APap][Mm]$/; // Time format
  let tempTime = time12h;
  if (!timeRegex.test(time12h)) {
    tempTime = moment(time12h).format(DATE_CONFIG.TIME_FORMAT_AM_PM);
  }

  const [time, modifier] = tempTime.split(" ");
  let [hours, minutes] = time.split(":");
  if (hours === "12") {
    hours = "00";
  }
  if (modifier === "PM") {
    hours = parseInt(hours, 10) + 12;
  }
  return Number(hours) <= 9 && hours?.length < 2 ? `0${hours}:${minutes}` : `${hours}:${minutes}`;
};

export const getName = (userInfo) => {
  if (userInfo) {
    return `${userInfo.firstName} ${userInfo.lastName}`;
  }
};

export function getUniqueObjects(arr, propertiesToCheck = []) {
  return arr.filter((obj, index, self) => {
    // Find the index of the first occurrence of the object
    const firstIndex = self.findIndex((item) =>
      propertiesToCheck.every((property) => item[property] === obj[property])
    );
    // Return true if the current index is the same as the first index
    return index === firstIndex;
  });
}

export const getTrainerPrefColors = (genderPreference, otherAppointmentTypeId) => {
  const temp =
    otherAppointmentTypeId && otherAppointmentTypeId !== 0 ? otherAppointmentTypeId : genderPreference?.toLowerCase();
  switch (temp) {
    case "male":
      return { primaryColor: "#EDF2FA", secondaryColor: "#4F7BD0" };
    case "female":
      return { primaryColor: "#F9DBE2", secondaryColor: "#DF4970" };
    case "na":
      return { primaryColor: "#F3F1FC", secondaryColor: "#8C71DF" };
    case "non binary":
      return { primaryColor: "#F3F1FC", secondaryColor: "#8C71DF" };
    case "non-binary":
      return { primaryColor: "#F3F1FC", secondaryColor: "#8C71DF" };
    case "non_binary":
      return { primaryColor: "#F3F1FC", secondaryColor: "#8C71DF" };
    case "any":
      return { primaryColor: "#E4FAF4", secondaryColor: "#56D8B7" };
    case "request":
      return { primaryColor: "#FFDBDC", secondaryColor: "#F26469" };
    case 2:
      return { primaryColor: "#FFF2DA", secondaryColor: "#FFBF45" };
    case 1:
      return { primaryColor: "#EDEDED", secondaryColor: "#737485" };
    case 3:
      return { primaryColor: "#EDEDED", secondaryColor: "#737485" };
    default:
      return { primaryColor: "#FFF2DA", secondaryColor: "#FFBF45" };
  }
};
export const getOtherAppointmentName = (id, name) => {
  switch (id) {
    case 2:
      return name;
    default:
      return "Time Blocked";
  }
};
export const getSelectedKeyValue = (data, employeeId, serviceId) => {
  let value = "";
  if (data?.length) {
    data.forEach((element) => {
      element.services.forEach((item) => {
        if (employeeId) {
          if (
            ((item.practitioner?.id > 0 && item.practitioner?.id === employeeId) ||
              !item.practitioner ||
              item.practitioner.id < 0) &&
            item.id === serviceId
          ) {
            value = item.id;
            return "";
          }
        } else if (serviceId && item.id === serviceId && item.practitioner) {
          value = item.practitioner;
          return "";
        }
      });
    });
  }
  if (employeeId && !value) {
    value = serviceId;
  }
  return value;
};
export function getServicesTotalAmount(services, validServices, servicesWithRecurring) {
  let total = 0;
  if (services.length) {
    services.forEach((item) => {
      const validServiceData = validServices.find((e) => e.id === item.id);
      if (services.length && validServiceData) {
        const recurringService = servicesWithRecurring.find((e) => e.serviceId === item.id);
        const addons = validServiceData?.addOns;
        if (recurringService) {
          // total+ recurring service price + recurring addons price
          total = total + recurringService.recurringCharges + Number(recurringService.addOnRecurringTotalAmount || 0);
        } else {
          if (addons?.length) {
            // All addons price
            total += addons?.reduce((acc, eachAddon) => !eachAddon.isPackageAddon && acc + eachAddon.rate, 0);
          }
          if (!validServiceData?.isPackage) {
            // service price
            total += Number(item.basePrice || 0);
          }
        }
      }
    });
  }
  return total;
}
export function getServicesTotalTax(services, validServices, servicesWithRecurring, discountAmount) {
  let totalTax = 0;
  if (services.length) {
    services.forEach((item) => {
      const validServiceData = validServices.find((e) => e.id === item.id);
      if (services.length && validServiceData) {
        const recurringService = servicesWithRecurring.find((e) => e.serviceId === item.id);
        const addons = validServiceData?.addOns;
        if (recurringService) {
          // recurring service tax
          totalTax += Number(recurringService.recurringTax || 0);
        } else {
          // All addons tax
          if (addons?.length) {
            totalTax += addons.reduce((acc, eachAddon) => {
              if (!eachAddon?.isPackageAddon) {
                const addonRate = Number(eachAddon?.rate || 0);
                const addonTax = Number(eachAddon?.tax?.tax || 0);
                const discountedRate = calculateDiscount(discountAmount, addonRate, null)?.discountedTotal; // Applying discount

                acc += (addonTax * discountedRate) / 100;
              }
              return acc;
            }, 0);
          }
          if (!validServiceData?.isPackage) {
            // Service tax
            const basePrice = discountAmount
              ? calculateDiscount(discountAmount, item?.basePrice, null)?.discountedTotal
              : item?.basePrice;
            totalTax += (Number(basePrice || 0) * Number(item?.taxdetails?.tax || 0)) / 100;
          }
        }
      }
    });
  }
  return totalTax;
}

export function getPercentage(partialValue, totalValue) {
  if (partialValue && totalValue) {
    return (100 * partialValue) / totalValue;
  } else {
    return 0;
  }
}
// BFS algorithm to find node by his ID
export const bfsSearchName = (graph, targetName) => {
  const queue = graph ? [...graph] : [];

  while (queue.length > 0) {
    const currNode = queue.shift();
    if (currNode.name?.toLowerCase().includes(targetName?.toLowerCase())) {
      return currNode;
    }
    if (currNode.services?.length) {
      queue.push(...currNode.services);
    }
  }
  return []; // Target node not found
};
// Retrieve all ids from node to his children's
function getAllIds(node, idList = []) {
  if (node.name) {
    idList.push(node.name);
  }
  if (node.services?.length) {
    node.services.forEach((child) => getAllIds(child, idList));
  }
  return idList;
}
// Get IDs of all children from specific node
export const getAllChild = (data, value) => {
  return getAllIds(bfsSearchName(data, value));
};
export function getFullName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}
export function getSpecificPractioners(practitionerData, idList) {
  const filteredData = [];
  const genders = [];
  if (idList?.length) {
    ANY_PRACTITIONER_IDS.forEach((e) => {
      if (idList.filter((item) => item.id == e.id)?.length) {
        genders.push(e.name);
      }
    });
  }

  if (genders?.length && practitionerData?.length) {
    practitionerData.forEach((element) => {
      if (genders.includes(element.gender)) {
        filteredData.push(element);
      }
    });
  }
  return filteredData;
}

export const getSumOfDuration = (addOns) => {
  return `${addOns?.reduce((sum, x) => sum + Number(x?.duration || 0), 0)}`;
};

export const getCapitalizedText = (text) => {
  return text?.replace(text[0], text[0].toUpperCase());
};
export const getPriceFormat = (price) => {
  if (price && Number(price) > 0) {
    return Number(price).toFixed(2);
  }
  return 0;
};
export const getAllValidServices = (allTabsPayload, serviceAddOns, list = [], ignorePractitionerAvailability) => {
  if (allTabsPayload?.length) {
    allTabsPayload.forEach((group) => {
      if (group.services?.length) {
        group.services.forEach((item) => {
          if (!ignorePractitionerAvailability ? item.trainerPref : true) {
            const addOns = serviceAddOns?.length ? serviceAddOns.filter((e) => e.serviceId === item.id) : [];
            item.addOns = [];
            if (addOns?.length) {
              item.addOns = addOns.map((item) => {
                return {
                  id: item.id,
                  name: item.name,
                  rate: item.rate,
                  tax: item.taxdetails,
                  cleanupTime: item.cleanupTime,
                  duration: item.duration,
                  isPackageAddon: item.isPackageAddon,
                  quantity: item.quantity
                };
              });
            }
            list.push(item);
          }
        });
      }
    });
  }
  return list;
};

export const checkPractitionerData = (practitionerDetails, serviceId) => {
  let serviceData;
  if (practitionerDetails?.length) {
    practitionerDetails.forEach((group) => {
      if (group?.services?.length) {
        group.services.forEach((service) => {
          if (serviceId === service.id) {
            serviceData = service;
          }
        });
      }
    });
  }
  return serviceData;
};
export const isSlotSelected = (timeSlot, selectedSlots) => {
  const slotData = selectedSlots?.length ? selectedSlots.find((e) => e.serviceId === timeSlot.serviceId)?.timeData : {};
  return (
    slotData?.start === timeSlot.startTime &&
    slotData?.end === timeSlot.endTime &&
    slotData?.employeeId === timeSlot.employeeId
  );
};
export const isUniquePractitionerTimeSlot = (practitionerTimeSlot, selectedSlots) => {
  let isSlotAvailable = true;
  if (selectedSlots?.length && selectedSlots.filter((e) => e.employeeId === practitionerTimeSlot.employeeId)?.length) {
    const slotsData = selectedSlots.filter((e) => e.employeeId === practitionerTimeSlot.employeeId);
    if (slotsData?.length) {
      slotsData.forEach((item) => {
        if (
          item?.timeData &&
          item.timeData.start === practitionerTimeSlot.startTime &&
          item.timeData.end === practitionerTimeSlot.endTime
        ) {
          isSlotAvailable = false;
          return "";
        }
      });
    }
  }
  return isSlotAvailable;
};
export const removeItemFromArray = (items, timeSlot) => {
  const { serviceId, startTime, endTime } = timeSlot;
  const index = items.findIndex(
    (item) => item.serviceId === serviceId && item.timeData.start === startTime && item.timeData.end === endTime
  );

  if (index !== -1) {
    items.splice(index, 1);
  }
  return items;
};
export const getServiceBasedOnId = (allServices, serviceId) => {
  let serviceData;
  const getService = (group, serviceId) => {
    group.services.forEach((item) => {
      if (item && [item?.serviceId, item?.eventTypeId].includes(serviceId)) {
        serviceData = { ...item, serviceGroupName: group?.serviceGroupName };
        return "";
      }
      if (item?.services?.length) {
        getService(item, serviceId);
      }
    });
  };
  if (allServices?.length && serviceId) {
    allServices.forEach((group) => {
      if (group?.services?.length) {
        getService(group, serviceId);
      }
    });
  }
  return serviceData;
};
export const getAllParentServiceNames = (services, parentServiceIdList, list = []) => {
  if (services?.length) {
    services.forEach((item) => {
      if (parentServiceIdList.includes(item.id) || parentServiceIdList.includes(item.serviceId)) {
        if (item.displayName || item.name) {
          list.push(item.displayName || item.name);
        } else if (item.serviceName) {
          list.push(item.serviceName);
        }
      }
      return getAllParentServiceNames(item.services, parentServiceIdList, list);
    });
  }
  return list;
};

export const getFullServiceName = (service, separator) => {
  return (
    service &&
    (service?.parentServiceName
      ? service?.parentServiceName + (separator || " ") + service?.name
      : "" + service?.name || "")
  );
};

export const getOtherAppointment = (id) => {
  let name = null;
  OTHER_MEETINGS.find((m) => {
    if (m.id === id) {
      name = m.name;
    }
  });
  return name;
};
export const getAnyGenderPractitioners = (language) => {
  const anyFemalePractitioner = {
    firstName: locales[language].ANY,
    gender: "Female",
    id: -1,
    lastName: ""
  };
  const anyMalePractitioner = {
    firstName: locales[language].ANY,
    gender: "Male",
    id: -2,
    lastName: ""
  };

  const anyNonBinaryPractitioner = {
    firstName: locales[language].ANY,
    gender: "NA",
    id: -3,
    lastName: ""
  };
  return {
    anyFemalePractitioner,
    anyMalePractitioner,
    anyNonBinaryPractitioner
  };
};
export const isLessThanMinutes = (dateString, minutes = 1440) => {
  let defaultLocation = null;
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    defaultLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }
  const targetDate = moment.tz(dateString, DATE_CONFIG.DATETIME_FORMAT, defaultLocation?.timezone);
  const currentDate = moment().tz(defaultLocation?.timezone);
  return targetDate.diff(currentDate, "minutes") < minutes;
};

export const getGratuityType = (gratuityType, gratuityPercent, customGratuityValue, gratuityAmount) => {
  if (gratuityType === GRATUITY.CASH) {
    return {
      type: GRATUITY.CASH,
      typeId: GRATUITY_TYPE.CASH,
      value: 0
    };
  } else if (customGratuityValue && gratuityType === GRATUITY.DOLLAR) {
    return {
      type: GRATUITY.DOLLAR,
      typeId: GRATUITY_TYPE.DOLLAR,
      value: gratuityAmount
    };
  } else if (customGratuityValue && gratuityType === GRATUITY.CUSTOM_PERCENTAGE) {
    return {
      type: GRATUITY.PERCENT,
      typeId: GRATUITY_TYPE.PERCENT,
      value: customGratuityValue
    };
  } else {
    return {
      type: GRATUITY.PERCENT,
      typeId: GRATUITY_TYPE.PERCENT,
      value: gratuityPercent
    };
  }
};

export const isPastDate = (dateString) => {
  let defaultLocation = null;
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    defaultLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }
  const targetDate = moment.tz(dateString, DATE_CONFIG.DATETIME_FORMAT, defaultLocation?.timezone);
  const currentDate = moment().tz(defaultLocation?.timezone).startOf("day");
  return targetDate.isBefore(currentDate);
};

export const getCountryIdByCountryCode = (countries, code) => {
  return Number(Object.keys(countries).find((x) => countries[x]?.code?.toLowerCase() === code?.toLowerCase()));
};

export const getSelectedServicePackage = (servicePackageData, service, countryCode) => {
  const selectedPackageData = _first(
    servicePackageData?.filter((servicePackage) => {
      const services = _first(servicePackage?.services);
      return (
        services?.eventServiceType === SERVICE_TYPES.REGULAR &&
        servicePackage.countryCode?.toLowerCase() === countryCode?.toLowerCase() &&
        (services?.eventCode === service?.eventCode || services?.eventCode?.includes(service?.eventCode))
      );
    })
  );

  return selectedPackageData;
};

export const getAddOnsPackageData = (servicePackageData, service, countryCode) => {
  if (service?.addons && service?.addons?.length > 0) {
    const addonsData = [];
    service?.addons?.map((item) => {
      const addOnFilteredData = servicePackageData.filter((servicePackage) => {
        const services = _first(servicePackage?.services);

        return (
          services.eventServiceType === SERVICE_TYPES.ADDONS &&
          servicePackage.countryCode?.toLowerCase() === countryCode?.toLowerCase() &&
          (services?.eventCode === item?.eventCode || services?.eventCode?.includes(item?.eventCode))
        );
      });
      if (addOnFilteredData && addOnFilteredData?.length > 0) {
        addonsData.push({
          addOnQuantity: _first(addOnFilteredData)?.quantity,
          addOnName: item?.name,
          eventCode: item?.eventCode
        });
      }
    });
    return addonsData;
  }
};

export const calculateDiscount = (discount, amount, recurring) => {
  const servicesAmount = recurring !== null ? Number(recurring) : Number(amount);
  if (discount === 0) {
    return { discountedTotal: amount, discountedAmount: 0 };
  } else if (discount > 0 && (amount > 0 || recurring)) {
    const calculatedDiscountAmount = servicesAmount * (discount / 100);
    const discountedTotal = servicesAmount - calculatedDiscountAmount;
    return { discountedTotal: Number(discountedTotal), discountedAmount: Number(calculatedDiscountAmount) };
  } else {
    return { discountedTotal: 0, discountedAmount: 0 };
  }
};
export const calculateGratuityAmount = (gratuity, basePrice, totalRecuringAppointments, addons) => {
  // Default gratuity to 0 if it's undefined
  const gratuityValue = gratuity || 0;
  
  if (addons && addons.length > 0) {
    const addonsTotalRate = addons.reduce((sum, addon) => sum + addon.rate, 0);
    basePrice += addonsTotalRate;
  }
  if (totalRecuringAppointments > 0) {
    return (gratuityValue * basePrice * totalRecuringAppointments) / 100;
  }
  return (gratuityValue * basePrice) / 100;
};

import { first as _first } from "lodash";
import { getYearMonthDateFormat } from "@utils/date";
import { SERVICE_TYPES } from "@config/app-config";
import { getCountryCodeByLocationId } from "./common";

const DUMMY_DATE = getYearMonthDateFormat(new Date());

function isValueSameInAllObjects(arr, key) {
  if (arr.length === 0) {
    return false;
  }

  const targetValue = arr[0][key];

  return arr.every((obj) => obj[key] === targetValue);
}

//sorting practitioners based on startTime
const sortPractitionersByStartTime = (practitioners) => {
  practitioners.sort((a, b) => {
    if (!a.startTime) return 1;
    if (!b.startTime) return -1;
    const timeA = new Date(`${DUMMY_DATE}T${a.startTime}`);
    const timeB = new Date(`${DUMMY_DATE}T${b.startTime}`);
    return timeA - timeB;
  });
};
export const customFilterForPractitioners = (practitioners, isSelectedAny) => {
  const practitionersList = [];
  Object.keys(practitioners).forEach((eachMember) => {
    practitionersList.push({
      name: eachMember,
      timeSlots: practitioners[eachMember],
      timeslotsCount: practitioners[eachMember].length,
      startTime: _first(practitioners[eachMember])?.startTime
    });
  });
  //keeping this code for some days until we are fine with BE filtering for practitioners
  // if (isSelectedAny && Object.keys(practitioners)?.length > 1) {
  //   const isAllPractitionersTimeslotCountEqual = isValueSameInAllObjects(practitionersList, "timeslotsCount");
  //   const isAllPractitionersStartTimeEqual = isValueSameInAllObjects(practitionersList, "startTime");

  //   //sorting practitioners based on timeslot count
  //   if (!isAllPractitionersTimeslotCountEqual) {
  //     practitionersList.sort((a, b) => {
  //       // Sort based on timeslot count in descending order
  //       if (a.timeslotsCount !== b.timeslotsCount) {
  //         return b.timeslotsCount - a.timeslotsCount;
  //       }
  //       // If timeslot count is the same, sort based on startTime in descending order
  //       const timeA = a.timeSlots?.length > 0 ? new Date(`${DUMMY_DATE}T${a.timeSlots[0]}`) : null;
  //       const timeB = b.timeSlots.length > 0 ? new Date(`${DUMMY_DATE}T${b.timeSlots[0]}`) : null;
  //       return timeA - timeB;
  //     });
  //   } else if (!isAllPractitionersStartTimeEqual) {
  //     //sorting practitioners based on startTime
  //     sortPractitionersByStartTime(practitionersList);
  //   } else if (isAllPractitionersStartTimeEqual && isAllPractitionersTimeslotCountEqual) {
  //     //sort practitioners by name
  //     practitionersList.sort((a, b) => a.name.localeCompare(b.name));
  //   }
  // }
  return practitionersList;
};

// searching if service is available in direct services/packages
export const isServiceAvailableInServicePackages = (
  eventCode,
  isPackages,
  servicePackagesData,
  servicesByLocation,
  locationId
) => {
  const countryCode = getCountryCodeByLocationId(locationId);
  let serviceData;
  if (isPackages) {
    if (servicePackagesData?.length) {
      servicePackagesData.forEach((element) => {
        if (element?.countryCode?.toLowerCase() === countryCode?.toLowerCase() && element.services?.length) {
          element.services.forEach((item) => {
            if (
              item?.eventServiceType === SERVICE_TYPES.REGULAR &&
              (item?.eventCode?.includes(eventCode) || item?.eventCode === eventCode)
            ) {
              serviceData = { ...item, quantity: element.quantity, packageId: element.id };
              return "";
            }
          });
        }
      });
    }
  } else {
    function getServiceDetails(item) {
      item.services.forEach((eachService) => {
        if (eachService.eventCode === eventCode) {
          serviceData = { ...eachService, serviceGroupName: item.serviceGroupName };
          return "";
        } else if (eachService?.services?.length) {
          getServiceDetails(eachService);
        }
      });
    }
    servicesByLocation.forEach((item) => {
      if (item.services?.length) {
        getServiceDetails(item);
      }
    });
  }
  return serviceData;
};
export const isAddOnAvailableInPackages = (eventCode, servicePackagesData, locationId) => {
  const countryCode = getCountryCodeByLocationId(locationId);
  let addOnData;
  if (servicePackagesData?.length) {
    servicePackagesData.forEach((element) => {
      if (element?.countryCode.toLowerCase() === countryCode?.toLowerCase() && element.services?.length) {
        element.services.forEach((item) => {
          if (
            item.eventServiceType === SERVICE_TYPES.ADDONS &&
            (item?.eventCode?.includes(eventCode) || item?.eventCode === eventCode)
          ) {
            addOnData = { ...item, quantity: element.quantity, packageId: element.id };
            return "";
          }
        });
      }
    });
  }
  return addOnData;
};

import { first as _first, get } from "lodash";
import { locales } from "@translations";
import { GRATUITY } from "@config/app-config";

export const getCustomerName = (selectedCustomer) => {
  return get(selectedCustomer, "firstName") + " " + get(selectedCustomer, "lastName");
};
export const getLocationName = (selectedStates) => {
  return get(selectedStates, "location")
    ? get(selectedStates, "location.name") || get(selectedStates, "location.locationName")
    : "";
};
export const getServicesNames = (serviceSelectionGrouped) => {
  const remainingServiceCount = "+" + (serviceSelectionGrouped?.length - 1);
  return serviceSelectionGrouped?.length > 0
    ? `${_first(serviceSelectionGrouped)?.serviceGroupName} ${
        (serviceSelectionGrouped?.length > 1 && remainingServiceCount) || ""
      }`
    : "";
};
export const getAddonNames = (serviceAddOns) => {
  const remainingAddonCount = serviceAddOns.length > 1 ? `+${serviceAddOns.length - 1}` : "";
  return serviceAddOns.length ? _first(serviceAddOns)?.name + " " + remainingAddonCount : "";
};
export const getPractionerNames = (practitionerDetails) => {
  return practitionerDetails.map((item, index) => {
    const namesArray = item?.services?.map((it) => it.practitioner?.name?.split(" ")[0]).filter(Boolean);
    const response = namesArray?.slice(0, 2).join(", ");
    let finalResponse = response;
    if (practitionerDetails.length > 0 && response.length > 0 && index !== 0) {
      finalResponse = `, ${response}`;
    }
    const additionalCount = Math.max(namesArray?.length - 2, 0);

    return additionalCount > 0 ? `${finalResponse} , + ${additionalCount}` : finalResponse || "";
  });
};
export const hasPractitionerData = (serviceSelectionGrouped) => {
  const practitioners = [];
  serviceSelectionGrouped?.length &&
    serviceSelectionGrouped.forEach((group) => {
      if (group.services?.length) {
        group.services?.forEach((service) => {
          if (service.practitioner) {
            practitioners.push(service.practitioner);
          }
        });
      }
    });
  return practitioners;
};
export const isOptionEqualToValue = (option, value) => {
  return option.id === value.id;
};
export const isServiceSelected = (serviceSelection, service) => {
  return (
    serviceSelection?.length > 0 &&
    (Boolean(serviceSelection.find((e) => e.id === service.id)) ||
      Boolean(serviceSelection.find((e) => e.eventCode === service.eventCode)))
  );
};
export const getServicePackageNote = (servicePackagesCount, packageAddonsCount, hasDirectServices, language) => {
  const servicesText = servicePackagesCount > 1 ? locales[language].SERVICES : "";
  const serviceText = servicePackagesCount > 0 ? locales[language].SERVICE : "";
  const andText = locales[language].AND;
  const isText = locales[language].IS;
  const areText =
    servicePackagesCount > 1 || packageAddonsCount > 1 || (servicePackagesCount === 1 && packageAddonsCount === 1)
      ? locales[language].ARE
      : isText;
  const addOnsText = locales[language].ADDONS;
  const addOnText = locales[language].ADDON;
  const renderAddOnsWithText = packageAddonsCount ? andText + " " + packageAddonsCount + " " + addOnsText : " ";
  const renderAddOnWithText = packageAddonsCount ? andText + " " + packageAddonsCount + " " + addOnText : " ";
  const packageNote =
    servicePackagesCount > 0 || packageAddonsCount > 0
      ? `${
          (servicePackagesCount > 1 &&
            packageAddonsCount > 1 &&
            `${servicesText} ${renderAddOnsWithText} ${locales[language].ARE}`) ||
          (servicePackagesCount === 1 &&
            packageAddonsCount > 1 &&
            `${serviceText} ${renderAddOnsWithText} ${locales[language].ARE}`) ||
          (servicePackagesCount > 1 &&
            packageAddonsCount === 1 &&
            `${servicesText} ${renderAddOnWithText} ${locales[language].ARE}`) ||
          `${serviceText} ${renderAddOnWithText} ${areText}`
        }
   ${locales[language].SERVICE_PACKAGE_NOTE_1}
   ${
     (hasDirectServices &&
       ` ${locales[language].SERVICE_PACKAGE_NOTE_2} ${locales[language].SERVICE_PACKAGE_NOTE_3} ${locales[language].SERVICE_PACKAGE_NOTE_4}`) ||
     ""
   }`
      : "";
  return packageNote;
};
export const isDisableGratuitySave = (gratuityDetails, gratuityData) => {
  return (
    gratuityDetails?.type === gratuityData?.paymentType?.toLowerCase() &&
    (GRATUITY.CASH === gratuityDetails?.type ||
      (GRATUITY.PERCENT === gratuityData?.paymentType?.toLowerCase()
        ? Number(gratuityData?.percentage || 0) === Number(gratuityDetails?.value || 0)
        : GRATUITY.DOLLAR === gratuityData?.paymentType?.toLowerCase() &&
          Number(gratuityData?.gratuityAmount || 0) === Number(gratuityDetails?.value || 0)))
  );
};

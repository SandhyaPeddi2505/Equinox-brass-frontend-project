import { first as _first, get } from "lodash";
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
  let practitioners = [];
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

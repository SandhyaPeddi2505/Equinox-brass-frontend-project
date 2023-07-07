import Icons from "@assets/images/icons";
import { find as _find } from "lodash";
import { ANY_PRACTITIONER_IDS } from "../../../config/app-config";

export const getGroupIconURL = (groupIconName = "na") => {
  const icn = _find(Icons, { name: groupIconName.toLowerCase() });
  return icn ? icn.url : "";
};
//BFS algorithm to find node by his ID
export const bfsSearch = (graph, targetId) => {
  const queue = [...graph];

  while (queue.length > 0) {
    const currNode = queue.shift();
    if (currNode.serviceId === targetId) {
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
export const findServiceElementId = (value, data, list = []) => {
  for (let item of data) {
    const name = item.serviceName.toLowerCase();
    if (name.includes(value.toLowerCase())) {
      list.push(item);
    }
    if (item.services?.length) {
      findServiceElementId(value, item.services, list);
    }
  }
  return list;
};

export const getTimeSlots = (timeSlots) => {
  const data = [];
  timeSlots?.forEach((x) => {
    data.push(`${x.startTime} - ${x.endTime}`);
  });
  return data;
};

export const getInitials = (fullName) => {
  const names = fullName.split(" ");
  let initials = "";

  for (let i = 0; i < names.length; i++) {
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
    return hour === 12 ? `${slot} PM` : hour >= 12 ? `${hour - 12}:${minutes > 0 ? minutes : "00"} PM` : `${slot} AM`;
  }
};

export const getName = (userInfo) => {
  if (userInfo) {
    return `${userInfo.lastName} ${userInfo.firstName}`;
  }
};

export function getUniqueObjects(arr, propertiesToCheck = []) {
  return arr.filter((obj, index, self) => {
    // Find the index of the first occurrence of the object
    const firstIndex = self.findIndex(
      (item) =>
        propertiesToCheck?.length &&
        item[propertiesToCheck[0]] === obj[propertiesToCheck[0]] &&
        item[propertiesToCheck[1]] === obj[propertiesToCheck[1]] &&
        item[propertiesToCheck[2]] === obj[propertiesToCheck[2]]
    );

    // Return true if the current index is the same as the first index
    return index === firstIndex;
  });
}

export const getTrainerPrefColors = (genderPreference) => {
  switch (genderPreference) {
    case "Male":
      return { primaryColor: "#EDF2FA", secondaryColor: "#4F7BD0" };
    case "Female":
      return { primaryColor: "#F9DBE2", secondaryColor: "#DF4970" };
    case "Non Binary":
      return { primaryColor: "#F3F1FC", secondaryColor: "#8C71DF" };
    case "Any":
      return { primaryColor: "#E4FAF4", secondaryColor: "#56D8B7" };
    case "Request":
      return { primaryColor: "#FFDBDC", secondaryColor: "#F26469" };
    default:
      return { primaryColor: "#FFF2DA", secondaryColor: "#FFBF45" };
  }
};
export const getSelectedKeyValue = (data, employeeId, serviceId) => {
  let value = "";
  if (data?.length) {
    data.forEach((element) => {
      element.services.forEach((item) => {
        if (employeeId) {
          if (
            (item.practitioner?.id > 0 && item.practitioner?.id === employeeId) ||
            ((!item.practitioner || item.practitioner.id < 0) && item.serviceId === serviceId)
          ) {
            value = item.serviceId;
            return "";
          }
        } else if (serviceId) {
          if (item.serviceId === serviceId) {
            value = item.practitioner;
            return "";
          }
        }
      });
    });
  }
  return value;
};
export function getServicesTotalAmount(services) {
  let total = 0;
  if (services.length) {
    services.forEach((item) => {
      total += item.basePrice;
    });
  }
  return total;
}

//BFS algorithm to find node by his ID
export const bfsSearchName = (graph, targetName) => {
  const queue = graph ? [...graph] : [];

  while (queue.length > 0) {
    const currNode = queue.shift();
    if (currNode.serviceName?.toLowerCase().includes(targetName?.toLowerCase())) {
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
  if (node.serviceName) {
    idList.push(node.serviceName);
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
  let filteredData = [];
  let genders = [];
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

export const filterServicePackages = (services) => {
  let grouped_data = [];
  if (services.length) {
    const packages = services.filter((e) => e.isPackage);
    grouped_data = _.groupBy(packages, "packageId");
  }
  return grouped_data;
};
export const filterDirectServices = (services) => {
  let directServices = [];
  if (services.length) {
    directServices = services.filter((e) => !e.isPackage);
  }
  return directServices;
};
export const getSumOfDuration = (addOns) => {
  return `${addOns?.reduce((sum, x) => sum + parseInt(x?.duration?.substring(0, x?.duration?.length - 1)), 0)}m `;
};

export const getCapitalizedText = (text) => {
  return text?.replace(text[0], text[0].toUpperCase());
};

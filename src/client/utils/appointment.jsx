import Icons from "@assets/images/icons";
import { find as _find } from "lodash";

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
  if (node.parent) {
    list.push(node.parent);

    return getAllFathers(node.parent, data, list);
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
// Get IDs of all children from specific node
export const getAllChild = (id, data) => {
  return getAllIds(bfsSearch(data, id));
};

export const getTimeSlots = (timeSlots) => {
  const data = [];
  timeSlots.forEach((x) => {
    data.push(`${x.start} - ${x.end}`);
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
import Icons from "@assets/images/icons";
import { find as _find } from "lodash";

export const getGroupIconURL = (groupIconName = "na") => {
  const icn = _find(Icons, { name: groupIconName.toLowerCase() });
  return icn ? icn.url : "";
};

export const renderSlot = (slot) => {
  if (slot) {
    const hour = Number(slot.substring(0, 2));
    const minutes = Number(slot.substring(3, 5));
    return hour === 12 ? `${slot} PM` : hour >= 12 ? `${hour - 12}:${minutes} PM` : `${slot} AM`;
  }
};
export const getName = (userInfo) => {
  if (userInfo) {
    return `${userInfo.lastName} ${userInfo.firstName}`;
  }
};

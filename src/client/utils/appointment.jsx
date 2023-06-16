import Icons from "@assets/images/icons";
import { find as _find } from "lodash";

export const getGroupIconURL = (groupIconName = "na") => {
  const icn = _find(Icons, { name: groupIconName.toLowerCase() });
  return icn ? icn.url : "";
};

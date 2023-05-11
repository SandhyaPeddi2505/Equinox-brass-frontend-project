import { useDispatch, useSelector } from "react-redux";

import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import React from "react";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../practitionerStyles";
import { successMessage } from "@config/app-config";
import { updateServices } from "@redux/slices/technicianSlice";

const PractitionerServices = (props) => {
  const dispatch = useDispatch();
  const { technicianDetails, selectedLocation } = props;
  console.log(selectedLocation)
  const getSelectedIds = () => {
    const selectedLoc = technicianDetails?.locations?.filter((loc) => {
      if (String(loc.id) === String(selectedLocation)) {
        return loc;
      }
    });
    console.log(selectedLoc)
    const selected = [];
    if (selectedLoc?.length !== 0) {
      selectedLoc &&
        selectedLoc[0].services.map((ser) => {
          ser.services.map((s) => {
            const numericId = Number(s.id);
            selected.push(numericId);
          });
        });
    }
    return selected;
  };

  const selectedIds = getSelectedIds();
  const saveCompleData = (data, services) => {
    const payload = [];
    services?.map((service) => {
      const serviceGroupID = service.id;
      const selectedServiceIDs = [];
      service?.subGroup?.map((subGroup) => {
        data?.map((id) => {
          if (id === subGroup.id) {
            selectedServiceIDs.push(id);
          }
        });
      });
      if (selectedServiceIDs.length > 0) {
        payload.push({ serviceGroupID, selectedServiceIDs });
      }
    });
    const finalPayload = {
      employeeId: technicianDetails?.employeeId,
      selectedLocation,
      selectedservices: payload
    };
    dispatch(updateServices(finalPayload))
      .unwrap()
      .then((response) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.employeeDetailsUpdate,
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  return (
    selectedIds.length > 0 && (
      <GroupwiseCheckBoxes saveCheckBoxData={saveCompleData} type="all" selectedDataIDs={selectedIds} />
    )
  );
};

export default PractitionerServices;

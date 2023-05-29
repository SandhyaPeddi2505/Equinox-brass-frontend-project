import { useDispatch, useSelector } from "react-redux";
import GroupwiseCheckBoxes from "../common/groupwiseCheckbox";
import React, { useState } from "react";
import { showSnackBar } from "@redux/slices/global";
import { successMessage } from "@config/app-config";
import { updateServices } from "@redux/slices/technicianSlice";

const PractitionerServices = (props) => {
  const [isLoading, setIsLoading] = useState();
  const dispatch = useDispatch();
  const { technicianDetails, selectedLocation, getTechniciansData } = props;
  const getSelectedIds = () => {
    const selectedLoc = technicianDetails?.locations?.filter((loc) => {
      if (String(loc.id) === String(selectedLocation)) {
        return loc;
      }
    });
    const selected = [];
    if (selectedLoc?.length !== 0) {
      selectedLoc &&
        selectedLoc[0].services?.map((ser) => {
          ser.subGroup.map((s) => {
            const numericId = Number(s.id);
            selected.push(numericId);
          });
        });
    }
    return selected;
  };

  const selectedIds = getSelectedIds();
  const saveCompleData = (data, services) => {
    setIsLoading(true);
    const payload = [];
    services?.map((service) => {
      const serviceGroupId = service.serviceGroupId;
      const selectedServiceIds = [];
      service?.services?.map((subGroup) => {
        data?.map((id) => {
          if (id === subGroup.serviceId) {
            selectedServiceIds.push(id);
          }
        });
      });
      if (selectedServiceIds.length > 0) {
        payload.push({ serviceGroupId, selectedServiceIds });
      }
    });
    const finalPayload = {
      employeeId: technicianDetails?.employeeId,
      location: selectedLocation,
      services: payload,
      createdBy: "string",
      createdOn: "2023-05-25T08:27:32.172Z",
      modifiedOn: "2023-05-25T08:27:32.172Z",
      modifiedBy: "string"
    };
    dispatch(updateServices(finalPayload))
      .unwrap()
      .then((response) => {
        getTechniciansData();
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.employeeDetailsUpdate,
            type: "success"
          })
        );
      })
      .catch((err) => {
        getTechniciansData();
        setIsLoading(false);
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
    !isLoading && (
      <GroupwiseCheckBoxes
        saveCheckBoxData={saveCompleData}
        isLoading={isLoading}
        type="ALL"
        selectedDataIDs={selectedIds}
        editable={true}
      />
    )
  );
};

export default PractitionerServices;

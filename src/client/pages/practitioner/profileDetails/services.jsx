import { useDispatch, useSelector } from "react-redux";
import GroupwiseCheckBoxes from "../common/groupwiseCheckbox";
import React, { useState } from "react";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { successMessage } from "@config/app-config";
import { updateServices } from "@redux/slices/technicianSlice";

const PractitionerServices = (props) => {
  const dispatch = useDispatch();
  const { technicianDetails, selectedLocation, getTechniciansData, isLoading, setIsLoading, data } = props;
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
  const uniqueIds = [...new Set(selectedIds)];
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
      locationId: selectedLocation,
      services: payload,
      createdBy: "string",
      createdOn: moment.utc(moment().utc()).format(),
      modifiedOn: moment.utc(moment().utc()).format(),
      modifiedBy: "string"
    };
    dispatch(updateServices(finalPayload))
      .unwrap()
      .then((response) => {
        getTechniciansData(true);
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
        getTechniciansData(true);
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
    <>
      {!isLoading && uniqueIds.length > 0 && (
        <GroupwiseCheckBoxes
          saveCheckBoxData={saveCompleData}
          isLoading={isLoading}
          type="ALL"
          selectedDataIDs={uniqueIds}
          editable={true}
          getTechniciansData={getTechniciansData}
          servicesData={data}
        />
      )}
      {!isLoading && uniqueIds.length < 1 && (
        <GroupwiseCheckBoxes
          saveCheckBoxData={saveCompleData}
          isLoading={isLoading}
          type="ALL"
          selectedDataIDs={[]}
          editable={true}
          servicesData={data}
        />
      )}
    </>
  );
};

export default PractitionerServices;

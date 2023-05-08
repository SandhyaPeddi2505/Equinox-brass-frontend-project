import React, { useState } from "react";
import {
  Dialog,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AddNewServiceForm from "@pages/services/main/AddNewServiceForm"
import Stepper from "@components/stepper";
import dialogStyle from "../ServicesStyleConstants"
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import { addServicesData } from "@redux/slices/services.slice";
import Table from "@pages/services/table";
import addOnsData from "@utils/services.json";

const AddNewServiceDialog = ({open, handleClose, serviceGroup}) => {
  const [isLoading, setLoading] = useState(false);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  const saveAddOnsData = (data) => {
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
      dispatch(addServicesData(data));
  };
  const stepDefinations = [
    {stepCount: 0, caption: "Details", renderComponent: <AddNewServiceForm serviceGroup={serviceGroup} handleClose={handleClose} setLoading={setLoading}/>},
    {stepCount: 1, caption: "Locations", renderComponent: <Table locationDetailsData={locationDetailsData}/>},
    {stepCount: 2, caption: "Add Ons", renderComponent: <GroupwiseCheckBoxes checkBoxData={addOnsData} saveCheckBoxData={saveAddOnsData} type="addOn"
    currentDataID={3} selectedDataIDs={[8, 10]}/>},
    {stepCount: 3, caption: "Complimentry", renderComponent: <GroupwiseCheckBoxes checkBoxData={addOnsData} saveCheckBoxData={saveCompleData} type="regular"
    currentDataID={3} selectedDataIDs={[9]}/>}
  ]

  return <>
        <Dialog
          open={open}
          loading={isLoading}
          sx={dialogStyle().dialogBoxWidth}
          maxWidth={dialogStyle().dialogBoxMaxWidth}
          onClose={handleClose}
          PaperProps={dialogStyle().dialogBoxPaperProps}
        >
          <Stepper stepDefinations={stepDefinations} handleClose={handleClose}/>
        </Dialog>
  </>
}

export default AddNewServiceDialog;

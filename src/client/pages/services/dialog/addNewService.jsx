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
import { locales } from "@translations";

const AddNewServiceDialog = ({open, handleClose, serviceGroup}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = new useDispatch();
  const [isLoading, setLoading] = useState(false);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  const saveAddOnsData = (data) => {
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
      dispatch(addServicesData(data));
  };

  const stepDefinations = [
    {stepCount: 0, caption: locales[language].DETAILS, renderComponent: <AddNewServiceForm serviceGroup={serviceGroup} handleClose={handleClose} setLoading={setLoading}/>},
    {stepCount: 1, caption: locales[language].LOCATIONS, renderComponent: <Table locationDetailsData={locationDetailsData}/>},
    {stepCount: 2, caption: locales[language].ADDONS, renderComponent: <GroupwiseCheckBoxes checkBoxData={addOnsData} saveCheckBoxData={saveAddOnsData} type="addOn"
    currentDataID={3} selectedDataIDs={[8, 10]}/>},
    {stepCount: 3, caption: locales[language].ADDONS, renderComponent: <GroupwiseCheckBoxes checkBoxData={addOnsData} saveCheckBoxData={saveCompleData} type="regular"
    currentDataID={3} selectedDataIDs={[9]}/>}
  ]

  return <>
        <Dialog
          open={open}
          loading={isLoading}
          maxWidth={dialogStyle().dialogBoxMaxWidth}
          onClose={handleClose}
          PaperProps={dialogStyle().dialogBoxPaperProps}
          fullWidth
        >
          <Stepper stepDefinations={stepDefinations} handleClose={handleClose}/>
        </Dialog>
  </>
}

export default AddNewServiceDialog;

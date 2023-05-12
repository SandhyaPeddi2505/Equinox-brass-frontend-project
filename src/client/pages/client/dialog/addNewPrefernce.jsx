import React, { useState } from "react";
import { Button, Dialog, DialogActions } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import Stepper from "@components/stepper";
import dialogStyle from "../ClientStyleConstants";
import AddLocationPreference from "../components/addLocationPreference";
import SelectPractitionerPreference from "../components/selectPractitionerPreference";

const AddNewPreference = ({ open, handleClose, serviceGroup }) => {
  console.log("🖖 ~ file: addNewPrefernce.jsx:10 ~ AddNewPreference ~ serviceGroup:", serviceGroup);
  const [isLoading, setLoading] = useState(false);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  const stepDefinations = [
    {
      stepCount: 0,
      caption: "Select Location",
      renderComponent: (
        <AddLocationPreference serviceGroup={serviceGroup} handleClose={handleClose} setLoading={setLoading} />
      )
    },
    {
      stepCount: 1,
      caption: "Select Practitioner",
      renderComponent: <SelectPractitionerPreference locationDetailsData={locationDetailsData} />
    }
  ];

  return (
    <>
      <Dialog
        open={open}
        loading={isLoading}
        maxWidth={dialogStyle().dialogBoxMaxWidth}
        onClose={handleClose}
        PaperProps={dialogStyle().dialogBoxPaperProps}
        fullWidth
      >
        <Stepper stepDefinations={stepDefinations} handleClose={handleClose} />
      </Dialog>
    </>
  );
};

export default AddNewPreference;

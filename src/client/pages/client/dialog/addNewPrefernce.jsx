import React, { useState } from "react";
import { Button, Dialog, DialogActions } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import Stepper from "@components/stepper";
import dialogStyle from "../ClientStyleConstants";
import AddLocationPreference from "../components/addLocationPreference";
import SelectPractitionerPreference from "../components/selectPractitionerPreference";

const AddNewPreference = ({ open, handleClose, serviceGroup }) => {
  const [isLoading, setLoading] = useState(false);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);
  console.log("🖖 ~ file: addNewPrefernce.jsx:12 ~ AddNewPreference ~ locationDetailsData:", locationDetailsData);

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
      renderComponent: <SelectPractitionerPreference />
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
        <Stepper
          stepDefinations={stepDefinations}
          handleClose={() => console.log("asdf")}
          submitButtonText="CREATE_SERVICE"
          // showBackButton={true}
        />
      </Dialog>
    </>
  );
};

export default AddNewPreference;

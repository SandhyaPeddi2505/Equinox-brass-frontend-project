import React, { useState } from "react";
import { Dialog } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AddNewServiceForm from "@pages/services/main/AddNewServiceForm";
import Stepper from "@components/stepper";
import dialogStyle from "../ServicesStyleConstants";
import Table from "@pages/services/table";

const AddNewPreference = ({ open, handleClose, serviceGroup }) => {
  const [isLoading, setLoading] = useState(false);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  const stepDefinations = [
    {
      stepCount: 0,
      caption: "Select Location",
      renderComponent: (
        <AddNewServiceForm serviceGroup={serviceGroup} handleClose={handleClose} setLoading={setLoading} />
      )
    },
    {
      stepCount: 1,
      caption: "Select Practitioner",
      renderComponent: <Table locationDetailsData={locationDetailsData} />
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

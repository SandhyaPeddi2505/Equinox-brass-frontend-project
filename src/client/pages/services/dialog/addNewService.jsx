import React from "react";
import {
  Dialog,
} from "@mui/material";
import AddNewServiceForm from "@pages/services/main/AddNewServiceForm"
import Stepper from "@components/stepper";
import dialogStyle from "../ServicesStyleConstants"

const AddNewServiceDialog = ({open, handleClose}) => {
  const stepDefinations = [
    {stepCount: 0, caption: "Details", renderComponent: <AddNewServiceForm/>},
    {stepCount: 1, caption: "Locations", renderComponent: <AddNewServiceForm/>},
    {stepCount: 2, caption: "Add Ons", renderComponent: <AddNewServiceForm/>},
    {stepCount: 3, caption: "Complimentry", renderComponent: <AddNewServiceForm/>}
  ]

  return <>
        <Dialog
          open={open}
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

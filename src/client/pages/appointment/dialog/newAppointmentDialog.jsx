import "../index.scss";

import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Dialog } from "@mui/material";
import NewAppointment from "@pages/appointment/components/newAppointment.jsx";
import NewAppointmentDetails from "@pages/appointment/components/newAppointmentDetails.jsx";
import SelectDateTime from "@pages/appointment/components/selectDateTime.jsx";
import SelectLocation from "@pages/appointment/components/selectLocation.jsx";
import SelectPractitioner from "../components/selectPractitioner";
import SelectServices from "../components/selectServices";
import Stepper from "@components/stepper";
import { addServicesData } from "@redux/slices/services.slice";
import { createServiceDetails } from "@redux/slices/serviceDetails";
import dialogStyle from "../AppointmentStyleConstants";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";

const NewAppointmentDialog = ({ isOpen, onClose, open, handleClose, serviceGroup }) => {
  const formRef = useRef();
  const globalReducer = useSelector((state) => state.globalReducer);

  const { handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",
      serviceGroupId: "",
      description: "",
      serviceType: "regular",
      basePrice: null,
      serviceCode: "",
      isPricingByLocation: null,
      duration: null,
      preparationTime: null,
      cleanUpTime: null,
      instructions: "",
      locationDefault: null,
      addOns: null,
      complementaryServices: null
    }
  });

  const stepDefinations = [
    {
      stepCount: 0,
      caption: "Search Customer",
      renderComponent: <NewAppointmentDetails />
    },
    {
      stepCount: 1,
      caption: "Select Location",
      renderComponent: <SelectLocation />
    },
    {
      stepCount: 2,
      caption: "Select Services",
      renderComponent: <SelectServices />
    },
    {
      stepCount: 3,
      caption: "Select Practitioner",
      renderComponent: <SelectPractitioner />
    },
    {
      stepCount: 4,
      caption: "Select Date & Time",
      renderComponent: <SelectDateTime />
    }
  ];

  return (
    <>
      <Dialog
        maxWidth={dialogStyle().dialogBoxMaxWidth}
        PaperProps={dialogStyle().dialogBoxPaperProps}
        fullWidth
        open={isOpen}
        onClose={onClose}
      >
        <Stepper stepDefinations={stepDefinations} handleClose={handleClose} />
      </Dialog>
    </>
  );
};
export default NewAppointmentDialog;

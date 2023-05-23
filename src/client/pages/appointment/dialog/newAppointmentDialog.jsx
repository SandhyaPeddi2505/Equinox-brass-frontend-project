import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { Dialog, Container } from "@mui/material";
import Stepper from "@components/stepper";
import dialogStyle from "../AppointmentStyleConstants";
import NewAppointment from "@pages/appointment/components/newAppointment.jsx";
import { useDispatch, useSelector } from "react-redux";
// import dialogStyle from "../ServicesStyleConstants";
import { createServiceDetails } from "@redux/slices/serviceDetails";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";
import { addServicesData } from "@redux/slices/services.slice";
import "../index.scss";
import { locales } from "@translations";
const AddNotes = ({ isOpen, onClose, open, handleClose, serviceGroup }) => {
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
      renderComponent: <NewAppointment />
    },
    {
      stepCount: 1,
      caption: "Select Location",
      renderComponent: "kjhs "
    },
    {
      stepCount: 2,
      caption: "Select Practitioner",
      renderComponent: "ddd"
    },
    {
      stepCount: 3,
      caption: "Select Date & Time",
      renderComponent: "kjhs "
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
export default AddNotes;

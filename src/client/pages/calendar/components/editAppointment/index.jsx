import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { Dialog, DialogContent, Divider } from "@mui/material";
import EditServices from "./editServices";
import EditAddons from "./editAddons";
import Title from "./Title";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import Stepper from "./stepper";
import { isEmpty as _isEmpty } from "lodash";
import { areArraysOfObjectsEqual } from "../../../../utils/calender";

function EditExistingServices({ appointmentDetails, handleClose }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const appointmentDate = appointmentDetails?.appointmentDate;
  const customerData = appointmentDetails?.customer;
  const practitionerData = appointmentDetails?.customer?.serviceDetail?.practitioner;
  const { control, handleSubmit, watch, setValue } = useForm({ mode: "onChange" });

  const [selectedServiceData, setSelectedServiceData] = useState(null);
  const [serviceAddOns, setServiceAddOns] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [expanded, setExpanded] = useState([]);
  const formRef = useRef();

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && !_isEmpty(customerData)) {
      setValue("service", customerData?.serviceDetail?.id?.toString());
      setExpanded([appointmentDetails?.parentServiceId]);
      if (customerData?.serviceDetail?.addons?.length)
        setServiceAddOns(
          customerData?.serviceDetail?.addons.map((item) => {
            return { ...item, serviceId: customerData?.serviceDetail?.id };
          })
        );
    }
  }, [appointmentDetails, customerData]);
  const onSubmit = (data) => {
    console.log(data, serviceAddOns);
    handleClose();
  };
  const selectedService = watch("service");

  const handleAddOnChange = (addon) => {
    const index = serviceAddOns.findIndex((item) => item.id === addon.id && item.serviceId === addon.serviceId);
    if (serviceAddOns?.length && index !== -1) {
      serviceAddOns.splice(index, 1);
      setServiceAddOns([...serviceAddOns]);
    } else {
      setServiceAddOns((prev) => [...prev].concat(addon));
    }
  };

  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SERVICES,
      renderComponent: (
        <EditServices
          control={control}
          appointmentDetails={appointmentDetails}
          practitionerData={practitionerData}
          selectedService={selectedService}
          setSelectedServiceData={setSelectedServiceData}
          setExpanded={setExpanded}
          expanded={expanded}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].ADDONS,
      renderComponent: (
        <EditAddons
          selectedServicesList={[{ id: selectedService }]}
          serviceAddOns={serviceAddOns}
          handleAddOnChange={handleAddOnChange}
          serviceSelection={[{ ...selectedServiceData, parentServiceName: selectedServiceData?.masterServicesName }]}
          locationId={appointmentDetails?.locationId}
          hideSearch={true}
        />
      )
    }
  ];
  const maxStepsCount = stepDefinations && stepDefinations?.length - 1;

  const onSubmitCallBack = (proceed) => {
    if (currentStep < maxStepsCount) {
      typeof proceed === "function" && proceed();
    } else {
      formRef.current.requestSubmit();
    }
  };
  const isDisableSubmitButton = () => {
    const existingAddons = customerData?.serviceDetail?.addons.map((item) => {
      return { id: item.id };
    });
    const newAddons = serviceAddOns?.map((item) => {
      return { id: item.id };
    });
    return currentStep === 0
      ? !Number(selectedService)
      : customerData?.serviceDetail?.addons?.length > 0 && areArraysOfObjectsEqual(existingAddons, newAddons);
  };

  return (
    <Dialog
      disableEscapeKeyDown
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={DialogStyles().dialogBoxPaperProps}
    >
      <Title
        isServices={currentStep === 0}
        customerData={customerData}
        appointmentDate={appointmentDate}
        practitionerData={practitionerData}
        handleClose={handleClose}
      />
      <DialogContent sx={{ paddingTop: "0" }}>
        <Divider />
        <form onSubmit={handleSubmit(onSubmit)} ref={formRef}>
          <Stepper
            stepDefinations={stepDefinations}
            submitButtonCallBack={onSubmitCallBack}
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
            isDisableSubmitButton={isDisableSubmitButton()}
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default EditExistingServices;

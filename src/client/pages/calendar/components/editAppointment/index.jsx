import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { Dialog, DialogContent, Divider, Typography } from "@mui/material";
import EditServices from "./editServices";
import EditAddons from "./editAddons";
import Title from "./Title";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import Stepper from "./stepper";
import { isEmpty as _isEmpty, first as _first } from "lodash";
import { areArraysOfObjectsEqual } from "../../../../utils/calender";
import RescheduleStyles from "@pages/appointment/dialog/rescheduleAppointment/RescheduleStyles";
import EditBookingSummary from "./editBookingSummary";
import { SERVICE_TYPES } from "@config/app-config";

function EditExistingServices({
  appointmentDetails,
  handleClose,
  currentStepInParent,
  servicePackageData,
  currencyCode,
  gratuityData
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const appointmentDate = appointmentDetails?.appointmentDate;
  const customerData = appointmentDetails?.customer;
  const practitionerData = appointmentDetails?.customer?.serviceDetail?.practitioner;
  const { control, handleSubmit, watch, setValue } = useForm({ mode: "onChange" });

  const [selectedServiceData, setSelectedServiceData] = useState(null);
  const [serviceAddOns, setServiceAddOns] = useState([]);
  const [currentStep, setCurrentStep] = useState(currentStepInParent);
  const [expanded, setExpanded] = useState([]);
  const formRef = useRef();

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && !_isEmpty(customerData)) {
      setValue("service", customerData?.serviceDetail?.id?.toString());
      setExpanded([appointmentDetails?.parentServiceId]);
      setSelectedServiceData({
        ...customerData?.serviceDetail,
        parentServiceName: appointmentDetails?.parentServiceName
      });
      if (customerData?.serviceDetail?.addons?.length)
        setServiceAddOns(
          customerData?.serviceDetail?.addons.map((item) => {
            return { ...item, serviceId: customerData?.serviceDetail?.id };
          })
        );
    }
  }, [appointmentDetails, customerData]);

  const onSubmit = (data) => {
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
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const countryId = _first(locations?.filter((location) => location.id === appointmentDetails?.locationId))?.countryId;

  const isServiceOrAddonAvailableInPackages = (eventCode, isAddon) => {
    let serviceData;

    servicePackageData.forEach((element) => {
      if (element?.countryCode.toLowerCase() === countries[countryId]?.code.toLowerCase() && element.services?.length) {
        element.services.forEach((item) => {
          if (
            isAddon
              ? item.eventServiceType === SERVICE_TYPES.ADDONS
              : item.eventServiceType === SERVICE_TYPES.REGULAR &&
                (item?.eventCode?.includes(eventCode) || item?.eventCode === eventCode)
          ) {
            serviceData = { ...item, quantity: element.quantity, packageId: element.id };
            return "";
          }
        });
      }
    });
    return serviceData;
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
          servicePackageData={servicePackageData}
          isServiceOrAddonAvailableInPackages={isServiceOrAddonAvailableInPackages}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].ADDONS,
      renderComponent: (
        <EditAddons
          selectedServiceData={selectedServiceData}
          serviceAddOns={serviceAddOns}
          handleAddOnChange={handleAddOnChange}
          serviceSelection={[{ ...selectedServiceData }]}
          locationId={appointmentDetails?.locationId}
          appointmentDetails={appointmentDetails}
          practitionerData={practitionerData}
          isServiceOrAddonAvailableInPackages={isServiceOrAddonAvailableInPackages}
        />
      )
    },
    {
      stepCount: 2,
      caption: locales[language].ADDONS,
      renderComponent: (
        <EditBookingSummary
          selectedServiceData={selectedServiceData}
          serviceAddOns={serviceAddOns}
          setServiceAddOns={setServiceAddOns}
          currencyCode={currencyCode}
          gratuityData={gratuityData}
          isServiceOrAddonAvailableInPackages={isServiceOrAddonAvailableInPackages}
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
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
      />
      <DialogContent sx={{ paddingTop: "0" }}>
        <Divider />
        <Typography mb={1} sx={RescheduleStyles().appointmentsRemaining}>
          {currentStep > 1
            ? locales[language].DESCRIPTION
            : (currentStep > 0 ? locales[language].ADDONS : locales[language].SERVICES) +
              " " +
              locales[language].AVAILABLE_FOR +
              ": " +
              practitionerData?.name}
        </Typography>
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

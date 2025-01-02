import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { Dialog, DialogContent, Divider, Typography } from "@mui/material";
import EditServices from "./editServices";
import EditAddons from "./editAddons";
import Title from "./Title";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import Stepper from "./stepper";
import { isEmpty as _isEmpty, first as _first } from "lodash";
import { areArraysOfObjectsEqual } from "@utils/calender";
import RescheduleStyles from "@pages/appointment/dialog/rescheduleAppointment/RescheduleStyles";
import EditBookingSummary from "./editBookingSummary";
import { SERVICE_TYPES } from "@config/app-config";
import Backdrop from "@components/loader";
import { showSnackBar } from "@redux/slices/global";
import { editAppointmentServices } from "@redux/slices/appointmentSlice";
import { isDisableGratuitySave } from "@utils/appointmentTabs";
import PropTypes from 'prop-types';

function EditExistingServices({
  appointmentDetails,
  handleClose,
  currentStepInParent,
  servicePackageData,
  currencyCode,
  gratuityData,
  fetchEventDetails,
  discountDetails,
  discountAmount,
  setDiscountAmount,
  selectedDiscount,
  setSelectedDiscount,
  taxWithDiscount
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [initialDiscountValue, setInitialDiscountValue] = useState(
    appointmentDetails?.customer?.servicePaymentDetails?.discounts
  );
  const appointmentDate = appointmentDetails?.appointmentDate;
  const customerData = appointmentDetails?.customer;
  const practitionerData = appointmentDetails?.customer?.serviceDetail?.practitioner;
  const { control, handleSubmit, watch, setValue } = useForm({ mode: "onChange",  defaultValues: {
    sendConfirmation: true,
    sendReminder: true,
  } });
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const [selectedServiceData, setSelectedServiceData] = useState(null);
  const [serviceAddOns, setServiceAddOns] = useState([]);
  const [currentStep, setCurrentStep] = useState(currentStepInParent);
  const [expanded, setExpanded] = useState([]);
  const [gratuityDetails, setGratuityDetails] = useState(null);
  const [emailSettingValues, setEmailSettingValues] = useState({
    sendConfirmation: true,
    sendReminder: true,
  });
  const handleEmailSettingChange = (emailSettingName, value) => {
    setEmailSettingValues((prevState) => ({
      ...prevState,
      [emailSettingName]: value,
    }));
  };
  const formRef = useRef();

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && !_isEmpty(customerData)) {
      setExpanded([appointmentDetails?.parentServiceId]);
      setSelectedServiceData({
        ...customerData?.serviceDetail,
        displayName: customerData?.serviceDetail?.name,
        eventTypeId: customerData?.serviceDetail?.id,
        parentServiceName: appointmentDetails?.parentServiceName,
        isServicePackage: Boolean(isServiceOrAddonAvailableInPackages(customerData?.serviceDetail?.eventCode))
      });
      if (customerData?.serviceDetail?.addons?.length)
        setServiceAddOns(
          customerData?.serviceDetail?.addons.map((item) => {
            return {
              ...item,
              isPackageAddon: Boolean(isServiceOrAddonAvailableInPackages(item?.eventCode, true)),
              displayName: item?.name,
              eventTypeId: item?.id,
              serviceId: customerData?.serviceDetail?.id
            };
          })
        );
    }
  }, [appointmentDetails, servicePackageData, customerData]);

  const onSubmit = (data) => {
    const payload = {
      discountCode: selectedDiscount?.discountCodeId
        ? Number(selectedDiscount?.discountCodeId)
        : Number(initialDiscountValue?.discountCodeId) || null,
      paySourceId: appointmentDetails?.paysourceId,
      validationOnly: false,
      events: {
        eventId: Number(selectedService),
        addOnIds: serviceAddOns?.length ? serviceAddOns.map((item) => Number(item.eventTypeId)) : null
      },
      gratuity: {
        typeId: gratuityDetails?.typeId,
        value: gratuityDetails?.value
      },
      modifiedBy: createdBy,
      appointmentId: appointmentDetails?.appointmentId,
      isRebookEvent: appointmentDetails?.isRebookEvent,
      sendConfirmation: emailSettingValues?.sendConfirmation,
      sendReminder: emailSettingValues?.sendReminder
    };
    setIsLoading(true);
    dispatch(editAppointmentServices(payload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        if (resp) {
          if (resp?.eventInstanceId?.length) {
            fetchEventDetails(resp?.eventInstanceId[0]);
          }
          handleClose();
        }
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  };
  const selectedService = watch("service");

  const handleAddOnChange = (addon) => {
    const index = serviceAddOns.findIndex((item) => item.eventTypeId === addon.eventTypeId);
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
    if (servicePackageData?.length) {
      servicePackageData.forEach((element) => {
        if (
          element?.countryCode.toLowerCase() === countries[countryId]?.code.toLowerCase() &&
          element?.services?.length
        ) {
          element.services.forEach((item) => {
            if (
              (isAddon
                ? item?.eventServiceType === SERVICE_TYPES.ADDONS
                : item?.eventServiceType === SERVICE_TYPES.REGULAR) &&
              (item?.eventCode?.includes(eventCode) || item?.eventCode === eventCode)
            ) {
              serviceData = { ...item, quantity: element?.quantity, packageId: element?.id };
              return "";
            }
          });
        }
      });
    }
    return serviceData;
  };
  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SERVICES,
      renderComponent: (
        <EditServices
          setValue={setValue}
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
          setServiceAddOns={setServiceAddOns}
          setValue={setValue}
          selectedService={selectedService}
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
          setGratuityDetails={setGratuityDetails}
          discountData={discountDetails}
          discountAmount={discountAmount}
          setDiscountAmount={setDiscountAmount}
          setSelectedDiscount={setSelectedDiscount}
          selectedDiscount={selectedDiscount}
          initialDiscountValue={initialDiscountValue}
          setInitialDiscountValue={setInitialDiscountValue}
          taxWithDiscount={taxWithDiscount}
          handleEmailSettingChange={handleEmailSettingChange}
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
    const isServiceSelected = Number(selectedService) === customerData?.serviceDetail?.id;
    const hasAddons = customerData?.serviceDetail?.addons?.length > 0;
    const gratuityData = customerData?.servicePaymentDetails?.gratuity;
    const isGratuityNotEdited = isDisableGratuitySave(gratuityDetails, gratuityData);
    let isDiscountNotUpdated = true;
    if (customerData?.servicePaymentDetails?.discounts?.discountCodeId !== selectedDiscount?.discountCodeId) {
      isDiscountNotUpdated = false;
    }
    return (currentStep === 0 && !Number(selectedService)) || (currentStep === 2 && isServiceSelected && hasAddons)
      ? areArraysOfObjectsEqual(existingAddons, newAddons) && isGratuityNotEdited && isDiscountNotUpdated
      : false;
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
      {isLoading ? (
        <Backdrop open={isLoading} />
      ) : (
        <>
          <Title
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
        </>
      )}
    </Dialog>
  );
}

EditExistingServices.propTypes = {
  appointmentDetails: PropTypes.shape({
    isRebookEvent: PropTypes.bool,
  }),
};

export default EditExistingServices;

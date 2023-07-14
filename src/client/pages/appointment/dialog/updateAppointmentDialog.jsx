import "../index.scss";
import React, { useRef, useState, useEffect } from "react";
import { Dialog, IconButton } from "@mui/material";
import NewAppointment from "@pages/appointment/components/newAppointment.jsx";
import SelectDateTime from "@pages/appointment/components/selectDateTime.jsx";
import SelectLocation from "@pages/appointment/components/selectLocation.jsx";
import SelectPractitioner from "@pages/appointment/components/selectPractitioner";
import SelectServices from "@pages/appointment/components/selectServices";
import Stepper from "@pages/appointment/stepper";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import { useForm } from "react-hook-form";
import CloseIcon from "@mui/icons-material/Close";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import BookingSummaryDialog from "@pages/appointment/dialog/bookingSummaryDialog";
import { USER_APPROACH } from "@config/app-config";
import SelectAddons from "@pages/appointment/components/selectAddons";
import { getTimeFromDate } from "../../../utils/date";

const UpdateAppointmentDialog = ({
  appointmentDetails,
  isOpen,
  onClose,
  handleClose,
  defaultServiceGroup,
  handleAppointmentSuccess,
  setSuccessData
}) => {
  const formRef = useRef();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [currentStep, setCurrentStep] = useState(4);
  /* -----customer tab utils----- */
  const [customerId, setCustomerId] = useState(null);
  const [isShowAddAppointmentLine, setIsShowAddAppointmentLine] = useState(null);
  const [isShowBackButton, setIsShowBackButton] = useState(false);
  const [selectUserApproach, setSelectUserApproach] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  /* -----location tab utils----- */
  const [preferredLocationName, setPreferredLocationName] = useState("");
  const [selectedStates, setSelectedStates] = useState({});

  /* -----services tab utils----- */
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [serviceSelection, setServiceSelection] = useState([]);
  const [servicePackageSelection, setServicePackageSelection] = useState([]);
  const [serviceSelectionGrouped, setServiceSelectionGrouped] = useState([]);
  /* -----Select date and time tab utils----- */
  const [serviceAddOns, setServiceAddOns] = useState([]);
  /* -----Practitioner tab utils----- */
  const [selectedGender, setSelectedGender] = useState({});
  const [anyPractitioner, setAnyPractitioner] = useState([]);
  const [selectedPractitionerId, setSelectedPractitionerId] = useState(null);

  /* -----Select date and time tab utils----- */
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [isShowBookingSummary, setIsShowBookingSummary] = useState(false);
  const [practitionerDetails, setPractitionerDetails] = useState([]);
  const [allTabsPayload, setAllTabsPayload] = useState({});
  const [bookingSummaryData, setBookingSummaryData] = useState();
  const [servicesWithPractitioners, setServicesWithPractitioners] = useState([]);

  const [isFormEditMode, setIsFormEditMode] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    getValues,
    setValue,
    watch,
    trigger,
    clearErrors
  } = useForm({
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
      complementaryServices: null,
      customerName: ""
    }
  });
  useEffect(() => {
    if (currentStep > 0 && isFormEditMode) {
      setIsShowBackButton(true);
    } else {
      setIsShowBackButton(false);
    }
  }, [currentStep, isFormEditMode]);

  useEffect(() => {
    if (appointmentDetails && Object.keys(appointmentDetails)?.length) {
      setIsFormEditMode(true);
      setIsShowAddAppointmentLine(true);
      const customer = JSON.parse(JSON.stringify(appointmentDetails.customer));
      delete customer.serviceDetail;
      delete customer.servicePaymentDetails;
      const customerId = customer.customerId;
      setCustomerId(customerId);
      setSelectedStates({ location: { name: appointmentDetails?.locationName, id: appointmentDetails?.locationId } });
      setPreferredLocationName({ name: appointmentDetails?.locationName, id: appointmentDetails?.locationId });
      setSelectedCustomer({
        clientId: customerId,
        value: customerId,
        ...customer,
        name: `${customer.firstname} ${customer.lastname}`
      });

      setSelectUserApproach(USER_APPROACH.EXISTING);
      const service = appointmentDetails.customer?.serviceDetail;
      // const practitioner = service?.practitioner;
      const addons = service?.addOn?.length
        ? service?.addOn.map((item) => {
            return { ...item, serviceId: service.id };
          })
        : [];
      setServiceAddOns(addons);
      setServiceSelectionGrouped([
        { serviceGroupName: service.serviceGroupName, serviceGroupId: service.serviceGroupId, services: [service] }
      ]);
      setServiceSelection([{ ...service, eventGroupId: service.serviceGroupId, name: "spa3", id: 608 }]);
      // const timeSlots = practitioner.timeSlots[0];
      // setSelectedSlots([
      //   {
      //     employeeId: service.practitioner.id,
      //     groupId: service.serviceGroupId,
      //     serviceId: service.id,
      //     timeData: {
      //       isRecurring: timeSlots.isRecurring,
      //       recurring: timeSlots.recurring,
      //       start: getTimeFromDate(timeSlots.start),
      //       end: getTimeFromDate(timeSlots.end),
      //       employeeId: practitioner.id
      //     }
      //   }
      // ]);
    }
  }, [appointmentDetails]);

  useEffect(() => {
    if (serviceSelectionGrouped?.length) {
      setAllTabsPayload(serviceSelectionGrouped);
    }
  }, [serviceSelectionGrouped]);

  useEffect(() => {
    clearErrors();
  }, [currentStep]);

  useEffect(() => {
    setIsShowAddAppointmentLine(Boolean(customerId));
  }, [customerId]);

  const getAllServices = (list = [], ignorePractitionerAvailability) => {
    if (allTabsPayload?.length) {
      allTabsPayload.forEach((group) => {
        if (group.services?.length) {
          group.services.forEach((item) => {
            if (!ignorePractitionerAvailability ? item.trainerPref : true) {
              const addOns = serviceAddOns?.length ? serviceAddOns.filter((e) => e.serviceId === item.id) : [];
              item.addOns = [];
              if (addOns?.length) {
                item.addOns = addOns.map((item) => {
                  return {
                    id: item.id,
                    name: item.name,
                    rate: item.rate
                  };
                });
              }
              list.push(item);
            }
          });
        }
      });
    }
    return list;
  };
  const onSubmit = (data) => {
    if (currentStep === 5 && isShowNextButton(currentStep)) {
      const services = [];
      getAllServices(services);
      let taxByAllServices = 0;
      services.forEach((element) => {
        taxByAllServices += Number(element.taxdetails?.tax);
      });
      delete appointmentDetails.customer;

      setBookingSummaryData({
        location: selectedStates?.location,
        customerDetails: selectUserApproach === USER_APPROACH.NEW ? data : selectedCustomer,
        services,
        taxByAllServices,
        appointmentDate: selectedDate,
        appointmentDetails
      });
      setIsShowBookingSummary(true);
    }
  };
  const handleStepOneBackButton = () => {
    setIsShowAddAppointmentLine(false);
    setCustomerId(null);
    setSelectedCustomer(null);
    setCustomers([]);
    setSelectUserApproach(false);
    setIsShowBackButton(false);
    reset();
  };
  const handleAddOnChange = (addon) => {
    if (serviceAddOns?.length && serviceAddOns.find((e) => e.id === addon.id)) {
      setServiceAddOns((prev) => prev.filter((node) => ![addon.id].includes(node.id)));
    } else {
      setServiceAddOns((prev) => [...prev].concat(addon));
    }
  };
  const handleRemoveService = (service) => {
    if (serviceSelection?.length && serviceSelection.find((e) => e.serviceId === service.serviceId)) {
      if (serviceSelection?.length === 1) {
        setServiceSelectionGrouped([]);
      }
      setServiceSelection((prevSelectedNodes) =>
        prevSelectedNodes.filter((node) => ![service.serviceId].includes(node.serviceId))
      );
    }
  };

  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SEARCH_CUSTOMER_HEADER,
      renderComponent: (
        <NewAppointment
          isFormEditMode={isFormEditMode}
          getValues={getValues}
          control={control}
          errors={errors}
          watch={watch}
          register={register}
          customerId={customerId}
          setIsShowAddAppointmentLine={setIsShowAddAppointmentLine}
          setCustomerId={setCustomerId}
          setIsShowBackButton={setIsShowBackButton}
          selectUserApproach={selectUserApproach}
          setSelectUserApproach={setSelectUserApproach}
          setCustomers={setCustomers}
          customers={customers}
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
          handleStepOneBackButton={handleStepOneBackButton}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].SELECT_LOCATION,
      renderComponent: (
        <SelectLocation
          isFormEditMode={isFormEditMode}
          selectedCustomer={selectedCustomer}
          setSelectedStates={setSelectedStates}
          selectedStates={selectedStates}
          getValues={getValues}
          control={control}
          errors={errors}
          register={register}
          preferredLocationName={preferredLocationName}
          setPreferredLocationName={setPreferredLocationName}
        />
      )
    },
    {
      stepCount: 2,
      caption: locales[language].SELECT_SERVICES,
      renderComponent: (
        <SelectServices
          locationId={selectedStates?.location?.id}
          defaultServiceGroup={serviceSelection?.length && serviceSelection[0]}
          clientId={customerId}
          selectUserApproach={selectUserApproach}
          selectedGroupId={selectedGroupId}
          setSelectedGroupId={setSelectedGroupId}
          setServiceSelection={setServiceSelection}
          serviceSelection={serviceSelection}
          serviceSelectionGrouped={serviceSelectionGrouped}
          setServiceSelectionGrouped={setServiceSelectionGrouped}
          setServicePackageSelection={setServicePackageSelection}
          servicePackageSelection={servicePackageSelection}
          isFormEditMode={isFormEditMode}
        />
      )
    },
    {
      stepCount: 3,
      caption: locales[language].SELECT_ADD_ONS.concat(locales[language].OPTIONAL),
      renderComponent: (
        <SelectAddons
          isFormEditMode={isFormEditMode}
          selectedServicesList={getAllServices([], true)}
          serviceAddOns={serviceAddOns}
          handleAddOnChange={handleAddOnChange}
        />
      )
    },
    {
      stepCount: 4,
      caption: locales[language].SELECT_PRACTITIONER,
      renderComponent: (
        <SelectPractitioner
          selectedGroupId={selectedGroupId}
          setSelectedGroupId={setSelectedGroupId}
          serviceSelection={serviceSelection}
          setServiceSelection={setServiceSelection}
          serviceSelectionGrouped={serviceSelectionGrouped}
          setServiceSelectionGrouped={setServiceSelectionGrouped}
          getValues={getValues}
          control={control}
          errors={errors}
          register={register}
          watch={watch}
          setSelectedGender={setSelectedGender}
          selectedGender={selectedGender}
          practitionerDetails={practitionerDetails}
          setPractitionerDetails={setPractitionerDetails}
          anyPractitioner={anyPractitioner}
          setAnyPractitioner={setAnyPractitioner}
          selectedPractitionerId={selectedPractitionerId}
          setSelectedPractitionerId={setSelectedPractitionerId}
          currentStep={currentStep}
          isFormEditMode={isFormEditMode}
          practitionerId={appointmentDetails.customer?.serviceDetail?.practitioner}
        />
      )
    },
    {
      stepCount: 5,
      caption: locales[language].SELECT_DATE_TIME,
      renderComponent: (
        <SelectDateTime
          allTabsPayload={allTabsPayload}
          selectedStates={selectedStates}
          serviceSelectionGrouped={serviceSelectionGrouped}
          setAllTabsPayload={setAllTabsPayload}
          setSelectedSlots={setSelectedSlots}
          selectedSlots={selectedSlots}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          servicesWithPractitioners={servicesWithPractitioners}
          setServicesWithPractitioners={setServicesWithPractitioners}
        />
      )
    }
  ];
  const maxStepsCount = stepDefinations && stepDefinations?.length - 1;

  async function validateFields(proceed) {
    const fieldsToBeValidated = ["firstName", "lastName", "email"];
    const result = await trigger(fieldsToBeValidated);
    if (result) {
      if (currentStep < maxStepsCount) {
        typeof proceed === "function" && proceed();
      } else {
        formRef.current.requestSubmit();
      }
    }
  }
  const onSubmitCallBack = (proceed) => {
    validateFields(proceed);
  };
  const handleServiceAddMore = () => {
    setCurrentStep(2);
    setIsShowBookingSummary(false);
  };

  const hasPractitionerData =
    serviceSelectionGrouped?.length &&
    serviceSelectionGrouped.some((group) => {
      if (group.services?.length) {
        return group.services?.some((service) => {
          return service.practitioner;
        });
      }
    });

  const isShowNextButton = (step) => {
    switch (step) {
      case 0:
        return isShowAddAppointmentLine;
      case 1:
        return Boolean(selectedStates?.location?.id);
      case 2:
        return serviceSelectionGrouped?.length > 0;
      case 4:
        return anyPractitioner.length > 0 || hasPractitionerData;
      case 5:
        return selectedSlots?.length > 0 && selectedSlots.length === getAllServices()?.length;
      default:
        return true;
    }
  };
  return (
    <>
      {isShowBookingSummary ? (
        <BookingSummaryDialog
          maxWidth={dialogStyle().dialogBoxMaxWidth}
          PaperProps={dialogStyle().dialogBoxPaperProps}
          fullWidth
          open={isShowBookingSummary}
          onClose={() => setIsShowBookingSummary(false)}
          bookingSummaryData={bookingSummaryData}
          handleServiceAddMore={handleServiceAddMore}
          handleRemoveService={handleRemoveService}
          serviceSelection={serviceSelection}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={setSuccessData}
          handleAddOnChange={handleAddOnChange}
          isFormEditMode={isFormEditMode}
        />
      ) : (
        <Dialog
          maxWidth={dialogStyle().dialogBoxMaxWidth}
          PaperProps={dialogStyle().dialogBoxPaperProps}
          fullWidth
          open={isOpen}
        >
          <IconButton sx={{ justifyContent: "end" }} size="small" aria-label="close" color="inherit" onClick={onClose}>
            <CloseIcon fontSize="small" />
          </IconButton>
          <form onSubmit={handleSubmit(onSubmit)} ref={formRef}>
            <Stepper
              stepDefinations={stepDefinations}
              handleClose={handleClose}
              showBackButton={isShowBackButton}
              submitButtonCallBack={onSubmitCallBack}
              setCurrentStepInParent={setCurrentStep}
              handleStepOneBackButton={handleStepOneBackButton}
              isShowNextButton={isShowNextButton(currentStep)}
              currentStepInParent={currentStep}
              submitButtonText={locales[language].BOOKING_SUMMARY}
            />
          </form>
        </Dialog>
      )}
    </>
  );
};
export default UpdateAppointmentDialog;

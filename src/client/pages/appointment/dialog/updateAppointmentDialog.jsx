import "../index.scss";
import React, { useRef, useState, useEffect } from "react";
import { Dialog } from "@mui/material";
import NewAppointment from "@pages/appointment/components/newAppointment.jsx";
import SelectDateTime from "@pages/appointment/components/selectDateTime.jsx";
import SelectLocation from "@pages/appointment/components/selectLocation.jsx";
import SelectPractitioner from "@pages/appointment/components/selectPractitioner";
import SelectServices from "@pages/appointment/components/selectServices";
import Stepper from "@pages/appointment/stepper";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import { useForm } from "react-hook-form";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import BookingSummaryDialog from "@pages/appointment/dialog/bookingSummaryDialog";
import { USER_APPROACH, REDUX_KEYS, APPOINTMENT_CONSTANSTS } from "@config/app-config";
import SelectAddons from "@pages/appointment/components/selectAddons";
import { getAllValidServices } from "@utils/appointment";
import { checkPractitionerData } from "../../../utils/appointment";
import get from "lodash.get";
import { first as _first } from "lodash";
const UpdateAppointmentDialog = ({
  appointmentDetails,
  isOpen,
  onClose,
  handleClose,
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
  const [hookFormName, setHookFormName] = useState("");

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
  const recurringCheckState = useSelector((state) => state[REDUX_KEYS.APPOINTMENT].recurringCheckState);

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
      const customer = appointmentDetails?.customer && JSON.parse(JSON.stringify(appointmentDetails.customer));
      if (customer) {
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
          firstName: customer.firstname,
          lastName: customer.lastname,
          name: `${customer.firstname} ${customer.lastname}`
        });

        setSelectUserApproach(USER_APPROACH.EXISTING);
        const service = appointmentDetails.customer?.serviceDetail;
        delete service.practitioner;
        if (service) {
          const addons = service?.addOn?.length
            ? service?.addOn.map((item) => {
                return { ...item, serviceId: service?.id };
              })
            : [];
          setServiceAddOns(addons);
          const updatedService = { ...service, basePrice: service?.rate, eventGroupId: service?.serviceGroupId };
          setServiceSelectionGrouped([
            {
              serviceGroupName: service?.serviceGroupName,
              serviceGroupId: service?.serviceGroupId,
              services: [updatedService]
            }
          ]);
          setServiceSelection([updatedService]);
        }
      }
    }
  }, [appointmentDetails]);

  useEffect(() => {
    setAllTabsPayload(serviceSelectionGrouped);
  }, [serviceSelectionGrouped]);

  useEffect(() => {
    clearErrors();
  }, [currentStep]);

  useEffect(() => {
    setIsShowAddAppointmentLine(Boolean(customerId));
  }, [customerId]);

  const onSubmit = () => {
    if (currentStep === 5 && isShowNextButton(currentStep)) {
      delete appointmentDetails.customer;

      setBookingSummaryData({
        location: selectedStates?.location,
        customerDetails: selectedCustomer,
        appointmentDate: selectedDate,
        appointmentDetails
      });
      setIsShowBookingSummary(true);
    }
  };
  const handleCloseDialog = () => {
    onClose();
  };
  const handleLocationChange = () => {
    setServiceSelection([]);
    setServicePackageSelection([]);
    setServiceSelectionGrouped([]);
    setPractitionerDetails([]);
    setAnyPractitioner([]);
    setSelectedSlots([]);
    setServiceAddOns([]);
    setSelectedDate(new Date());
  };

  const handleStepOneBackButton = () => {
    setIsShowAddAppointmentLine(false);
    setCustomerId(null);
    setSelectedCustomer(null);
    setCustomers([]);
    setSelectUserApproach(false);
    setIsShowBackButton(false);
    handleLocationChange();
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
    if (serviceSelection?.length && serviceSelection.find((e) => e.id === service.id)) {
      if (serviceSelection?.length === 1) {
        setServiceSelectionGrouped([]);
        setAllTabsPayload([]);
      }
      let allServices = [];
      setServiceAddOns((prev) => prev.filter((node) => ![service.id].includes(node.serviceId)));
      const modifyAllTabsPayload = [];
      if (allTabsPayload?.length) {
        allTabsPayload.forEach((item) => {
          if (item.services?.length) {
            let modifiedServices = [];
            item.services.forEach((eachService) => {
              if (eachService.id !== service.id) {
                const practitionerService = checkPractitionerData(allTabsPayload, eachService.id)
                  ? checkPractitionerData(allTabsPayload, eachService.id)
                  : eachService;
                modifiedServices.push(practitionerService);
                allServices.push(practitionerService);
              }
            });
            modifyAllTabsPayload.push({
              ...item,
              services: modifiedServices
            });
          }
        });
      }
      setSelectedSlots((prev) => prev.filter((node) => node.serviceId !== service.id));
      setPractitionerDetails(modifyAllTabsPayload);
      const updateArr = anyPractitioner.filter((item) => item !== service.id);
      setAnyPractitioner(updateArr);
      setServiceSelection(allServices);
      setSelectedDate(new Date());
    }
  };
  useEffect(() => {
    if (practitionerDetails?.length && serviceSelectionGrouped?.length) {
      const updatedValues = serviceSelectionGrouped.map((group) => {
        return {
          ...group,
          services: group.services.map((service) => {
            return checkPractitionerData(practitionerDetails, service.id)
              ? checkPractitionerData(practitionerDetails, service.id)
              : service;
          })
        };
      });
      if (updatedValues?.length) {
        setServiceSelectionGrouped(updatedValues);
      }
    }
  }, [practitionerDetails]);

  const remainingServiceCount = "+" + (serviceSelectionGrouped?.length - 1);

  const allServicesData = getAllValidServices(allTabsPayload, serviceAddOns, []);

  const selectedPractitionerInTimeSlot =
    allServicesData?.length > 0 &&
    allServicesData?.map((item) => get(item, "selectedPractitioner.name", "").split(" ")[0]);

  const selectedPractitionerInTab = practitionerDetails?.length
    ? practitionerDetails?.map((item) => {
        const namesArray = item?.services
          .map((it) => {
            if (it.practitioner && it.practitioner.name) {
              return it.practitioner.name.split(" ")[0];
            }
          })
          .filter((name) => name !== null && typeof name !== "undefined");
        if (namesArray.length === 0) {
          return "";
        }

        const response = namesArray?.slice(0, 2).join(", ");
        const additionalCount = Math.max(namesArray.length - 2, 0);

        if (additionalCount > 0) {
          return `${response}, + ${additionalCount}`;
        } else {
          return response;
        }
      })
    : locales[language].STEPPER_REQUIRED_TEXT;
  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SEARCH_CUSTOMER_HEADER,
      subCaption: get(selectedCustomer, "name")
        ? get(selectedCustomer, "name")
        : hookFormName || locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <NewAppointment
          isDisableFormValues={true}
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
          setHookFormName={setHookFormName}
          setSelectedStates={setSelectedStates}
          handleClose={handleCloseDialog}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].SELECT_LOCATION,
      subCaption: get(selectedStates, "location")
        ? get(selectedStates, "location.name") || get(selectedStates, "location.locationName")
        : locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <SelectLocation
          isDisableFormValues={true}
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
          handleLocationChange={handleLocationChange}
          handleClose={handleCloseDialog}
        />
      )
    },
    {
      stepCount: 2,
      caption: locales[language].SELECT_SERVICES,
      subCaption:
        serviceSelectionGrouped?.length > 0
          ? `${_first(serviceSelectionGrouped)?.serviceGroupName} ${
              (serviceSelectionGrouped?.length > 1 && remainingServiceCount) || ""
            }`
          : locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <SelectServices
          isDisableFormValues={true}
          locationId={selectedStates?.location?.id}
          defaultServiceGroup={serviceSelection?.length && _first(serviceSelection)}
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
          handleRemoveService={handleRemoveService}
          handleClose={handleCloseDialog}
        />
      )
    },
    {
      stepCount: 3,
      caption: locales[language].SELECT_ADD_ONS.concat(locales[language].OPTIONAL),
      subCaption:
        (serviceAddOns.length &&
          _first(serviceAddOns)?.name + " " + (serviceAddOns.length > 1 ? `+${serviceAddOns.length - 1}` : "")) ||
        locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <SelectAddons
          isDisableFormValues={true}
          isFormEditMode={isFormEditMode}
          selectedServicesList={getAllValidServices(allTabsPayload, serviceAddOns, [], true)}
          serviceAddOns={serviceAddOns}
          handleAddOnChange={handleAddOnChange}
          handleClose={handleCloseDialog}
        />
      )
    },
    {
      stepCount: 4,
      caption: locales[language].SELECT_NEW_PRACTITIONER,
      subCaption: currentStep === 4 ? selectedPractitionerInTab : selectedPractitionerInTimeSlot,
      renderComponent: (
        <SelectPractitioner
          selectedGroupId={selectedGroupId}
          setSelectedGroupId={setSelectedGroupId}
          serviceSelectionGrouped={allTabsPayload}
          setServiceSelectionGrouped={setServiceSelectionGrouped}
          control={control}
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
          practitionerId={appointmentDetails?.customer?.serviceDetail?.practitioner}
          locationId={selectedStates?.location?.id}
          setSelectedSlots={setSelectedSlots}
          defaultService={serviceSelection?.length && _first(serviceSelection)}
          handleClose={handleCloseDialog}
        />
      )
    },
    {
      stepCount: 5,
      caption: locales[language].SELECT_NEW_DATE_TIME,
      subCaption: locales[language].STEPPER_REQUIRED_TEXT,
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
          handleClose={handleCloseDialog}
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
        return Boolean(anyPractitioner.length > 0 || hasPractitionerData);
      case 5:
        return (
          !recurringCheckState?.data &&
          selectedSlots?.length > 0 &&
          selectedSlots.length === getAllValidServices(allTabsPayload, serviceAddOns)?.length
        );
      default:
        return true;
    }
  };
  const isSkipServices = useRef(true);
  useEffect(() => {
    if (isSkipServices.current) {
      isSkipServices.current = false;
      return;
    }
    if (serviceSelection?.length || servicePackageSelection?.length) {
      const allServices = serviceSelection.concat(servicePackageSelection);
      const grouped_data = _.groupBy(allServices, APPOINTMENT_CONSTANSTS.SERVICEGROUP_NAME);
      const modifiedData = Object.keys(grouped_data).map((item) => {
        return {
          serviceGroupName: item,
          serviceGroupId: _first(grouped_data[item])?.eventGroupId,
          services: grouped_data[item]
        };
      });
      setServiceSelectionGrouped(modifiedData);
    }
  }, [serviceSelection, servicePackageSelection]);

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
          services={getAllValidServices(allTabsPayload, serviceAddOns, [])}
          isUpdateAppointment={true}
        />
      ) : (
        <Dialog
          maxWidth={dialogStyle().dialogBoxMaxWidth}
          PaperProps={dialogStyle().dialogBoxPaperProps}
          fullWidth
          open={isOpen}
        >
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

import "../index.scss";

import { APPOINTMENT_CONSTANSTS, REDUX_KEYS, STATUS_CHECKS, USER_APPROACH } from "@config/app-config";
import React, { useEffect, useRef, useState } from "react";
import { first as _first, isEmpty } from "lodash";
import { checkPractitionerData, getAllValidServices, getCountryIdByCountryCode } from "@utils/appointment";
import {
  getAddonNames,
  getCustomerName,
  getLocationName,
  getPractionerNames,
  getServicesNames,
  hasPractitionerData,
  isServiceSelected
} from "@utils/appointmentTabs";
import { useDispatch, useSelector } from "react-redux";

import AppointmentStyles from "../AppointmentStyleConstants";
import BookingSummaryDialog from "@pages/appointment/dialog/bookingSummaryDialog";
import { Dialog } from "@mui/material";
import NewAppointment from "@pages/appointment/components/newAppointment.jsx";
import SelectAddons from "@pages/appointment/components/selectAddons";
import SelectDateTime from "@pages/appointment/components/selectDateTime.jsx";
import SelectLocation from "@pages/appointment/components/selectLocation.jsx";
import SelectPractitioner from "@pages/appointment/components/selectPractitioner";
import SelectServices from "@pages/appointment/components/selectServices";
import Stepper from "@pages/appointment/stepper";
import { addNewClient } from "@redux/slices/addNewClient";
import { closeSnackBar } from "@redux/slices/global";
import { decryptBase64ToJSONArray } from "@utils/common";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import get from "lodash.get";
import { locales } from "@translations";
import { useForm } from "react-hook-form";
import { getServicePackagesByLocationAndClientIds } from "@redux/slices/servicePackage.slice";
import { isServiceAvailableInServicePackages, isAddOnAvailableInPackages } from "@utils/filterPractitioners";

const RebookAppointmentDialog = ({
  isOpen,
  onClose,
  handleClose,
  defaultServiceGroup,
  handleAppointmentSuccess,
  setSuccessData,
  date,
  appointmentDetails
}) => {
  const formRef = useRef();
  const dispatch = useDispatch();
  const detailsData = useSelector((state) => state.clientDetails?.data?.data);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [currentStep, setCurrentStep] = useState(4);
  const [selectedStates, setSelectedStates] = useState({});
  /* -----customer tab utils----- */
  const [customerId, setCustomerId] = useState(null);
  const [isShowAddAppointmentLine, setIsShowAddAppointmentLine] = useState(null);
  const [isShowBackButton, setIsShowBackButton] = useState(false);
  const [selectUserApproach, setSelectUserApproach] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [hookFormName, setHookFormName] = useState("");
  const [isClientDetails, setIsClientDetails] = useState(null);
  const [externalId, setExternalId] = useState(null);
  const [savedClientData, setSavedClientData] = useState(null);
  const [defaultCriteria, setDefaultCriteria] = useState(null);
  let defaultLocation = null;
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    defaultLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  /* -----location tab utils----- */
  const [preferredLocationName, setPreferredLocationName] = useState(null);

  /* -----services tab utils----- */
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [serviceSelection, setServiceSelection] = useState([]);
  const [servicePackageSelection, setServicePackageSelection] = useState([]);
  const [serviceSelectionGrouped, setServiceSelectionGrouped] = useState([]);
  /* -----Select addons tab utils----- */
  const [serviceAddOns, setServiceAddOns] = useState([]);
  /* -----Practitioner tab utils----- */
  const [selectedGender, setSelectedGender] = useState({});
  const [anyPractitioner, setAnyPractitioner] = useState([]);
  const trainerId = appointmentDetails?.customer?.serviceDetail?.practitioner?.id;
  const [selectedPractitionerId, setSelectedPractitionerId] = useState(() => {
    const initialState = (trainerId && String(trainerId)) || null;
    return initialState;
  });
  /* -----Select date and time tab utils----- */
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(date || new Date());

  const [isShowBookingSummary, setIsShowBookingSummary] = useState(false);
  const [practitionerDetails, setPractitionerDetails] = useState([]);
  const [allTabsPayload, setAllTabsPayload] = useState({});
  const [bookingSummaryData, setBookingSummaryData] = useState();
  const [servicesWithPractitioners, setServicesWithPractitioners] = useState([]);
  const multiRecurringWithStatusPayload = useSelector(
    (state) => state[REDUX_KEYS.APPOINTMENT].multiRecurringWithStatusPayload
  )?.data;
  const hasError = multiRecurringWithStatusPayload.some((item) => item.recurring.type === STATUS_CHECKS.ERROR);
  const countries = JSON.parse(localStorage.getItem("app_meta")).countries;
  const [isFormEditMode, setIsFormEditMode] = useState(false);
  const servicesByLocation = useSelector((state) => state.appointment?.data?.data);
  const servicePackagesData = useSelector((state) => state.servicePackage.data?.data);
  const [servicesDataFromDetails, setServicesDataFromDetails] = useState(null);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    getValues,
    watch,
    trigger,
    clearErrors
  } = useForm({
    defaultValues: {
      customerName: ""
    }
  });
  useEffect(() => {
    if (!isEmpty(detailsData)) {
      setIsClientDetails(true);
    } else {
      setIsClientDetails(false);
    }
  }, [detailsData]);

  useEffect(() => {
    if (currentStep > 0 && isFormEditMode) {
      setIsShowBackButton(true);
    } else {
      setIsShowBackButton(false);
    }
  }, [currentStep, isFormEditMode]);

  useEffect(() => {
    if (appointmentDetails && Object.keys(appointmentDetails)?.length) {
      dispatch(
        getServicePackagesByLocationAndClientIds({
          clientId: appointmentDetails?.customerId,
          locationId: appointmentDetails?.locationId
        })
      );
    }
  }, [appointmentDetails]);
  useEffect(() => {
    if (appointmentDetails && Object.keys(appointmentDetails)?.length) {
      setIsFormEditMode(true);
      setIsShowAddAppointmentLine(true);
      const customer = appointmentDetails?.customer && JSON.parse(JSON.stringify(appointmentDetails.customer));
      if (customer) {
        delete customer.serviceDetail;
        delete customer.servicePaymentDetails;
        const customerId = customer.externalId;

        setExternalId(customerId);
        setCustomerId(appointmentDetails?.customerId);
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
        const service = JSON.parse(JSON.stringify(appointmentDetails.customer?.serviceDetail));
        if (service) {
          const parentServiceName = appointmentDetails?.parentServiceName;
          const updatedService = {
            ...service,
            parentServiceName,
            basePrice: service?.rate,
            eventGroupId: service?.serviceGroupId,
            duration: service?.totalDuration
          };
          const addons = service?.addons?.length
            ? service?.addons.map((item) => {
                return { ...item, serviceId: service?.id, parentServiceName, serviceName: service?.name };
              })
            : [];
          delete updatedService.practitioner;
          setServicesDataFromDetails({
            locationId: appointmentDetails?.locationId,
            services: [updatedService],
            addons
          });
        }
      }
    }
  }, [appointmentDetails]);

  useEffect(() => {
    if (!isEmpty(servicesDataFromDetails)) {
      const addons = servicesDataFromDetails?.addons?.map((item) => {
        const addonPackage = isAddOnAvailableInPackages(
          item.eventCode,

          servicePackagesData,
          servicesDataFromDetails?.locationId
        );

        return addonPackage ? { ...item, isPackageAddon: true, ...addonPackage } : { ...item };
      });
      const services = servicesDataFromDetails?.services?.map((item) => {
        const servicePackage = isServiceAvailableInServicePackages(
          item.eventCode,
          true,
          servicePackagesData,
          [{ services: servicesDataFromDetails?.services }],
          servicesDataFromDetails?.locationId
        );
        if (servicePackage?.quantity) {
          item.isPackage = true;
          item.quantity = servicePackage.quantity;
          item.serviceName = servicePackage.serviceName;
        }
        return {
          ...item
        };
      });
      setServicePackageSelection(services?.filter((item) => item?.isPackage));
      setServiceAddOns(addons);
      setServiceSelection(services);
    }
  }, [servicesDataFromDetails, servicePackagesData]);

  useEffect(() => {
    setAllTabsPayload(serviceSelectionGrouped);
  }, [serviceSelectionGrouped]);
  console.log({ serviceSelectionGrouped });
  useEffect(() => {
    clearErrors();
  }, [currentStep]);
  useEffect(() => {
    setIsShowAddAppointmentLine(Boolean(externalId));
  }, [externalId]);

  const onSubmit = (data) => {
    if (currentStep === 5 && isShowNextButton(currentStep)) {
      setBookingSummaryData({
        location: selectedStates?.location,
        customerDetails:
          selectUserApproach === USER_APPROACH.NEW
            ? { ...data, externalId, clientId: customerId }
            : { ...selectedCustomer, clientId: customerId },
        appointmentDate: selectedDate,
        clientCardsList: selectUserApproach === USER_APPROACH.NEW ? [] : detailsData?.cardOnFile
      });
      setIsShowBookingSummary(true);
    }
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
    setIsClientDetails(false);
    setIsShowAddAppointmentLine(false);
    setCustomerId(null);
    setExternalId(null);
    setSelectedCustomer(null);
    setCustomers([]);
    setSelectUserApproach(false);
    setIsShowBackButton(false);
    handleLocationChange();
    setSavedClientData(null);
    reset();
  };
  const handleAddOnChange = (addon, isFromBookingSummary) => {
    let criteria;
    const index = serviceAddOns.findIndex((item) => item.id === addon.id && item.serviceId === addon.serviceId);
    if (serviceAddOns?.length && index !== -1) {
      serviceAddOns.splice(index, 1);
      setServiceAddOns([...serviceAddOns]);
    } else {
      setServiceAddOns((prev) => [...prev].concat(addon));
    }
    if (selectedSlots?.length) {
      const serviceId = addon.serviceId || serviceAddOns.find((item) => item.id === addon.id)?.serviceId;
      if (isFromBookingSummary) {
        const groupId = selectedSlots.find((e) => e.serviceId === serviceId)?.groupId;
        criteria = { serviceId, groupId };
      }
      setSelectedSlots((prev) => prev.filter((node) => node.serviceId !== serviceId));
    }
    if (isFromBookingSummary) {
      setCurrentStep(5);
      setDefaultCriteria(criteria);
      setIsShowBookingSummary(false);
    }
  };
  const handleRemoveService = (service) => {
    if (serviceSelection?.length && isServiceSelected(serviceSelection, service)) {
      if (serviceSelection?.length === 1) {
        setServiceSelection([]);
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
              if (service.isPackage ? eachService.eventCode !== service.eventCode : eachService.id !== service.id) {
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
  const handleCloseDialog = () => {
    onClose();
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

  const allServicesData = getAllValidServices(allTabsPayload, serviceAddOns, []);

  const selectedPractitionerInTimeSlot =
    allServicesData?.length > 0 &&
    allServicesData?.map((item, index) => {
      const name = get(item, "selectedPractitioner.name", "").split(" ")[0];
      let connector = "";
      if (name && index !== 0) {
        connector = ", ";
      }
      return `${connector}${name}`;
    });
  const selectedPractitionerInTab = practitionerDetails?.length
    ? getPractionerNames(practitionerDetails)
    : locales[language].STEPPER_REQUIRED_TEXT;
  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SEARCH_CUSTOMER_HEADER,
      subCaption:
        (selectUserApproach &&
          (selectUserApproach === USER_APPROACH.EXISTING ? getCustomerName(selectedCustomer) : hookFormName)) ||
        locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <NewAppointment
          isDisableFormValues={true}
          isFormEditMode={isFormEditMode}
          getValues={getValues}
          control={control}
          errors={errors}
          handleClose={handleCloseDialog}
          watch={watch}
          register={register}
          externalId={externalId}
          setIsShowAddAppointmentLine={setIsShowAddAppointmentLine}
          setExternalId={setExternalId}
          setIsShowBackButton={setIsShowBackButton}
          selectUserApproach={selectUserApproach}
          setSelectUserApproach={setSelectUserApproach}
          setCustomers={setCustomers}
          customers={customers}
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
          handleStepOneBackButton={handleStepOneBackButton}
          setSelectedStates={setSelectedStates}
          setPreferredLocationName={setPreferredLocationName}
          setHookFormName={setHookFormName}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].SELECT_LOCATION,
      subCaption: getLocationName(selectedStates) || locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <SelectLocation
          isDisableFormValues={true}
          isFormEditMode={isFormEditMode}
          customerId={customerId}
          handleClose={handleCloseDialog}
          setSelectedStates={setSelectedStates}
          selectedStates={selectedStates}
          getValues={getValues}
          control={control}
          errors={errors}
          register={register}
          preferredLocationName={preferredLocationName}
          setPreferredLocationName={setPreferredLocationName}
          handleLocationChange={handleLocationChange}
        />
      )
    },
    {
      stepCount: 2,
      caption: locales[language].SELECT_SERVICES,
      subCaption: getServicesNames(serviceSelectionGrouped) || locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <SelectServices
          isDisableFormValues={true}
          isFormEditMode={isFormEditMode}
          locationId={selectedStates?.location?.id}
          handleClose={handleCloseDialog}
          defaultServiceGroup={defaultServiceGroup}
          clientId={externalId}
          selectUserApproach={selectUserApproach}
          selectedGroupId={selectedGroupId}
          setSelectedGroupId={setSelectedGroupId}
          setServiceSelection={setServiceSelection}
          serviceSelection={serviceSelection}
          serviceSelectionGrouped={serviceSelectionGrouped}
          setServiceSelectionGrouped={setServiceSelectionGrouped}
          setServicePackageSelection={setServicePackageSelection}
          servicePackageSelection={servicePackageSelection}
          handleRemoveService={handleRemoveService}
          allTabsPayload={allTabsPayload}
        />
      )
    },
    {
      stepCount: 3,
      caption: (
        <>
          <span>{locales[language].SELECT_ADD_ONS}</span>
          <span style={AppointmentStyles().optionalText}> {locales[language].OPTIONAL}</span>
        </>
      ),

      subCaption: getAddonNames(serviceAddOns) || locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <SelectAddons
          isDisableFormValues={true}
          isFormEditMode={isFormEditMode}
          selectedServicesList={getAllValidServices(allTabsPayload, serviceAddOns, [], true)}
          handleClose={handleCloseDialog}
          serviceAddOns={serviceAddOns}
          handleAddOnChange={handleAddOnChange}
          serviceSelection={serviceSelection}
          locationId={selectedStates?.location?.id}
        />
      )
    },
    {
      stepCount: 4,
      caption: locales[language].SELECT_PRACTITIONER,
      subCaption: currentStep === 4 ? selectedPractitionerInTab : selectedPractitionerInTimeSlot,
      renderComponent: (
        <SelectPractitioner
          isDisableFormValues={true}
          isFormEditMode={isFormEditMode}
          selectedGroupId={selectedGroupId}
          setSelectedGroupId={setSelectedGroupId}
          handleClose={handleCloseDialog}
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
          locationId={selectedStates?.location?.id}
          setSelectedSlots={setSelectedSlots}
          trainerId={trainerId}
          clientId={externalId}
        />
      )
    },
    {
      stepCount: 5,
      caption: locales[language].SELECT_DATE_TIME,
      subCaption: locales[language].STEPPER_REQUIRED_TEXT,
      renderComponent: (
        <SelectDateTime
          isDisableFormValues={true}
          isFormEditMode={isFormEditMode}
          allTabsPayload={allTabsPayload}
          selectedStates={selectedStates}
          handleClose={handleCloseDialog}
          serviceSelectionGrouped={serviceSelectionGrouped}
          setAllTabsPayload={setAllTabsPayload}
          setSelectedSlots={setSelectedSlots}
          selectedSlots={selectedSlots}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          servicesWithPractitioners={servicesWithPractitioners}
          setServicesWithPractitioners={setServicesWithPractitioners}
          serviceAddOns={serviceAddOns}
          defaultCriteria={defaultCriteria}
        />
      )
    }
  ];

  const maxStepsCount = stepDefinations && stepDefinations?.length - 1;
  const createNewClient = (payload, proceed) => {
    const apiPayload = JSON.parse(JSON.stringify(payload));
    const shouldUpdate = !(savedClientData && JSON.stringify(payload) === JSON.stringify(savedClientData));
    if (shouldUpdate) {
      if (selectUserApproach === USER_APPROACH.NEW && externalId && savedClientData?.email === payload.email) {
        apiPayload.externalId = externalId;
      }

      dispatch(addNewClient(apiPayload))
        .unwrap()
        .then((resp) => {
          setSavedClientData(payload);
          setCustomerId(resp?.data?.clientId);
          setExternalId(resp?.data?.externalId);
          typeof proceed === "function" && proceed();
        })
        .catch((err) => {
          dispatch(
            closeSnackBar({
              open: true,
              message: err?.message,
              type: "error"
            })
          );
        });
    } else {
      proceed();
    }
  };
  async function validateFields(proceed) {
    const fieldsToBeValidated = ["firstName", "lastName", "email", "phone"];
    const result = await trigger(fieldsToBeValidated);
    if (result) {
      const { firstName, lastName, email, phone, membershipStatus } = getValues();
      const locID = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
      const locations = JSON.parse(localStorage.getItem("app_meta_location"));
      const countryId = _first(locations?.filter((location) => location.id === locID.locationId))?.countryId;
      const payload = {
        firstName,
        lastName,
        phoneNo: phone,
        email,
        createdBy,
        membershipStatus,
        defaultLocation: defaultLocation?.locationName,
        countryCode: countries[countryId]?.code,
        countryId
      };

      createNewClient(payload, proceed);
    }
  }
  const onSubmitCallBack = (proceed) => {
    if (currentStep === 0) {
      if (selectUserApproach === USER_APPROACH.NEW) {
        validateFields(proceed);
      } else {
        createNewClient(
          {
            ...detailsData,
            createdBy,
            countryId: getCountryIdByCountryCode(countries, detailsData?.countryCode)
          },
          proceed
        );
      }
    } else if (currentStep < maxStepsCount) {
      typeof proceed === "function" && proceed();
    } else {
      formRef.current.requestSubmit();
    }
  };
  const handleServiceAddMore = () => {
    setCurrentStep(2);
    setIsShowBookingSummary(false);
  };

  const isShowNextButton = (step) => {
    switch (step) {
      case 0:
        return selectUserApproach === USER_APPROACH.EXISTING
          ? isClientDetails && isShowAddAppointmentLine
          : isShowAddAppointmentLine;
      case 1:
        return Boolean(selectedStates?.location?.id);
      case 2:
        return serviceSelectionGrouped?.length > 0;
      case 4:
        return Boolean(
          anyPractitioner.length + hasPractitionerData(serviceSelectionGrouped)?.length === serviceSelection?.length
        );
      case 5:
        return (
          !hasError &&
          selectedSlots?.length > 0 &&
          selectedSlots.length === getAllValidServices(allTabsPayload, serviceAddOns)?.length
        );
      default:
        return true;
    }
  };

  useEffect(() => {
    if (serviceSelection?.length) {
      const allServices = serviceSelection;
      const grouped_data = _.groupBy(allServices, APPOINTMENT_CONSTANSTS.SERVICEGROUP_NAME);
      const modifiedData = [];
      if (grouped_data) {
        Object.keys(grouped_data).forEach((item) => {
          if (item !== "undefined") {
            modifiedData.push({
              serviceGroupName: item,
              serviceGroupId: _first(grouped_data[item])?.eventGroupId,
              services: grouped_data[item]
            });
          }
        });
      }
      setServiceSelectionGrouped(modifiedData);
    }
  }, [serviceSelection]);
  return (
    <>
      {isShowBookingSummary ? (
        <BookingSummaryDialog
          maxWidth={dialogStyle().dialogBoxMaxWidth}
          fullWidth
          handleCloseDialog={handleCloseDialog}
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
          setDefaultCriteria={setDefaultCriteria}
          isRebookAppointment={true}
        />
      ) : (
        <Dialog maxWidth={dialogStyle().dialogBoxMaxWidth} fullWidth open={isOpen}>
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
export default RebookAppointmentDialog;

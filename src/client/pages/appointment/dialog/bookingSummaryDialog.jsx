import { Box, Button, Dialog, DialogContent, Grid, Typography } from "@mui/material";
import { DEFAULT_GRATUITY_PERCENTAGE, GRATUITY, GRATUITY_TYPE, REDUX_KEYS, STATUS_CHECKS } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { find as _find, first as _first } from "lodash";
import {
  createAppointment,
  resetMultiRecurringPayload,
  resetMultiRecurringstatusPayload,
  zeroDollarTransaction,
  getServiceDiscounts
} from "@redux/slices/appointmentSlice";
import { encryptData, getCurrencyByLocationId, getCountryCodeByLocationId } from "@utils/common";
import { getNumberOfAppointments, getRecurringTypeData } from "@utils/recurringAppointment";
import { getPriceFormat, getServicesTotalAmount, getServicesTotalTax, calculateDiscount, calculateGratuityAmount } from "@utils/appointment";
import { useDispatch, useSelector } from "react-redux";

import AppointmentStyles from "../AppointmentStyleConstants";
import Backdrop from "@components/loader";
import BookingSummaryLeftPanel from "./bookingSummaryLeftPanel";
import BookingSummaryRightPanel from "./bookingSummaryRightPanel";
import { Close } from "@mui/icons-material";
import Notes from "../components/notes";
import EmailSettings from "../components/emailSettings";
import PaymentDetails from "./paymentDetails";
import { convertDateToUTC } from "@utils/date";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import axios from "axios";
import PropTypes from 'prop-types';

const BookingSummaryDialog = ({
  open,
  onClose,
  bookingSummaryData,
  handleServiceAddMore,
  handleRemoveService,
  serviceSelection,
  setSuccessData,
  handleAppointmentSuccess,
  handleAddOnChange,
  services,
  isUpdateAppointment,
  handleCloseDialog,
  setDefaultCriteria,
  isRebookAppointment
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const clientDetailsData = useSelector((state) => state.clientDetails?.data?.data);
  const createdBy = navigations?.data?.userId;
  const { appointmentDate, customerDetails, location, clientCardsList } = bookingSummaryData;
  const [isLoading, setIsLoading] = useState(false);
  const [tax, setTax] = useState(0);
  const [notes, setNotes] = useState("");
  const [recurringCharges, setRecurringCharges] = useState(0);
  const [isShowRecurringCharges, setIsShowRecurringCharges] = useState(false);
  const [gratuityType, setGratuityType] = useState(GRATUITY.PERCENT);
  const countryCode = getCountryCodeByLocationId(location?.id);
  const [gratuityPercent, setGratuityPercent] = useState(countryCode === "UK" ? 0 : DEFAULT_GRATUITY_PERCENTAGE);
  const [isOpenGratuity, setIsOpenGratuity] = useState(false);
  const [gratuityAmount, setGratuityAmount] = useState(0);
  const [servicesTotalAmount, setServicesTotalAmount] = useState(0);
  const [servicesWithRecurring, setServicesWithRecurring] = useState([]);
  const multiRecurringPayload = useSelector((state) => state[REDUX_KEYS.APPOINTMENT].multiRecurringPayload);
  const [cardSelected, setCardSelected] = useState(null);
  const [isCardAdded, setIsCardAdded] = useState(false);
  const [isSkipCard, setIsSkipCard] = useState(false);
  const [isBtnEnable, setIsBtnEnable] = useState(false);
  const [clientCardsListData, setClientCardsListData] = useState(clientCardsList);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [grandTotalValue, setGrandTotalValue] = useState(null);
  const [discountDetails, setDiscountDetails] = useState([]);
  const [totalServiceAmountForSingleOccurance, setTotalServiceAmountForSingleOccurance] = useState(null);
  const [emailSettingValues, setEmailSettingValues] = useState({
    sendConfirmation: true,
    sendReminder: true,
  });
  const [gratuityComponentMeta, setGratuityComponentMeta] = useState(services.map(() => []));
  const handleEmailSettingChange = (emailSettingName, value) => {
    setEmailSettingValues((prevState) => ({
      ...prevState,
      [emailSettingName]: value,
    }));
  };
  const currencyCode = getCurrencyByLocationId(location?.id, true);
  const handleCardChange = (event) => {
    if (event?.target?.value) {
      setCardSelected(event.target.value);
      getAuthZeroTransaction(event.target.value);
    } else setCardSelected(null);
  };
  const [isAdyenPilot, setIsAdyenPilot] = useState(false);

  const handleIsCardAdded = (status) => {
    setIsCardAdded(status);
  };

  const getAppointmentCount = (id) => {
    return (
      servicesWithRecurring?.length > 0 &&
      _find(servicesWithRecurring, (service) => service?.serviceId === id)?.appointmentCount
    );
  };

  const getAuthZeroTransaction = (selectedCardNumber) => {
    let payload = {
      facilityId: location?.id, // -- -> Location Id
      memberId: customerDetails?.externalId, // ---> Member Id / external Id
      paySourceId: _first(clientCardsListData?.filter((x) => x.paySourceId === Number(selectedCardNumber)))?.paySourceId,
      isStaffFacing: true
    };
    if (isAdyenPilot) {
      payload = {
        ...payload,
        source: "SPA",
        channel: "Web",
        paymentGateway: "Adyen",
        homeFacilityId: clientDetailsData?.clientHomeExternalFaicilityId || location?.locationExternalId,
        threeDSReturnUrl: window.location.origin
      };
    }
    setIsLoading(true);
    dispatch(zeroDollarTransaction(payload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        if (
          resp?.data?.transactionDetails?.processorMessage?.toLowerCase() === locales[language].APPROVED.toLowerCase()
        ) {
          dispatch(
            showSnackBar({
              open: true,
              message: resp?.data?.transactionDetails?.processorMessage,
              type: STATUS_CHECKS.SUCCESS
            })
          );
          handleIsCardAdded(true);
          setIsBtnEnable(true);
        } else {
          setIsLoading(false);
          dispatch(
            showSnackBar({
              open: true,
              message: resp?.data?.transactionDetails?.processorMessage,
              type: STATUS_CHECKS.ERROR
            })
          );
          handleIsCardAdded(false);
          setCardSelected(null);
          setIsBtnEnable(false);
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
        handleIsCardAdded(false);
        setCardSelected(null);
        setIsBtnEnable(false);
      });
  };

  const recurringDetails = multiRecurringPayload?.data;
  // calculating gratuity
  useEffect(() => {
    if (gratuityType === GRATUITY.CASH) {
      setGratuityAmount(0);
    }else if(servicesTotalAmount === 0 && gratuityType === GRATUITY.PERCENT){
      setGratuityAmount(0);
      setGratuityPercent(0);
    } else if (servicesTotalAmount > 0 && gratuityType === GRATUITY.PERCENT) {
      const totalGratuityAmount = gratuityComponentMeta.reduce((acc, curr) => acc + curr.amountWithGratuity, 0);
      setGratuityAmount(totalGratuityAmount);
      const gratuityPercent = (totalGratuityAmount / servicesTotalAmount) * 100;
      setGratuityPercent(gratuityPercent.toFixed(2));
    } else {
      setGratuityAmount(0);
    }
  }, [gratuityType, gratuityComponentMeta, servicesTotalAmount]);

  // calculating total recurring charges for services
  useEffect(() => {
    if (servicesWithRecurring?.length) {
      let allRecurringCharges = servicesWithRecurring.reduce((acc, curr) => acc + curr.recurringCharges, 0);
      allRecurringCharges += servicesWithRecurring.reduce((acc, curr) => acc + curr.addOnRecurringTotalAmount, 0);
      setRecurringCharges(getPriceFormat(allRecurringCharges));
    } else {
      setRecurringCharges(0);
    }
  }, [servicesWithRecurring]);

  const handleCloseDialogHere = () => {
    dispatch(resetMultiRecurringPayload());
    dispatch(resetMultiRecurringstatusPayload());
    handleCloseDialog();
  };
  // calculating services subtotal and tax based on recurring data
  useEffect(() => {
    let totalServicesAmount = 0;
    let taxByAllServices = 0;
    let totalServiceAmountForSingleOccurance = 0;
    if (serviceSelection?.length && services?.length) {
      totalServicesAmount = getServicesTotalAmount(serviceSelection, services, servicesWithRecurring);
      totalServiceAmountForSingleOccurance = servicesWithRecurring.length
        ? getServicesTotalAmount(serviceSelection, services, [])
        : null;
      taxByAllServices = getServicesTotalTax(serviceSelection, services, servicesWithRecurring, discountAmount);
    }
    setServicesTotalAmount(getPriceFormat(totalServicesAmount));
    setTax(getPriceFormat(taxByAllServices));
    setTotalServiceAmountForSingleOccurance(totalServiceAmountForSingleOccurance);
  }, [servicesWithRecurring, services, serviceSelection, discountAmount]);

  useEffect(() => {
    if (recurringDetails?.length && serviceSelection?.length && services.length) {
      const serviceAppointments = [];
      recurringDetails.forEach((item) => {
        const service = serviceSelection.find((e) => e.id === item.serviceId);
        if (service) {
          const totalAppointmentsForEachService = Number(getNumberOfAppointments(item.recurring));
          const paymentApplicableAppointmentsCount = service.isPackage
            ? (totalAppointmentsForEachService > service?.quantity &&
              totalAppointmentsForEachService - service?.quantity) ||
            0
            : totalAppointmentsForEachService;

          const addOns = services.length ? services.find((e) => e.id === item.serviceId)?.addOns : [];
          let addOnRecurringTotalAmount = 0;
          let addOnRecurringTotalTax = 0;
          addOns.forEach((eachAddon) => {
            const paymentAppointmentsCountForAddons = eachAddon.isPackageAddon
              ? (totalAppointmentsForEachService > eachAddon?.quantity &&
                totalAppointmentsForEachService - eachAddon?.quantity) ||
              0
              : totalAppointmentsForEachService;
            addOnRecurringTotalAmount += Number(eachAddon.rate || 0) * paymentAppointmentsCountForAddons;
            addOnRecurringTotalTax +=
              ((Number(eachAddon.rate || 0) * Number(eachAddon.tax?.tax || 0)) / 100) *
              paymentAppointmentsCountForAddons;
          });
          serviceAppointments.push({
            serviceId: item.serviceId,
            appointmentCount: totalAppointmentsForEachService,
            basePrice: service?.basePrice,
            recurringCharges: service?.basePrice
              ? Number(paymentApplicableAppointmentsCount * Number(service.basePrice))
              : 0,
            addOnRecurringTotalAmount,
            recurringTax: service?.basePrice
              ? ((Number(service?.basePrice) * Number(service?.taxdetails?.tax || 0)) / 100) *
              paymentApplicableAppointmentsCount +
              Number(addOnRecurringTotalTax || 0)
              : 0
          });
        }
      });
      setServicesWithRecurring(serviceAppointments);
    } else {
      setServicesWithRecurring([]);
    }
  }, [recurringDetails, serviceSelection, services]);

  const calculateGrandTotal = (discountAmount) => {
    if (discountAmount) {
      return getPriceFormat(
        Number(servicesTotalAmount) +
        Number(tax) +
        Number(gratuityAmount) -
        calculateDiscount(discountAmount, servicesTotalAmount, totalServiceAmountForSingleOccurance)?.discountedAmount
      );
    } else {
      return getPriceFormat(Number(servicesTotalAmount) + Number(tax) + Number(gratuityAmount));
    }
  };
  const grandValueTemp = calculateGrandTotal();
  useEffect(() => {
    if (discountAmount) {
      setGrandTotalValue(calculateGrandTotal(discountAmount));
    } else {
      setGrandTotalValue(grandValueTemp);
    }
  }, [discountAmount, grandValueTemp]);
  const getGratuityType = (type) => {
    switch (type) {
      case GRATUITY.CASH.toLowerCase():
        return GRATUITY_TYPE.CASH;
      case GRATUITY.PERCENT.toLowerCase():
        return GRATUITY_TYPE.PERCENT;
      case GRATUITY.DOLLAR.toLowerCase():
        return GRATUITY_TYPE.DOLLAR;
    }
  };
  const successDataServices = [];
  const appointmentPayloadV2 = {
    validationOnly: false,
    locationId: location?.id,
    appointmentNotes: notes ? encryptData(notes) : "",
    createdBy,
    events: services?.length
      ? services.map((service) => {
        const serviceId = service.id;
        const gratuityCompoentMetaService = gratuityComponentMeta.find(service => service.serviceId === serviceId);
        const serviceRecurring =
          multiRecurringPayload?.data?.length && multiRecurringPayload?.data.find((e) => e.serviceId === serviceId);
        const recurringData = serviceRecurring?.recurring;
        const addons = service.addOns?.length ? service.addOns.map((eachItem) => eachItem.id) : [];
        const startDate = recurringData
          ? convertDateToUTC(getRecurringTypeData(recurringData)?.startDate, true)
          : convertDateToUTC(appointmentDate, true);
        const paySourceId =
          isSkipCard || !clientDetailsData?.cardOnFile?.length
            ? null
            : clientDetailsData?.cardOnFile?.find((card) => card?.paySourceId === Number(cardSelected))
              ?.paySourceId ?? null;

        const eventDetails = {
          eventTypeId: serviceId,
          serviceProviderPref: service.trainerPref,
          addons,
          startDate,
          startTime: service.timeSlots?.start,
          employees: [service.selectedPractitioner?.id],
          clients: [
            {
              clientId: customerDetails.clientId,
              notes: "",
              payment: {
                paySourceId,
                gratuity: {
                  typeId: getGratuityType(gratuityType?.toLowerCase()),
                  value: getGratuityType(gratuityType?.toLowerCase()) === 1 ? 0 : gratuityCompoentMetaService?.customGratuityPercent.toString() || gratuityCompoentMetaService?.gratuityPercent.toString()
                },
                discountCode: Number(selectedDiscount?.discountCodeId) || null
              }
            }
          ]
        };
        if (recurringData) {
          eventDetails.recurrenceType = recurringData ? getRecurringTypeData(recurringData)?.recurrenceType : null;
        }
        successDataServices.push({
          name: service.name,
          parentServiceName: service.parentServiceName,
          appointmentDate: startDate,
          isReccuring: Boolean(recurringData),
          startTime: service.timeSlots?.start,
          endTime: service.timeSlots?.end,
          addOns: service.addOns?.length
            ? service.addOns.map((eachItem) => {
              return { name: eachItem.name };
            })
            : [],
          practitionerName: service?.selectedPractitioner?.name
        });
        return eventDetails;
      })
      : "",
    isRebookEvent: !!isRebookAppointment,
    sendConfirmation: emailSettingValues?.sendConfirmation,
    sendReminder: emailSettingValues?.sendReminder
  };
  const handleApiResponse = (resp, isUpdate) => {
    if (resp?.eventSeriesId?.length) {
      dispatch(resetMultiRecurringPayload());
      dispatch(resetMultiRecurringstatusPayload());
      const updatedResponse = { customerDetails, services: successDataServices };
      setSuccessData(updatedResponse);
      handleAppointmentSuccess(true);
    } else {
      showSnackBar({
        open: true,
        message: isUpdate
          ? locales[language].FAILED_TO_UPDATE_APPOINTMENT
          : locales[language].FAILED_TO_CREATE_APPOINTMENT,
        type: "error"
      });
    }
  };
  const handleSubmit = () => {
    setIsLoading(true);
    dispatch(createAppointment(appointmentPayloadV2))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        handleApiResponse(resp, false);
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

  const isAdyenPilotPayment = async (facilityId) => {
    await axios
      .get(`${process.env.EQUINOX_API_HOST}/v6/payment/adyen/pilot/${facilityId}`)
      .then((response) => {
        setIsAdyenPilot(response?.data?.adyenPilotClub);
      })
      .catch((e) => {
        return false;
      });
  };

  useEffect(() => {
    setIsLoading(true);
    dispatch(getServiceDiscounts())
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        setDiscountDetails(resp);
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
    isAdyenPilotPayment(clientDetailsData?.clientHomeExternalFaicilityId || location?.locationExternalId);
  }, []);

  useEffect(() => {
    const serviceWithGratuity = [];
    services.map((item) => {
        const recuringService = recurringDetails.find((e) => e.serviceId === item.id);
        let amountWithGratuity = 0;
        let totalRecuringAppointments = 0;
        if (recuringService) {
          totalRecuringAppointments = Number(getNumberOfAppointments(recuringService.recurring));
        }
        switch (countryCode) {
          case "US":
            amountWithGratuity = calculateGratuityAmount(item?.gratuityUS, item?.basePrice, totalRecuringAppointments, item?.addOns);
            serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: item?.gratuityUS || 0, gratuityPercent: 0, amountWithGratuity });
            return item?.gratuityUS || 0;
          case "UK":
            amountWithGratuity = calculateGratuityAmount(item?.gratuityUK, item?.basePrice, totalRecuringAppointments, item?.addOns);
            serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: item?.gratuityUK || 0, gratuityPercent: 0, amountWithGratuity });
            return item?.gratuityUK || 0;
          case "CA":
            amountWithGratuity = calculateGratuityAmount(item?.gratuityCA, item?.basePrice, totalRecuringAppointments, item?.addOns);
            serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: item?.gratuityCA || 0, gratuityPercent: 0, amountWithGratuity });
            return item?.gratuityCA || 0;
          default:
            return serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: 0, gratuityPercent: 0, amountWithGratuity });;
        }
    });
    setGratuityComponentMeta(serviceWithGratuity);
  }, []);

  return (
    <Dialog disableEscapeKeyDown open={open} onClose={onClose} fullWidth maxWidth="xl">
      <DialogContent sx={{ paddingLeft: "0px", paddingTop: "0px", paddingBottom: "0px" }}>
        {isLoading && <Backdrop open={isLoading} />}
        <Box>
          <Grid container>
            <BookingSummaryLeftPanel
              bookingSummaryData={{ ...bookingSummaryData, services }}
              recurringDetails={recurringDetails}
              serviceSelection={serviceSelection}
            />
            <Grid item lg={9} md={9} sx={{ paddingLeft: "30px" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={AppointmentStyles().bookingSummaryTitle}>
                  {locales[language].BOOKING_SUMMARY}
                </Typography>
                <Button onClick={handleCloseDialogHere} sx={AppointmentStyles().summaryClose}>
                  <Close />
                </Button>
              </Box>
              <Grid container spacing={3}>
                <Grid item lg={7} md={12}>
                  <BookingSummaryRightPanel
                    selectedLocation={bookingSummaryData?.location}
                    gratuityType={gratuityType}
                    setGratuityType={setGratuityType}
                    recurringCharges={recurringCharges}
                    setIsShowRecurringCharges={setIsShowRecurringCharges}
                    isShowRecurringCharges={isShowRecurringCharges}
                    calculateGrandTotal={calculateGrandTotal}
                    handleRemoveService={handleRemoveService}
                    handleServiceAddMore={handleServiceAddMore}
                    servicesTotalAmount={servicesTotalAmount}
                    gratuityAmount={gratuityAmount}
                    serviceSelection={serviceSelection}
                    tax={tax}
                    isOpenGratuity={isOpenGratuity}
                    setIsOpenGratuity={setIsOpenGratuity}
                    services={services}
                    handleAddOnChange={handleAddOnChange}
                    recurringDetails={recurringDetails}
                    gratuityPercent={gratuityPercent}
                    servicesWithRecurring={servicesWithRecurring}
                    isUpdateAppointment={isUpdateAppointment}
                    currencyCode={currencyCode}
                    discountAmount={discountAmount}
                    setDiscountAmount={setDiscountAmount}
                    setSelectedDiscount={setSelectedDiscount}
                    selectedDiscount={selectedDiscount}
                    calculateDiscount={calculateDiscount}
                    grandTotalValue={grandTotalValue}
                    totalServiceAmountForSingleOccurance={totalServiceAmountForSingleOccurance}
                    discountData={discountDetails}
                    gratuityComponentMeta={gratuityComponentMeta}
                    setGratuityComponentMeta={setGratuityComponentMeta}
                  />
                </Grid>
                <Grid item lg={5} md={12}>
                  <PaymentDetails
                    currencyCode={currencyCode}
                    grandTotal={calculateGrandTotal()}
                    clientCardsList={clientCardsListData}
                    handleCardChange={handleCardChange}
                    cardSelected={cardSelected}
                    handleIsCardAdded={handleIsCardAdded}
                    setClientCardsList={setClientCardsListData}
                    setIsCardAdded={setIsCardAdded}
                    setIsSkipCard={setIsSkipCard}
                    isSkipCard={isSkipCard}
                    isCardAdded={isCardAdded}
                    isBtnEnable={isBtnEnable}
                    discountAmount={discountAmount}
                    calculateGrandTotal={calculateGrandTotal}
                    grandTotalValue={grandTotalValue}
                    country={countryCode}
                    homeFacilityId={clientDetailsData?.clientHomeExternalFaicilityId || location?.locationExternalId}
                  />
                </Grid>
                {recurringDetails?.length === 0 && (
                  <Grid item lg={7} md={12}>
                    <EmailSettings onChange={handleEmailSettingChange} />
                  </Grid>
                )}
                <Grid item lg={12} md={12}>
                  <Notes onChange={(e) => setNotes(e.target.value)} notesValue={notes} />
                </Grid>
              </Grid>
              <Box sx={{ textAlign: "end", marginTop: "12px" }}>
                <Button
                  sx={AppointmentStyles().summaryBackButton}
                  disabled={isLoading}
                  onClick={() => {
                    onClose();
                    if (setDefaultCriteria) {
                      setDefaultCriteria(null);
                    }
                  }}
                >
                  {" "}
                  {locales[language].BACK}
                </Button>
                {serviceSelection?.length > 0 && (
                  <Button disabled={!isCardAdded} sx={AppointmentStyles().summarySelectButton} onClick={handleSubmit}>
                    {" "}
                    {isUpdateAppointment ? locales[language].RESCHEDULE : locales[language].CREATE_APPOINTMENT}
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

BookingSummaryDialog.propTypes = {
  bookingSummaryData: PropTypes.shape({
    location: PropTypes.object,
  }),
  services: PropTypes.arrayOf(PropTypes.shape({
    map: PropTypes.func,
  }))
};

export default BookingSummaryDialog;

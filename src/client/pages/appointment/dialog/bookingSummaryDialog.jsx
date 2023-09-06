import { Box, Button, Dialog, DialogContent, Grid, Typography } from "@mui/material";
import { DEFAULT_GRATUITY_PERCENTAGE, GRATUITY, REDUX_KEYS, STATUS_CHECKS } from "@config/app-config";
import React, { useEffect, useState } from "react";
import {
  createAppointment,
  resetMultiRecurringPayload,
  resetMultiRecurringstatusPayload,
  updateAppointment,
  zeroDollarTransaction
} from "@redux/slices/appointmentSlice";
import { getNumberOfAppointments, getRecurringTypeData } from "@utils/recurringAppointment";
import { getPriceFormat, getServicesTotalAmount, getServicesTotalTax } from "@utils/appointment";
import { useDispatch, useSelector } from "react-redux";

import AppointmentStyles from "../AppointmentStyleConstants";
import Backdrop from "@components/loader";
import BookingSummaryLeftPanel from "./bookingSummaryLeftPanel";
import BookingSummaryRightPanel from "./bookingSummaryRightPanel";
import { Close } from "@mui/icons-material";
import Notes from "../components/notes";
import PaymentDetails from "./paymentDetails";
import { first as _first } from "lodash";
import { convertDateToUTC } from "@utils/date";
import { encryptData, getCurrencyByLocationId } from "@utils/common";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";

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
  handleCloseDialog
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const clientDetailsData = useSelector((state) => state.clientDetails?.data?.data);
  const createdBy = navigations?.data?.userId;
  const { appointmentDate, customerDetails, location, appointmentDetails, clientCardsList } = bookingSummaryData;
  const [isLoading, setIsLoading] = useState(false);
  const [tax, setTax] = useState(0);
  const [notes, setNotes] = useState("");
  const [recurringCharges, setRecurringCharges] = useState(0);
  const [isShowRecurringCharges, setIsShowRecurringCharges] = useState(false);
  const [gratuityType, setGratuityType] = useState(GRATUITY.PERCENT);
  const [gratuityPercent, setGratuityPercent] = useState(DEFAULT_GRATUITY_PERCENTAGE);
  const [isOpenGratuity, setIsOpenGratuity] = useState(false);
  const [gratuityAmount, setGratuityAmount] = useState(0);
  const [servicesTotalAmount, setServicesTotalAmount] = useState(0);
  const [customGratuityValue, setCustomGratuityValue] = useState(0);
  const [servicesWithRecurring, setServicesWithRecurring] = useState([]);
  const multiRecurringPayload = useSelector((state) => state[REDUX_KEYS.APPOINTMENT].multiRecurringPayload);
  const [cardSelected, setCardSelected] = useState(null);
  const [isCardAdded, setIsCardAdded] = useState(false);
  const [clientCardsListData, setClientCardsList] = useState(clientCardsList);
  const currencyCode = getCurrencyByLocationId(location?.id, true);
  const handleCardChange = (event) => {
    if (event?.target?.value) {
      setCardSelected(event.target.value);
      getAuthZeroTransaction(event.target.value);
    } else setCardSelected(null);
  };

  const handleIsCardAdded = (status) => {
    setIsCardAdded(status);
  };

  const getAuthZeroTransaction = (selectedCardNumber) => {
    const payload = {
      facilityId: location?.id, // -- -> Location Id
      memberId: customerDetails?.externalId, // ---> Member Id / external Id
      paySourceId: _first(clientCardsListData?.filter((x) => x.cardNumber === selectedCardNumber))?.paySourceId
    };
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
        } else {
          dispatch(
            showSnackBar({
              open: true,
              message: resp?.data?.transactionDetails?.processorMessage,
              type: STATUS_CHECKS.ERROR
            })
          );
          handleIsCardAdded(false);
          setCardSelected(null);
        }
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
        handleIsCardAdded(false);
        setCardSelected(null);
      });
  };

  const recurringDetails = multiRecurringPayload?.data;
  // calculating gratuity
  useEffect(() => {
    if (servicesTotalAmount > 0) {
      if (gratuityType === GRATUITY.CASH) {
        setGratuityAmount(0);
      } else if (gratuityType === GRATUITY.PERCENT && gratuityPercent) {
        setGratuityAmount(getPriceFormat(servicesTotalAmount * (Number(gratuityPercent) / 100)));
      } else if (gratuityType === GRATUITY.DOLLAR && customGratuityValue) {
        setGratuityAmount(getPriceFormat(Number(customGratuityValue)));
      } else {
        setGratuityAmount(0);
      }
    } else {
      setGratuityAmount(0);
    }
  }, [gratuityPercent, gratuityType, customGratuityValue, servicesTotalAmount]);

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
    if (serviceSelection?.length && services?.length) {
      totalServicesAmount = getServicesTotalAmount(serviceSelection, services, servicesWithRecurring);
      taxByAllServices = getServicesTotalTax(serviceSelection, services, servicesWithRecurring);
    }
    setServicesTotalAmount(getPriceFormat(totalServicesAmount));
    setTax(getPriceFormat(taxByAllServices));
  }, [servicesWithRecurring, services, serviceSelection]);

  useEffect(() => {
    if (recurringDetails?.length && serviceSelection?.length && services.length) {
      const serviceAppointments = [];
      recurringDetails.forEach((item) => {
        const service = serviceSelection.find((e) => e.id === item.serviceId);
        if (service) {
          const totalAppointmentsForEachService = Number(getNumberOfAppointments(item.recurring));
          const paymentApplicableAppointmentsCount =
            (service.isPackage &&
              (totalAppointmentsForEachService > service.quantity
                ? totalAppointmentsForEachService - service.quantity
                : 0)) ||
            totalAppointmentsForEachService;
          const addOns = services.length ? services.find((e) => e.id === item.serviceId)?.addOns : [];
          let addOnRecurringTotalAmount = 0;
          let addOnRecurringTotalTax = 0;
          addOns.forEach((eachAddon) => {
            addOnRecurringTotalAmount += Number(eachAddon.rate || 0) * paymentApplicableAppointmentsCount;
            addOnRecurringTotalTax +=
              ((Number(eachAddon.rate || 0) * Number(eachAddon.tax?.tax || 0)) / 100) *
              paymentApplicableAppointmentsCount;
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
    }
  }, [recurringDetails, serviceSelection, services]);

  const calculateGrandTotal = () => {
    return getPriceFormat(Number(servicesTotalAmount) + Number(tax) + Number(gratuityAmount));
  };
  const successDataServices = [];
  const appointmentPayloadV2 = {
    validationOnly: false,
    locationId: location?.id,
    appointmentNotes: notes ? encryptData(notes) : "",
    createdBy,
    events: services?.length
      ? services.map((service) => {
          const serviceId = service.isPackage ? service.eventTypeId : service.id;
          const serviceRecurring =
            multiRecurringPayload?.data?.length && multiRecurringPayload?.data.find((e) => e.serviceId === serviceId);
          const recurringData = serviceRecurring?.recurring;
          const addons = service.addOns?.length ? service.addOns.map((eachItem) => eachItem.id) : [];
          const startDate = recurringData
            ? convertDateToUTC(getRecurringTypeData(recurringData)?.startDate, true)
            : convertDateToUTC(appointmentDate, true);
          const eventDetails = {
            eventTypeId: serviceId,
            serviceProviderPref: service.trainerPref,
            addons,
            startDate,
            startTime: service.timeSlots?.start,
            employees: [service.selectedPractitioner?.id],
            clients: [
              {
                clientId: customerDetails.clientId || 0,
                notes: "",
                payment: {
                  paySourceId: clientDetailsData?.cardOnFile?.length
                    ? clientDetailsData?.cardOnFile?.find((card) => card?.cardNumber === cardSelected)?.paySourceId
                    : null,
                  gratuity: {
                    type: gratuityType?.toLowerCase(),
                    value: gratuityPercent ? gratuityPercent.toString() : customGratuityValue?.toString()
                  }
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
      : ""
  };
  // const appointmentPayload = {
  //   locationId: location?.id,
  //   appointmentDate: convertDateToUTC(appointmentDate),
  //   customer: {
  //     firstname: customerDetails.firstName,
  //     lastname: customerDetails.lastName,
  //     email: customerDetails.email,
  //     phone: customerDetails.phone,
  //     customerId: customerDetails.clientId || 0,
  //     isGuest: Boolean(!customerDetails.clientId),
  //     createdBy,
  //     serviceDetails: services?.length
  //       ? services.map((service) => {
  //           const serviceId = service.isPackage ? service.eventTypeId : service.id;
  //           const serviceRecurring =
  //             multiRecurringPayload?.data?.length && multiRecurringPayload?.data.find((e) => e.serviceId === serviceId);
  //           const recurringData = serviceRecurring?.recurring;
  //           const recurringTypeSelections = recurringData?.recurring_type_selections;
  //           return {
  //             servicePackageId: service.isPackage ? service.packageId : 0,
  //             id: serviceId,
  //             name: service.name,
  //             rate: service.basePrice,
  //             addons: service.addOns,
  //             practitioner: {
  //               id: service.selectedPractitioner?.id,
  //               name: service.selectedPractitioner?.name,
  //               trainerPref: service.trainerPref,
  //               timeSlots: [
  //                 {
  //                   start: service.timeSlots?.start,
  //                   end: calculateServiceDuration(service),
  //                   isRecurring: Boolean(serviceRecurring),
  //                   recurring: recurringData
  //                     ? {
  //                         start: convertDateToUTC(recurringData.start),
  //                         end: convertDateToUTC(recurringData.end),
  //                         recurring_frequency: recurringData.recurring_frequency,
  //                         recurring_type: recurringData.recurring_type,
  //                         recurring_type_selections: {
  //                           day:
  //                             recurringData.recurring_type === RECURRING_TYPES.DAY ? recurringTypeSelections?.day : 0,
  //                           week:
  //                             recurringData.recurring_type === RECURRING_TYPES.WEEK
  //                               ? recurringTypeSelections?.week
  //                               : null,
  //                           month:
  //                             recurringData.recurring_type === RECURRING_TYPES.MONTH
  //                               ? recurringTypeSelections?.month
  //                               : null
  //                         }
  //                       }
  //                     : null
  //                 }
  //               ]
  //             }
  //           };
  //         })
  //       : [],

  //     paymentDetails: {
  //       gratuity: {
  //         paymentType: gratuityType !== GRATUITY.CASH ? gratuityType : "",
  //         isInCash: gratuityType === GRATUITY.CASH,
  //         percentage: gratuityPercent,
  //         gratuityAmount: Number(gratuityAmount)
  //       },
  //       recurringCharges: 0,
  //       grandTotal: calculateGrandTotal()
  //     }
  //   },
  //   notes: notes ? encryptData(notes) : "",
  //   createdBy
  // };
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
    if (isUpdateAppointment) {
      // const updateAppointmentPayload = {
      //   ...appointmentPayload,
      //   appointmentId: appointmentDetails.appointmentId,
      //   appointmentSeriesId: appointmentDetails.appointmentSeriesId,
      //   appointmentStateId: appointmentDetails.appointmentStateId,
      //   modifiedBy: createdBy
      // };
      const updateAppointmentPayload = {
        ...appointmentPayloadV2,
        applyToSeries: false,
        rescheduledBy: createdBy
      };
      dispatch(updateAppointment(updateAppointmentPayload, appointmentDetails.appointmentId))
        .unwrap()
        .then((resp) => {
          setIsLoading(false);
          handleApiResponse(resp, true);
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
    } else {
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
    }
  };

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <Dialog disableEscapeKeyDown open={open} onClose={onClose} fullWidth maxWidth="xl">
      <DialogContent sx={{ paddingLeft: "0px", paddingTop: "0px", paddingBottom: "0px" }}>
        <Box>
          <Grid container>
            <BookingSummaryLeftPanel
              bookingSummaryData={{ ...bookingSummaryData, services }}
              recurringDetails={recurringDetails}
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
                <Grid item lg={7} md={7}>
                  <BookingSummaryRightPanel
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
                    setCustomGratuityValue={setCustomGratuityValue}
                    customGratuityValue={customGratuityValue}
                    handleAddOnChange={handleAddOnChange}
                    recurringDetails={recurringDetails}
                    gratuityPercent={gratuityPercent}
                    setGratuityPercent={setGratuityPercent}
                    servicesWithRecurring={servicesWithRecurring}
                    isUpdateAppointment={isUpdateAppointment}
                    currencyCode={currencyCode}
                  />
                </Grid>
                <Grid item lg={5} md={5}>
                  <PaymentDetails
                    currencyCode={currencyCode}
                    grandTotal={calculateGrandTotal()}
                    clientCardsList={clientCardsListData}
                    handleCardChange={handleCardChange}
                    cardSelected={cardSelected}
                    handleIsCardAdded={handleIsCardAdded}
                    setClientCardsList={setClientCardsList}
                  />
                </Grid>
                <Grid item lg={12} md={12}>
                  <Notes onChange={(e) => setNotes(e.target.value)} />
                </Grid>
              </Grid>
              <Box sx={{ textAlign: "end", marginTop: "12px" }}>
                <Button
                  sx={AppointmentStyles().summaryBackButton}
                  disabled={isLoading}
                  onClick={() => {
                    onClose();
                  }}
                >
                  {" "}
                  {locales[language].BACK}
                </Button>
                {serviceSelection?.length > 0 && (
                  <Button sx={AppointmentStyles().summarySelectButton} onClick={handleSubmit}>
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
export default BookingSummaryDialog;

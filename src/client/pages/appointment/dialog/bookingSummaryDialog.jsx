import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  Grid,
  Paper,
  TextareaAutosize,
  Typography
} from "@mui/material";
import { Close } from "@mui/icons-material";

import AppointmentStyles from "../AppointmentStyleConstants";
import NotesIcon from "@assets/images/svg/notesIcon.svg";
import React, { useEffect, useState } from "react";
import { locales } from "@translations";
import { useSelector, useDispatch } from "react-redux";
import { getServicesTotalAmount, getPriceFormat } from "@utils/appointment";
import { GRATUITY, RECURRING_TYPES, REDUX_KEYS } from "@config/app-config";
import BookingSummaryLeftPanel from "./bookingSummaryLeftPanel";
import { createAppointment } from "@redux/slices/appointmentSlice";
import BookingSummaryRightPanel from "./bookingSummaryRightPanel";
import PaymentDetails from "./paymentDetails";
import { getCachedUser } from "@config/msal-auth";
import { showSnackBar } from "@redux/slices/global";
import { updateAppointment } from "../../../redux/slices/appointmentSlice";
import { getYearMonthDateFormat } from "@utils/date";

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
  isFormEditMode
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { appointmentDate, customerDetails, location, services, taxByAllServices, appointmentDetails } =
    bookingSummaryData;
  const createdBy = getCachedUser()?.username;
  const gratuityPercentages = [15, 18, 20];
  const [isLoading, setIsLoading] = useState(false);
  const [tax, setTax] = useState(0);
  const [notes, setNotes] = useState("");
  const [recurringCharges, setRecurringCharges] = useState(0);
  const [isShowRecurringCharges, setIsShowRecurringCharges] = useState(false);
  const [gratuity, setGratuity] = useState(15);
  const [isOpenGratuity, setIsOpenGratuity] = useState(false);
  const [gratuityAmount, setGratuityAmount] = useState(0);
  const servicesTotalAmount = getServicesTotalAmount(serviceSelection, services);
  const [customGratuityValue, setCustomGratuityValue] = useState("");
  const [customGratuityType, setCustomGratuityType] = useState("");
  const multiRecurringPayload = useSelector((state) => state[REDUX_KEYS.APPOINTMENT].multiRecurringPayload);

  const recurringDetails = multiRecurringPayload?.data;

  useEffect(() => {
    if (gratuity && ![GRATUITY.CUSTOM].includes(gratuity)) {
      if (GRATUITY.CASH === gratuity) {
        setGratuityAmount(0);
      } else {
        setGratuityAmount(getPriceFormat(servicesTotalAmount * (Number(gratuity) / 100)));
      }
      setCustomGratuityType("");
      setCustomGratuityValue("");
    } else if (gratuity === GRATUITY.CUSTOM) {
      setGratuityAmount(0);
      if (customGratuityValue && customGratuityType === GRATUITY.CUSTOM_PERCENTAGE) {
        setGratuityAmount(getPriceFormat(servicesTotalAmount * (Number(customGratuityValue) / 100)));
      } else if (customGratuityValue) {
        setGratuityAmount(getPriceFormat(Number(customGratuityValue)));
      }
    }
  }, [gratuity, customGratuityType, customGratuityValue]);

  useEffect(() => {
    if (taxByAllServices) {
      setTax(getPriceFormat(servicesTotalAmount * (Number(taxByAllServices) / 100)));
    } else {
      setTax(0);
    }
  }, [taxByAllServices]);

  const calculateGrandTotal = () => {
    return getPriceFormat(Number(servicesTotalAmount) + Number(tax) + Number(gratuityAmount));
  };

  const appointmentPayload = {
    locationId: location?.id,
    appointmentDate: getYearMonthDateFormat(appointmentDate),
    customer: {
      firstname: customerDetails.firstName,
      lastname: customerDetails.lastName,
      email: customerDetails.email,
      phone: customerDetails.phone,
      customerId: customerDetails.clientId || 0,
      isGuest: Boolean(!customerDetails.clientId),
      createdBy,
      serviceDetails: services?.length
        ? services.map((service) => {
            const serviceId = service.isPackage ? service.eventTypeId : service.id;
            const serviceRecurring =
              multiRecurringPayload?.data?.length && multiRecurringPayload?.data.find((e) => e.serviceId === serviceId);
            const recurringData = serviceRecurring?.recurring;
            const recurringTypeSelections = recurringData?.recurring_type_selections;

            return {
              servicePackageId: service.isPackage ? service.packageId : 0,
              id: serviceId,
              name: service.name,
              rate: service.basePrice,
              addons: service.addOns,
              practitioner: {
                id: service.selectedPractitioner?.id,
                name: service.selectedPractitioner?.name,
                trainerPref: service.trainerPref,
                timeSlots: [
                  {
                    start: service.timeSlots?.start,
                    end: service.timeSlots?.end,
                    isRecurring: Boolean(serviceRecurring),
                    recurring: recurringData
                      ? {
                          start: getYearMonthDateFormat(recurringData.start),
                          end: getYearMonthDateFormat(recurringData.end),
                          recurring_frequency: recurringData.recurring_frequency,
                          recurring_type: RECURRING_TYPES[recurringData.recurring_type],
                          recurring_type_selections: {
                            day:
                              RECURRING_TYPES[recurringData.recurring_type] === RECURRING_TYPES.Day
                                ? recurringTypeSelections?.day
                                : 0,
                            week:
                              RECURRING_TYPES[recurringData.recurring_type] === RECURRING_TYPES.Week
                                ? recurringTypeSelections?.week
                                : null,
                            month:
                              RECURRING_TYPES[recurringData.recurring_type] === RECURRING_TYPES.Month
                                ? recurringTypeSelections?.month
                                : null
                          }
                        }
                      : null
                  }
                ]
              }
            };
          })
        : [],

      paymentDetails: {
        gratuity: {
          paymentType: "",
          isInCash: true,
          percentage: gratuityAmount
        },
        recurringCharges: 0,
        grandTotal: calculateGrandTotal()
      }
    },
    notes,
    createdBy,
    modifiedBy: createdBy
  };
  const handleSubmit = () => {
    setIsLoading(true);
    if (isFormEditMode) {
      updateAppointmentPayload = {
        ...appointmentPayload,
        appointmentId: appointmentDetails.appointmentId,
        appointmentSeriesId: appointmentDetails.appointmentSeriesId,
        appointmentStateId: appointmentDetails.appointmentStateId
      };

      dispatch(updateAppointment(updateAppointmentPayload))
        .unwrap()
        .then((resp) => {
          setIsLoading(false);
          setSuccessData(resp);
          handleAppointmentSuccess(true);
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
      dispatch(createAppointment(appointmentPayload))
        .unwrap()
        .then((resp) => {
          setIsLoading(false);
          setSuccessData(resp);
          handleAppointmentSuccess(true);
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
    dispatch(createAppointment(appointmentPayload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        setSuccessData(resp);
        handleAppointmentSuccess(true);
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

  return (
    <>
      <Dialog
        disableEscapeKeyDown
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="xl"
        PaperProps={AppointmentStyles().dialogBoxPaperProps}
      >
        <DialogContent sx={{ paddingLeft: "0px", paddingTop: "0px" }}>
          <Box>
            <Grid container>
              <BookingSummaryLeftPanel bookingSummaryData={bookingSummaryData} recurringDetails={recurringDetails} />
              <Grid item lg={9} md={9} sx={{ paddingLeft: "30px" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography sx={AppointmentStyles().bookingSummaryTitle}>
                    {locales[language].BOOKING_SUMMARY}
                  </Typography>
                  <Button onClick={onClose} sx={AppointmentStyles().summaryClose}>
                    <Close />
                  </Button>
                </Box>
                <Grid container spacing={3}>
                  <Grid item lg={6} md={6}>
                    <BookingSummaryRightPanel
                      gratuity={gratuity}
                      setGratuity={setGratuity}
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
                      gratuityPercentages={gratuityPercentages}
                      services={services}
                      setCustomGratuityValue={setCustomGratuityValue}
                      setCustomGratuityType={setCustomGratuityType}
                      customGratuityValue={customGratuityValue}
                      handleAddOnChange={handleAddOnChange}
                      recurringDetails={recurringDetails}
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <PaymentDetails grandTotal={calculateGrandTotal()} />
                  </Grid>
                  <Grid item lg={12} md={12}>
                    <Paper elevation={0} sx={AppointmentStyles().notesSummaryPaper}>
                      <Box sx={{ margin: "24px" }}>
                        <Box sx={{ display: "flex", marginBottom: "24px", gap: 1 }}>
                          <img src={NotesIcon} />
                          <Typography sx={AppointmentStyles().notesTitle}>{locales[language].NOTES}</Typography>
                        </Box>
                        <TextareaAutosize
                          fullWidth
                          minRows={3}
                          placeholder={locales[language].NOTES_ENTER}
                          style={AppointmentStyles().notesDescription}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </Box>
                    </Paper>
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
                    <Button disabled={isLoading} sx={AppointmentStyles().summarySelectButton} onClick={handleSubmit}>
                      {" "}
                      {locales[language].CREATE_APPOINTMENT}
                      {isLoading && <CircularProgress size={20} color="inherit" sx={{ marginLeft: "5px" }} />}
                    </Button>
                  )}
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};
export default BookingSummaryDialog;

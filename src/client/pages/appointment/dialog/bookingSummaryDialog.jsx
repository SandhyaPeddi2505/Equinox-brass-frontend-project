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
import { getServicesTotalAmount } from "@utils/appointment";
import { GRATUITY } from "@config/app-config";
import BookingSummaryLeftPanel from "./bookingSummaryLeftPanel";
import { createAppointment } from "@redux/slices/appointmentSlice";
import BookingSummaryRightPanel from "./bookingSummaryRightPanel";
import PaymentDetails from "./paymentDetails";
import { getCachedUser } from "@config/msal-auth";
import { showSnackBar } from "@redux/slices/global";
import { getDateISO } from "@utils/date";

const BookingSummaryDialog = ({
  open,
  onClose,
  bookingSummaryData,
  handleServiceAddMore,
  handleRemoveService,
  serviceSelection,
  setSuccessData,
  handleAppointmentSuccess
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [gratuity, setGratuity] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenGratuity, setIsOpenGratuity] = useState(false);
  const [tax, setTax] = useState(0);
  const [notes, setNotes] = useState("");
  const [recurringCharges, setRecurringCharges] = useState(0);
  const [isShowRecurringCharges, setIsShowRecurringCharges] = useState(false);
  const [gratuityAmount, setGratuityAmount] = useState(0);
  const gratuityPercentages = [15, 18, 20];
  const servicesTotalAmount = getServicesTotalAmount(serviceSelection);
  const createdBy = getCachedUser()?.username;

  useEffect(() => {
    if (gratuity && gratuity !== GRATUITY.CASH) {
      setGratuityAmount(Math.round(servicesTotalAmount * (gratuity / 100)));
    } else {
      setGratuityAmount(0);
    }
  }, [gratuity]);

  const calculateGrandTotal = () => {
    return servicesTotalAmount + tax + gratuityAmount;
  };

  const { appointmentDate, customerDetails, location, services, serviceAddOns } = bookingSummaryData;

  const appointmentPayload = {
    locationId: location?.id,
    appointmentDate: getDateISO(appointmentDate),
    customer: {
      firstname: customerDetails.firstName,
      lastname: customerDetails.lastName,
      email: customerDetails.email,
      phone: customerDetails.phone,
      customerId: customerDetails.clientId || 0,
      isGuest: !Boolean(customerDetails.clientId),
      createdBy: createdBy,
      serviceDetails: services?.length
        ? services.map((service) => {
            const serviceId = service.isPackage ? service.eventTypeId : service.serviceId;
            const addOns = serviceAddOns?.length && serviceAddOns.filter((e) => e.serviceId === serviceId);
            return {
              servicePackageId: service.isPackage ? service.packageId : 0,
              id: serviceId,
              name: service.serviceName,
              rate: service.basePrice,
              addons: addOns?.length
                ? addOns.map((item) => {
                    return {
                      id: item.id,
                      name: item.name,
                      rate: item.rate
                    };
                  })
                : [],
              practitioner: {
                id: service.selectedPractitioner?.id,
                name: service.selectedPractitioner?.name,
                trainerPref: service.trainerPref,
                timeSlots: [
                  {
                    start: service.timeSlots?.start,
                    end: service.timeSlots?.end,
                    isRecurring: service.timeSlots?.isRecurring,
                    recurring: null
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
    notes: notes,
    createdBy: createdBy,
    modifiedBy: createdBy
  };
  const handleSubmit = () => {
    setIsLoading(true);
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
              <BookingSummaryLeftPanel bookingSummaryData={bookingSummaryData} />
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
                    />
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <PaymentDetails />
                  </Grid>
                  <Grid item lg={12} md={12}>
                    <Paper sx={AppointmentStyles().notesSummaryPaper}>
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

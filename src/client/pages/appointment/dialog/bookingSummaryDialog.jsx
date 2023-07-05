import { Box, Button, Dialog, DialogContent, Grid, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";

import AppointmentStyles from "../AppointmentStyleConstants";
import NotesIcon from "@assets/images/svg/notesIcon.svg";
import React, { useEffect, useState } from "react";
import VisaIcon from "@assets/images/svg/visa.svg";
import { locales } from "@translations";
import { useSelector, useDispatch } from "react-redux";
import { getServicesTotalAmount } from "@utils/appointment";
import { GRATUITY } from "@config/app-config";
import BookingSummaryLeftPanel from "./bookingSummaryLeftPanel";
import { createAppointment } from "@redux/slices/appointmentSlice";
import SuccessPopUp from "./successPopup";
import BookingSummaryRightPanel from "./bookingSummaryRightPanel";

const BookingSummaryDialog = ({
  open,
  onClose,
  bookingSummaryData,
  handleServiceAddMore,
  handleRemoveService,
  serviceSelection
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [gratuity, setGratuity] = useState(0);
  const [isOpenGratuity, setIsOpenGratuity] = useState(false);
  const [tax, setTax] = useState(0);
  const [recurringCharges, setRecurringCharges] = useState(0);
  const [isShowRecurringCharges, setIsShowRecurringCharges] = useState(false);
  const [successData, setSuccessData] = useState({});
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [gratuityAmount, setGratuityAmount] = useState(0);
  const gratuityPercentages = [15, 18, 20];
  const servicesTotalAmount = getServicesTotalAmount(serviceSelection);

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

  const handleSubmit = () => {
    dispatch(createAppointment(reqParam))
      .unwrap()
      .then((resp) => {
        setSuccessData(resp);
        setIsOpenSuccessPopup(true);
      });
  };

  const { appointmentDate, customerDetails, location, services } = bookingSummaryData;

  const reqParam = {
    locationId: location.id,
    appointmentDate,
    customer: {
      firstname: customerDetails.firstName,
      lastname: customerDetails.lastName,
      email: customerDetails.email,
      phone: customerDetails.phone,
      customerId: customerDetails.clientId ? customerDetails.clientId : 0,
      createdBy: customerDetails.createdBy ? customerDetails.createdBy : "",
      servicePackage: customerDetails.clientId
        ? services &&
          services?.map((item) => {
            return {
              id: item.eventGroupId,
              services: [
                {
                  id: item?.serviceId,
                  name: item?.serviceName,
                  rate: item?.basePrice,
                  serviceType: item?.eventServiceType,
                  addOn: [
                    {
                      id: 0,
                      name: "string",
                      rate: 0
                    }
                  ],
                  practitioner: {
                    id: item?.practitioner?.id,
                    name: item?.practitioner?.name,
                    timeSlots: [
                      {
                        start: item?.timeSlots?.start,
                        end: item?.timeSlots?.end,
                        isRecurring: item?.timeSlots?.isRecurring,
                        recurring: {}
                      }
                    ]
                  }
                }
              ]
            };
          })
        : [],
      serviceDetails:
        services &&
        services?.map((item) => {
          return {
            serviceGroupId: [{}],
            serviceGroupName: item?.serviceGroupName,
            subSerivceGroup: [
              {
                id: 0,
                name: "string",
                services: [
                  {
                    id: 214,
                    name: "string",
                    rate: 0,
                    addOn: [
                      {
                        id: 0,
                        name: "string",
                        rate: 0
                      }
                    ],

                    practitioner: {
                      id: item?.practitioner?.id,
                      name: item?.practitioner?.name,
                      timeSlots: [
                        {
                          start: item?.timeSlots?.start,
                          end: item?.timeSlots?.end,
                          isRecurring: item?.timeSlots?.isRecurring,
                          recurring: {}
                        }
                      ]
                    }
                  }
                ]
              }
            ]
          };
        }),
      paymentDetails: {
        gratuity: {
          paymentType: "string",
          isInCash: true,
          percentage: gratuityAmount
        },
        recurringCharges: 0,
        grandTotal: servicesTotalAmount + gratuityAmount
      }
    },
    notes: "string",
    validationOnly: true,
    createdOn: new Date().toJSON(),
    modifiedOn: new Date().toJSON().slice(0, 10),
    createdBy: "",
    modifiedBy: "",
    createdByRole: 0,
    eventSeriesId: 0
  };
  return (
    <>
      <SuccessPopUp open={isOpenSuccessPopup} onClose={() => setIsOpenSuccessPopup(false)} data={successData} />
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
                    <Paper sx={AppointmentStyles().paymentCardPaper}>
                      <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
                        <Typography sx={AppointmentStyles().paymentCardDescription}>
                          {" "}
                          {locales[language].PLEASE_SELECT_CARD} $545
                        </Typography>
                        <Box sx={{ marginBottom: "24px", marginTop: "24px" }}>
                          <TextField
                            size="small"
                            fullWidth
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <img src={VisaIcon} />
                                </InputAdornment>
                              )
                            }}
                          />
                        </Box>

                        <Box sx={{ marginBottom: "24px" }}>
                          <TextField
                            size="small"
                            fullWidth
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <img src={VisaIcon} />
                                </InputAdornment>
                              )
                            }}
                          />
                        </Box>
                        <Box sx={{ marginBottom: "24px" }}>
                          <TextField
                            size="small"
                            fullWidth
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <img src={VisaIcon} />
                                </InputAdornment>
                              )
                            }}
                          />
                        </Box>

                        <Box sx={AppointmentStyles().addNewGiftCard}>{locales[language].ADD_NEW_CARD} </Box>
                        <Box sx={AppointmentStyles().addNewGiftCard}>{locales[language].ADD_GIFT_CARD}</Box>
                      </Box>
                    </Paper>
                  </Grid>
                  <Grid item lg={12} md={12}>
                    <Paper sx={AppointmentStyles().notesSummaryPaper}>
                      <Box sx={{ margin: "24px" }}>
                        <Box sx={{ display: "flex", marginBottom: "24px", gap: 1 }}>
                          <img src={NotesIcon} />
                          <Typography sx={AppointmentStyles().notesTitle}>{locales[language].NOTES}</Typography>
                        </Box>
                        <Typography sx={AppointmentStyles().notesDescription}>
                          Customer has a sensitive skin.
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
                <Box sx={{ textAlign: "end", marginTop: "12px" }}>
                  <Button sx={AppointmentStyles().summaryBackButton}> {locales[language].BACK}</Button>
                  <Button sx={AppointmentStyles().summarySelectButton} onClick={handleSubmit}>
                    {" "}
                    {locales[language].SELECT}
                  </Button>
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

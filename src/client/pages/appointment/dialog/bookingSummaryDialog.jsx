import {
  Box,
  Button,
  Collapse,
  Dialog,
  DialogContent,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

import AppointmentStyles from "../AppointmentStyleConstants";
import { Link } from "react-router-dom";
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
  const [tax, setTax] = useState(20);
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

  const calculategrandTotal = () => {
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
                  id: item.serviceId,
                  name: item.serviceName,
                  rate: item.basePrice,
                  serviceType: item.eventServiceType,
                  addOn: [
                    {
                      id: 0,
                      name: "string",
                      rate: 0
                    }
                  ],
                  practitioner: {
                    id: item.practitioner.id,
                    name: item.practitioner.name,
                    timeSlots: [
                      {
                        start: item.timeSlots?.start,
                        end: item.timeSlots?.end,
                        isRecurring: item.timeSlots?.isRecurring,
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
            serviceGroupName: item.serviceGroupName,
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
    createdOn: "2023-06-28T06:12:35.547Z",
    modifiedOn: "2023-06-28T06:12:35.547Z",
    createdBy: "string",
    modifiedBy: "string",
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
                    <Paper sx={AppointmentStyles().descriptionPaper}>
                      <Box sx={{ margin: "24px" }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            paddingBottom: 1
                          }}
                        >
                          <Typography sx={AppointmentStyles().summarySubTitle}>
                            {locales[language].DESCRIPTION}
                          </Typography>
                          <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RATE}</Typography>
                        </Box>
                        <Box
                          sx={{
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            paddingTop: "12px"
                          }}
                        >
                          <Box sx={AppointmentStyles().microdermabrasionBox}>
                            {serviceSelection?.length
                              ? serviceSelection.map((item, index) => {
                                  if (index < 3) {
                                    return (
                                      <Box
                                        sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}
                                        key={item.serviceId}
                                      >
                                        <Typography sx={AppointmentStyles().descriptionTitle}>
                                          {item.serviceName}
                                        </Typography>
                                        <Box sx={{ display: "flex", gap: 1 }}>
                                          <Typography sx={AppointmentStyles().microdermabrasionRate}>
                                            ${item.basePrice}
                                          </Typography>
                                          <Close
                                            sx={AppointmentStyles().rateCloseButton}
                                            onClick={() => handleRemoveService(item)}
                                          />
                                        </Box>
                                      </Box>
                                    );
                                  }
                                })
                              : ""}
                          </Box>
                          <Box sx={AppointmentStyles().addMoreLink} onClick={() => handleServiceAddMore()}>
                            <Link>{locales[language].ADD_MORE}</Link>
                          </Box>
                        </Box>
                        <Box sx={{ borderBottom: "1px solid rgba(0, 0, 0, 0.12)", padding: 2 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between"
                            }}
                          >
                            <Typography sx={AppointmentStyles().descriptionLabel}>
                              {locales[language].GRATUITY}
                            </Typography>
                            <Box sx={{ display: "flex", gap: "12px" }}>
                              {gratuity && (
                                <Typography>
                                  {`(${gratuity}%)`} ${gratuityAmount}
                                </Typography>
                              )}

                              <IconButton
                                aria-label="expand row"
                                size="small"
                                onClick={() => setIsOpenGratuity(!gratuity)}
                              >
                                {isOpenGratuity ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                              </IconButton>
                            </Box>
                          </Box>
                          <Collapse in={isOpenGratuity} timeout="auto" unmountOnExit>
                            <Box sx={{ display: "flex", gap: "12px" }}>
                              {gratuityPercentages.map((item) => {
                                return (
                                  <Box
                                    sx={
                                      gratuity === item
                                        ? AppointmentStyles().gratuitySelected
                                        : AppointmentStyles().gratuityCollapseBox
                                    }
                                    key={item}
                                    onClick={() => setGratuity(item)}
                                  >
                                    <Typography>{item}%</Typography>
                                  </Box>
                                );
                              })}

                              <Box sx={AppointmentStyles().gratuityCustomBox}>
                                <Typography>{locales[language].CUSTOM}</Typography>
                              </Box>
                              <Box
                                sx={
                                  gratuity === GRATUITY.CASH
                                    ? AppointmentStyles().gratuitySelected
                                    : AppointmentStyles().gratuityCollapseBox
                                }
                                onClick={() => {
                                  setGratuity(GRATUITY.CASH);
                                }}
                              >
                                <Typography> {locales[language].CASH}</Typography>
                              </Box>
                            </Box>
                          </Collapse>
                        </Box>
                        <Box
                          sx={{
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            padding: 2
                          }}
                        >
                          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography sx={AppointmentStyles().descriptionLabel}>Recurring Charges</Typography>
                            <Box sx={{ display: "flex", gap: "12px" }}>
                              <Typography>${recurringCharges}</Typography>
                              <IconButton
                                aria-label="expand row"
                                size="small"
                                onClick={() => setIsShowRecurringCharges(!isShowRecurringCharges)}
                              >
                                {isShowRecurringCharges ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                              </IconButton>
                            </Box>
                          </Box>
                          <Collapse in={recurringCharges} timeout="auto" unmountOnExit>
                            <Box sx={AppointmentStyles().recurringCollapseBox}>
                              <Typography sx={AppointmentStyles().recurringEventDetails}>
                                Recurring Event details
                              </Typography>
                              <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                                <Typography sx={AppointmentStyles().recurringCollapseText}>Duration</Typography>
                                <Typography sx={AppointmentStyles().recurringCollapseText}>
                                  04/18/2023 to 09/18/2023
                                </Typography>
                              </Box>
                              <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                                <Typography sx={AppointmentStyles().recurringCollapseText}>Occurs every</Typography>
                                <Typography sx={AppointmentStyles().recurringCollapseText}>Monday & Friday</Typography>
                              </Box>
                            </Box>
                          </Collapse>
                        </Box>
                        <Box
                          sx={{
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            padding: 1.5
                          }}
                        >
                          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                            <Typography>{locales[language].SUB_TOTAL}</Typography>

                            <Typography>${servicesTotalAmount + gratuityAmount || 0}</Typography>
                          </Box>
                          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography> {locales[language].TAX}</Typography>
                            <Typography>${tax}</Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginTop: "60px"
                          }}
                        >
                          <Typography sx={AppointmentStyles().summaryTotal}>
                            {" "}
                            {locales[language].GRAND_TOTAL}
                          </Typography>
                          <Typography sx={AppointmentStyles().summaryTotal}>${calculategrandTotal()}</Typography>
                        </Box>
                      </Box>
                    </Paper>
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

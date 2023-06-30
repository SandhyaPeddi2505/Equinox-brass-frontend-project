import {
  Avatar,
  Box,
  Button,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

import AppointmentStyles from "../AppointmentStyleConstants";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { Link } from "react-router-dom";
import NotesIcon from "@assets/images/svg/notesIcon.svg";
import React, { useState, useEffect } from "react";
import VisaIcon from "@assets/images/svg/visa.svg";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { getServicesTotalAmount } from "@utils/appointment";
import { GRATUITY } from "../../../../../config/app-config";

const BookingSummaryDialog = ({
  open,
  onClose,
  customerId,
  bookingSummaryData,
  handleServiceAddMore,
  handleRemoveService,
  serviceSelection
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [gratuity, setGratuity] = useState(0);
  const [isOpenGratuity, setIsOpenGratuity] = useState(false);
  const [tax, setTax] = useState(20);
  const [recurringCharges, setRecurringCharges] = useState(0);
  const [isShowRecurringCharges, setIsShowRecurringCharges] = useState(false);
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
              <Grid item lg={3} md={3} spacing={4}>
                <Box sx={AppointmentStyles().profileSummaryBox}>
                  <Box sx={{ display: "flex", marginBottom: "24px" }}>
                    <Avatar />
                    <Box sx={{ marginLeft: "12px" }}>
                      <Typography sx={AppointmentStyles().profileName}>
                        {bookingSummaryData?.customerDetails?.firstName}
                      </Typography>
                      <Typography sx={AppointmentStyles().summarySubTitle}> Member ID -{customerId || ""}</Typography>
                    </Box>
                  </Box>
                  <Divider sx={{ marginBottom: "28px" }} />
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography sx={AppointmentStyles().summarySubTitle}>Date</Typography>
                    <Typography sx={AppointmentStyles().summaryDataLabel}>03/18/2023</Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography sx={AppointmentStyles().summarySubTitle}>Recurring event</Typography>
                    <Typography sx={AppointmentStyles().summaryDataLabel}>03/18/2023</Typography>
                    <Typography sx={AppointmentStyles().summarySubTitle}>Every Monday & Friday</Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography sx={AppointmentStyles().summarySubTitle}>Time</Typography>
                    {bookingSummaryData &&
                      bookingSummaryData.services?.map((group) => {
                        if (group.services) {
                          group.services.map((item, key) => {
                            console.log(item, "Time");
                            return (
                              <Typography key={key} sx={AppointmentStyles().summaryDataLabel}>
                                {item?.timeSlots?.start} - {item?.timeSlots?.end}
                              </Typography>
                            );
                          });
                        }
                      })}
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography sx={AppointmentStyles().summarySubTitle}>Location</Typography>
                    <Typography sx={AppointmentStyles().summaryDataLabel}>
                      {bookingSummaryData.location?.name
                        ? bookingSummaryData?.location.name
                        : bookingSummaryData?.location?.locationName}
                    </Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography sx={AppointmentStyles().summarySubTitle}>Practitioner</Typography>
                    {bookingSummaryData &&
                      bookingSummaryData.services?.map((group) => {
                        if (group.services) {
                          group.services.map((item) => {
                            <Typography sx={AppointmentStyles().summaryDataLabel} key={item.id}>
                              {group?.practitioner?.name}
                            </Typography>;
                          });
                        }
                      })}
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography sx={AppointmentStyles().summarySubTitle}>Services</Typography>
                    {/* {bookingSummaryData &&
                      bookingSummaryData.services?.map((group) => {
                        if (group.services) {
                          group.services.map((item, key) => {

                            <>
                             <Typography sx={AppointmentStyles().summarySubTitle}>Alley</Typography>
                              <Typography sx={AppointmentStyles().summaryDataLabel}>The ultimate</Typography>
                            </>

                          });
                        }
                      })} */}
                    <Box sx={{ display: "flex", gap: "6px" }}>
                      <Typography sx={AppointmentStyles().summarySubTitle}>Alley</Typography>
                      <Typography sx={AppointmentStyles().summaryDataLabel}>The ultimate</Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: "6px" }}>
                      <Typography sx={AppointmentStyles().summarySubTitle}>Kristen</Typography>
                      <Typography sx={AppointmentStyles().summaryDataLabel}>Body Scrub</Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>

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

                            {/* <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                              <Typography sx={AppointmentStyles().addOnOxygen}>ADD ON Oxygen Therapy</Typography>
                              <Box sx={{ display: "flex", gap: 1 }}>
                                <Typography sx={AppointmentStyles().microdermabrasionRate}>$100.00</Typography>
                                <Close sx={AppointmentStyles().rateCloseButton} />
                              </Box>
                            </Box> */}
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
                            <Typography> {locales[language].SUB_TOTAL}</Typography>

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
                  <Button sx={AppointmentStyles().summarySelectButton}> {locales[language].SELECT}</Button>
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

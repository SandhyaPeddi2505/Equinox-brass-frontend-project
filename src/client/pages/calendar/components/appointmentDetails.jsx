import { Box, Button, Grid, Menu, MenuItem, Paper, Tab, Tabs, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { first as _first, isEmpty } from "lodash";
import {
  decryptBase64ToJSONArray,
  getCurrencyByLocationId,
  getCountryCodeByLocationId,
  getSelectedCountryCode
} from "@utils/common";
import { getCancelReasons, getEventDetails, updateCheckIn } from "@redux/slices/universalCalendar.slice";
import { getCapitalizedText, getFullServiceName, isLessThanMinutes, isPastDate } from "@utils/appointment";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import { appointment as APPOINTMENT_PATH } from "@routes/routePaths";
import AppointmentCancelDialog from "@pages/calendar/components/dialog/appointmentCancelDialog.jsx";
import AppointmentSuccessDialog from "@pages/calendar/components/dialog/appointmentSuccessDialog.jsx";
import Backdrop from "@components/loader";
import CalendarStyles from "../calendarStyleConstants";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";
import CheckedInIcon from "@assets/images/svg/checked-in-icon.svg";
import CloseIcon from "@mui/icons-material/Close";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import Notes from "./tabs/notes";
import { PERMISSIONS, TIME_FORMAT, GRATUITY } from "@config/app-config";
import PaymentDetails from "./paymentDetails";
import ProfileDetails from "./tabs/profileDetails";
import RescheduleAppointment from "@pages/appointment/dialog/rescheduleAppointment";
import RebookAppointmentDialog from "@pages/appointment/dialog/rebookAppointmentDialog";
import ServiceDetails from "../components/tabs/serviceDetails";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import dialogUserImg from "@assets/images/user-img.png";
import { emitter } from "@utils/emitter";
import { getCachedUser } from "@config/msal-auth";
import { hasAccess } from "@utils/client";
import leftBackArrow from "@assets/images/svg/left-back-arrow.svg";
import { locales } from "@translations";
import { renderMemberStatus } from "@utils/calender";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "@pages/practitioner/practitionerStyles";
import moment from "moment";
import SpaWaiverForm from "./spaWaiverForm";
import EditExistingServices from "./editAppointment";
import { getServicePackagesByLocationAndClientIds } from "@redux/slices/servicePackage.slice";
import { getServiceDiscounts, reBookValidation } from "@redux/slices/appointmentSlice";
import { getDateFormatByCountry } from "@utils/date";
const AppointmentDetails = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const dispatch = useDispatch();
  const [customerData, setCustomerData] = useState({});
  const location = useLocation();
  const selectedEvent = location?.state?.selectedEvent;
  const showMyCalendar = location?.state?.showMyCalendar;
  const calendarView = location?.state?.calendarView;
  const selectedFilter = location?.state?.selectedFilter;
  const filters = location?.state?.filters;
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckIn, setIsCheckIn] = useState(false);
  const [isGratuityUpdated, setIsGratuityUpdated] = useState(false);
  const [appointmentCancel, setAppointmentCancel] = useState(false);
  const [appointmentSuccess, setAppointmentSuccess] = useState(false);
  const [isOpenAppointmentDialog, setIsOpenAppointmentDialog] = useState(false);
  const [isOpenRebookDialog, setIsOpenRebookDialog] = useState(false);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [appointmentDetails, setAppointmentDetails] = useState(null);
  const [isPaid, setIsPaid] = useState(false);
  const [isPauseAutoJob, setIsPauseAutoJob] = useState(false);
  const [cancellationReasons, setCancellationReasons] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [isRecurringReschedule, setIsRecurringReschedule] = useState(false);
  const [isLessThan24, setIsLessThan24] = useState(false);
  const [isPastAppointment, setIsPastAppointment] = useState(false);
  const [cardSelectionUpdated, setCardSelectionUpdated] = useState(null);
  const [isEditServices, setIsEditServices] = useState(false);
  const [currentStepInParent, setCurrentStepInParent] = useState(0);
  const [discountDetails, setDiscountDetails] = useState([]);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [selectedDiscount, setSelectedDiscount] = useState(null);
  const [discountAmountDetail, setDiscountAmountDetail] = useState(0);
  const [selectedDiscountDetails, setSelectedDiscountDetails] = useState(null);
  const [servicePackageData, setServicePackageData] = useState(null);
  const [taxWithDiscount, setTaxWithDiscount] = useState(null);
  const [taxWithDiscountDetails, setTaxWithDiscountDetails] = useState(null);
  const [gratuityPercent, setGratuityPercent] = useState(0);
  const [bookedBy, setBookedBy] = useState(null);
  const [waiverDetails,setWaiverDetails]=useState(null);
  const navigate = useNavigate();
  const open = Boolean(anchorEl);
  const currencyCode = getCurrencyByLocationId(selectedEvent?.locationId, true);
  const countryCode = getCountryCodeByLocationId(selectedEvent?.locationId);
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const isPaidAppointment = Boolean(appointmentDetails?.invoiceId) || customerData?.isPaid;

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  let userLocations = [];

  if (!isEmpty(localStorage.getItem("userLocationRoles"))) {
    userLocations = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles")) || [];
  }
  // Get Discounts
  useEffect(() => {
    if(!isLoading){
      setIsLoading(true);
    }
    dispatch(getServiceDiscounts())
      .unwrap()
      .then((resp) => {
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
      dispatch(getCancelReasons())
      .unwrap()
      .then((res) => {
        setCancellationReasons(res?.data);
      })
      .catch(() => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  }, []);
  const fetchEventDetails = async (appointmentId) => {
    setIsLoading(true);
    setIsGratuityUpdated(false);
    const params = {
      appointmentId: appointmentId || selectedEvent?.eventInstanceId,
      clientId: selectedEvent?.clientId
    };
    if (appointmentId) {
      navigate("/appointment-details", {
        state: { selectedEvent: { ...selectedEvent, eventInstanceId: appointmentId } }
      });
    }

    await dispatch(getEventDetails(params))
      .unwrap()
      .then(async (resp) => {
        if (resp) {
          setCustomerData(resp?.customer);
          setWaiverDetails(resp?.spaWaiverDetails);
          setBookedBy(resp?.bookedBy);
          await getServicePackageDetails(resp?.locationId, resp?.customer?.externalId);
          setAppointmentDetails(resp);
          setIsCheckIn(resp.customer?.isCheckedIn);
          setIsPaid(resp.customer?.isPaid);
          setIsPauseAutoJob(resp?.isPaused);
          setIsLessThan24(isLessThanMinutes(_first(resp?.customer?.serviceDetail?.practitioner?.timeSlots)?.start));
          setIsPastAppointment(isPastDate(_first(resp?.customer?.serviceDetail?.practitioner?.timeSlots)?.start));
          setDiscountAmount(resp?.customer?.servicePaymentDetails?.discounts?.discountAmount);
          setDiscountAmountDetail(resp?.customer?.servicePaymentDetails?.discounts?.discountAmount);
          setSelectedDiscount(resp?.customer?.servicePaymentDetails?.discounts);
          setSelectedDiscountDetails(resp?.customer?.servicePaymentDetails?.discounts);
          const gratuityData = resp?.customer?.servicePaymentDetails?.gratuity;
          setGratuityPercent(gratuityData?.paymentType?.toLowerCase() === GRATUITY.PERCENT ? gratuityData?.percentage : 0);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  useEffect(() => {
    let subTotal = 0;
    let totalTax = 0;
    const servicesTax = Number(customerData?.serviceDetail?.taxPercentage);
    if (servicesTax && discountAmount) {
      subTotal +=
        Number(customerData?.serviceDetail?.rate) - (Number(customerData?.serviceDetail?.rate) * discountAmount) / 100;
      totalTax = (subTotal * servicesTax) / 100;
    }
    if (customerData.serviceDetail?.addons?.length) {
      customerData.serviceDetail?.addons?.map((item) => {
        let addonsSubTotal = 0;
        if (item.taxPercentage && discountAmount) {
          addonsSubTotal += Number(item?.rate) - (Number(item?.rate) * discountAmount) / 100;
          totalTax += (addonsSubTotal * Number(item?.taxPercentage)) / 100;
        }
      });
    }
    setTaxWithDiscount(Number(totalTax).toFixed(2));
  }, [discountAmount, customerData]);

  useEffect(() => {
    let subTotal = 0;
    let totalTax = 0;
    const servicesTax = Number(customerData?.serviceDetail?.taxPercentage);
    if (servicesTax && discountAmount) {
      subTotal +=
        Number(customerData?.serviceDetail?.rate) - (Number(customerData?.serviceDetail?.rate) * discountAmount) / 100;
      totalTax = (subTotal * servicesTax) / 100;
    }
    if (customerData.serviceDetail?.addons?.length) {
      customerData.serviceDetail?.addons?.map((item) => {
        let addonsSubTotal = 0;
        if (item.taxPercentage && discountAmount) {
          addonsSubTotal += Number(item?.rate) - (Number(item?.rate) * discountAmount) / 100;
          totalTax += (addonsSubTotal * Number(item?.taxPercentage)) / 100;
        }
      });
    }
    setTaxWithDiscountDetails(Number(totalTax).toFixed(2));
  }, [customerData]);

  const getServicePackageDetails = async (locationId, clientId) => {
    if (locationId && clientId) {
      await dispatch(getServicePackagesByLocationAndClientIds({ clientId, locationId }))
        .unwrap()
        .then((res) => {
          if (res?.data?.length > 0) {
            setServicePackageData(res?.data);
          }
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
        });
    }
  };

  useEffect(() => {
    if (isCheckIn || isPaid || isGratuityUpdated || ( isPauseAutoJob || !isPauseAutoJob ) || !isEditServices) {
      fetchEventDetails();
    } else if (!appointmentDetails || cardSelectionUpdated) {
      fetchEventDetails();
      setCardSelectionUpdated(null);
    }
  }, [isCheckIn, isPaid, isGratuityUpdated, isPauseAutoJob, cardSelectionUpdated, isEditServices]);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleCheckIn = () => {
    const body = {
      params: {
        isCheckIn: !isCheckIn,
        clientId: selectedEvent?.clientId,
        appointmentId: selectedEvent?.eventInstanceId,
        updatedBy: getCachedUser().username?.toLowerCase()
      },
      body: {}
    };
    dispatch(updateCheckIn(body))
      .unwrap()
      .then((resp) => {
        if (resp) {
          setIsCheckIn(!isCheckIn);
        }
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setIsOpenAppointmentDialog(false);
  };
  const handleBackButton = () => {
    const selectedDate = selectedEvent?.start;
    navigate(APPOINTMENT_PATH, { state: { selectedDate, showMyCalendar, calendarView, filters, selectedFilter } });
  };

  // RESETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({});
  }, []);

  const handleRescheduling = (value) => {
    setIsOpenAppointmentDialog(true);
    setIsRecurringReschedule(value);
  };

  const handleRebook = () => {
    const serviceData = customerData?.serviceDetail;
    if (!serviceData?.id) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].SERVICE_DATA_NOT_AVAILABLE || "Service data not available",
          type: "error"
        })
      );
      return;
    }

    const rebookValidationPayload = {
      locationId: selectedEvent?.locationId,
      eventTypeId: serviceData?.id,
      addons: serviceData?.addons?.length ? serviceData.addons.map((item) => item.id) : [],
      employees: [Number(serviceData?.practitioner?.id)]
    };

    setIsLoading(true);
    dispatch(reBookValidation(rebookValidationPayload))
      .unwrap()
      .then((resp) => {
        if (resp) {
          setIsOpenRebookDialog(true);
        }
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message || locales[language].DEFAULT_ERROR_MESSAGE || "An unexpected error occurred",
            type: "error"
          })
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleRebookSuccess = () => {
    setIsOpenSuccessPopup(true);
    setIsOpenRebookDialog(false);
  };

  const navigateToClient = (clientId) => {
    navigate(`/client/details/${clientId}`);
  };
  const handleEditAppointment = (isAddon) => {
    setIsEditServices(true);
    if (isAddon) {
      setCurrentStepInParent(1);
    } else {
      setCurrentStepInParent(0);
    }
  };
  return !isLoading ? (
    <>
      {isOpenSuccessPopup && (
        <SuccessPopUp
          open={isOpenSuccessPopup}
          onClose={() => setIsOpenSuccessPopup(false)}
          successData={successData}
          isRescheduling={true}
          showMyCalendar={showMyCalendar}
          calendarView={calendarView}
        />
      )}
      {isEditServices && (
        <EditExistingServices
          fetchEventDetails={fetchEventDetails}
          appointmentDetails={appointmentDetails}
          handleClose={() => setIsEditServices(false)}
          currentStepInParent={currentStepInParent}
          servicePackageData={servicePackageData}
          currencyCode={currencyCode}
          gratuityData={appointmentDetails?.customer?.servicePaymentDetails?.gratuity}
          setDiscountDetails={setDiscountDetails}
          discountDetails={discountDetails}
          discountAmount={discountAmount}
          setDiscountAmount={setDiscountAmount}
          selectedDiscount={selectedDiscount}
          setSelectedDiscount={setSelectedDiscount}
          taxWithDiscount={taxWithDiscount}
        />
      )}

      {isOpenAppointmentDialog && (
        <RescheduleAppointment
          appointmentDetails={appointmentDetails}
          isOpen={isOpenAppointmentDialog}
          onClose={() => setIsOpenAppointmentDialog(false)}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={(data) => setSuccessData(data)}
          isRecurringReschedule={isRecurringReschedule}
        />
      )}
      {isOpenRebookDialog && (
        <RebookAppointmentDialog
          appointmentDetails={appointmentDetails}
          isOpen={isOpenRebookDialog}
          onClose={() => setIsOpenRebookDialog(false)}
          handleAppointmentSuccess={handleRebookSuccess}
          setSuccessData={(data) => setSuccessData(data)}
        />
      )}
      <Box sx={CalendarStyles().backButtonContainer}>
        <Button onClick={handleBackButton} disableRipple sx={styleData.backButton}>
          <img src={leftBackArrow} style={{ marginRight: "8px" }} />
          {locales[language].BACK}
        </Button>
      </Box>
      <br />
      <br />
      {appointmentCancel && (
        <AppointmentCancelDialog
          open={appointmentCancel}
          onClose={() => setAppointmentCancel(false)}
          setAppointmentSuccess={setAppointmentSuccess}
          appointmentDetails={appointmentDetails}
          cancellationReasons={cancellationReasons}
        />
      )}
      <AppointmentSuccessDialog
        open={appointmentSuccess}
        appointmentDate={selectedEvent?.start}
        onClose={() => setAppointmentSuccess(false)}
        showMyCalendar={showMyCalendar}
        calendarView={calendarView}
      />
      <Grid container spacing={4}>
        <Grid item lg={7} md={12}>
          <Paper variant="outlined" sx={CalendarStyles().clientPaper}>
            <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={CalendarStyles().userHeaderBoxContent}>
                  <img src={dialogUserImg} alt="logo-icon" style={CalendarStyles().profileImageStyle} />
                  <Typography
                    sx={{ ...CalendarStyles().profileTypography, cursor: "pointer" }}
                    onClick={() => navigateToClient(customerData?.externalId)}
                  >
                    {`${getCapitalizedText(customerData?.firstname)}
                      ${getCapitalizedText(customerData?.lastname)}`}
                    <br />
                    <Box sx={CalendarStyles().customerIdContainer}>
                      <Typography sx={CalendarStyles().userHeaderContent}>
                        {locales[language].CLIENT_ID}
                        <span style={CalendarStyles().customerIdText}> - {customerData?.externalId}</span>
                      </Typography>

                      <Typography sx={CalendarStyles().userHeaderContent}>
                        {!isEmpty(customerData) && renderMemberStatus(customerData?.clientType)}
                      </Typography>
                    </Box>
                  </Typography>
                </Box>
                {!selectedEvent?.cancelled ? (
                  <>
                    {!isCheckIn ? (
                      <Typography sx={CalendarStyles().checkInText} onClick={handleCheckIn}>
                        <img height={16} src={CheckInIcon} style={CalendarStyles().checkInIcon} />
                        {locales[language].CHECK_IN}
                      </Typography>
                    ) : (
                      <Typography sx={CalendarStyles().checkedInText} onClick={handleCheckIn}>
                        <img height={16} src={CheckedInIcon} />
                        {locales[language].CHECKED_IN}
                      </Typography>
                    )}
                  </>
                ) : (
                  <Box sx={CalendarStyles().appointmentCancelledBox}>
                    <Typography sx={CalendarStyles().cancelledApptText}>
                      <CloseIcon />
                      {locales[language].APPOINTMENT_CANCELLED}
                    </Typography>
                    {appointmentDetails?.cancelledOn ? (
                      <Typography sx={CalendarStyles().appointmentCancelledText}>
                        <span style={CalendarStyles().appointmentCancelledSpan}>{locales[language].ON} - </span>
                        {moment(appointmentDetails?.cancelledOn).format(`${dateFormat}`)} |
                        {moment(appointmentDetails?.cancelledOn).format(`${TIME_FORMAT.TIME}`)}
                      </Typography>
                    ) : (
                      ""
                    )}
                    {appointmentDetails?.appointmentCancelledBy ? (
                      <Typography sx={CalendarStyles().appointmentCancelledText}>
                        <span style={CalendarStyles().appointmentCancelledSpan}>{locales[language].BY} - </span>
                        {appointmentDetails?.appointmentCancelledBy}
                      </Typography>
                    ) : (
                      ""
                    )}
                  </Box>
                )}
              </Box>
              {appointmentDetails?.cancelledReason ? (
                <Box sx={CalendarStyles().appointmentReasonBox}>
                  {appointmentDetails?.isPenaltyChecked && (
                    <Typography sx={CalendarStyles().penaltyChargesText}>
                      {locales[language].PENALTY_CHARGES_APPLIED}
                    </Typography>
                  )}
                  <Typography sx={CalendarStyles().appointmentReasonText}>
                    {locales[language].REASON_OF_CANCELATION}
                    <span style={CalendarStyles().appointmentReasonSpan}>{appointmentDetails?.cancelledReason}</span>
                  </Typography>
                  <Typography sx={CalendarStyles().appointmentReasonText}>
                    {appointmentDetails?.cancellationRemark ? (
                      <>
                        {locales[language].NOTES}
                        <span style={CalendarStyles().appointmentReasonSpan}>
                          {appointmentDetails?.cancellationRemark}{" "}
                        </span>
                      </>
                    ) : (
                      ""
                    )}
                  </Typography>
                </Box>
              ) : (
                ""
              )}
              <TabContext value={activeTab}>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs value={activeTab} onChange={handleChange}>
                    <Tab label={locales[language].SERVICE_DETAILS} value="1" />
                    <Tab label={locales[language].PROFILE_DETAILS} value="2" />
                    <Tab label={locales[language].NOTES} value="3" />
                    <Tab label={locales[language].SPA_WAIVER} value="4" />
                  </Tabs>
                </Box>
                <TabPanel value="1">
                  <Typography sx={CalendarStyles().notesListTitle}>
                    {getFullServiceName({
                      parentServiceName: appointmentDetails?.parentServiceName,
                      name: customerData?.serviceDetail?.name
                    })}
                  </Typography>
                  <ServiceDetails
                    service={customerData?.serviceDetail}
                    locationId={appointmentDetails?.locationId}
                    clientId={customerData?.externalId}
                    cancelledReason={appointmentDetails?.cancelledReason}
                    cancellationRemark={appointmentDetails?.cancellationRemark}
                    timeZone={selectedEvent?.timezone}
                    servicePackageData={servicePackageData}
                    countryCode={countryCode}
                    bookedBy={bookedBy}
                  />
                </TabPanel>
                <TabPanel value="2">
                  <Typography sx={CalendarStyles().notesListTitle}>{locales[language].PERSONAL_DETAILS}</Typography>
                  <ProfileDetails profileDetails={customerData?.profileDetails} />
                </TabPanel>
                <TabPanel value="3">
                  <Notes
                    notes={customerData?.appointmentNotes}
                    clientNotes={customerData?.clientNotes}
                    fetchEventDetails={fetchEventDetails}
                    appointmentId={appointmentDetails?.appointmentId}
                  />
                </TabPanel>
                <TabPanel value="4">
                  <div>
                    <SpaWaiverForm waiverMetaData={waiverDetails} eventInstanceId={appointmentDetails?.appointmentId} clientId={customerData?.customerId} onRefresh={() => fetchEventDetails(appointmentDetails?.appointmentId)} isClientDetailsPage={false}/>
                  </div>
                </TabPanel>
              </TabContext>
            </Box>
          </Paper>
        </Grid>
        <Grid item lg={5} md={12}>
          <PaymentDetails
            appointmentDetails={appointmentDetails}
            customerDetails={customerData}
            serviceDetails={customerData?.serviceDetail}
            servicePaymentDetails={customerData?.servicePaymentDetails}
            productPaymentDetails={customerData?.productPaymentDetails}
            selectedEvent={selectedEvent}
            setIsPaid={setIsPaid}
            setIsPauseAutoJob={setIsPauseAutoJob}
            serviceName={getFullServiceName({
              parentServiceName: appointmentDetails?.parentServiceName,
              name: customerData?.serviceDetail?.name
            })}
            currencyCode={currencyCode}
            setCardSelectionUpdated={setCardSelectionUpdated}
            handleEditAppointment={handleEditAppointment}
            isPenaltyChecked={appointmentDetails?.isPenaltyChecked}
            servicePackageData={servicePackageData}
            setIsGratuityUpdated={setIsGratuityUpdated}
            countryCode={countryCode}
            // setDiscountDetails={setDiscountDetails} //Keeping this commented as required in upcomming feature
            discountDetails={discountDetails}
            // discountAmount={discountAmount} //Keeping this commented as required in upcomming feature
            discountAmount={discountAmountDetail}
            // setDiscountAmount={setDiscountAmount} //Keeping this commented as required in upcomming feature
            selectedDiscount={selectedDiscountDetails}
            // setSelectedDiscount={setSelectedDiscount} //Keeping this commented as required in upcomming feature
            // taxWithDiscount={taxWithDiscount} //Keeping this commented as required in upcomming feature
            taxWithDiscount={taxWithDiscountDetails}
            isCheckIn={isCheckIn}
            setGratuityPercent={setGratuityPercent}
            gratuityPercent={gratuityPercent}
          />
        </Grid>
      </Grid>
      <Box
        sx={{
          display: "flex",
          justifyContent: "end",
          paddingBottom: { md: "70px" },
          gap: 2
        }}
      >
        {/* Rebook button - always visible */}
        <Button
          onClick={handleRebook}
          sx={DialogStyles().proceedButtons}
        >
          {locales[language].REBOOK_BUTTON}
        </Button>

        {/* Cancel and Reschedule buttons - conditionally visible */}
        {!isEmpty(customerData) && !isPaidAppointment && !isPastAppointment && !isPauseAutoJob ? (
          !isCheckIn && (
          <>
            {" "}
            {!selectedEvent?.cancelled && (
              <>
                {isLessThan24 ? (
                  hasAccess(PERMISSIONS.ManageLateCancellation, userLocations, selectedEvent?.locationId) && (
                    <Button
                      type="submit"
                      onClick={() => setAppointmentCancel(true)}
                      sx={DialogStyles().appointmentCancelBtnBorder}
                    >
                      {locales[language].CANCEL_APPOINTMENT}
                    </Button>
                  )
                ) : (
                  <Button
                    type="submit"
                    onClick={() => setAppointmentCancel(true)}
                    sx={DialogStyles().appointmentCancelBtnBorder}
                  >
                    {locales[language].CANCEL_APPOINTMENT}
                  </Button>
                )}
              </>
            )}
              <>
                {!selectedEvent?.cancelled &&
                  hasAccess(PERMISSIONS.RescheduleBooking, userLocations, selectedEvent?.locationId) && !isPauseAutoJob && (
                    <>
                      {!appointmentDetails?.recurringType ? (
                        <Button
                          onClick={() => {
                            handleRescheduling(false);
                          }}
                          sx={DialogStyles().proceedButtons}
                        >
                          {locales[language].RESCHEDULE}
                        </Button>
                      ) : (
                        <>
                          <Button
                            id="basic-button"
                            aria-controls={open ? "basic-menu" : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? "true" : undefined}
                            sx={DialogStyles().proceedButtons}
                            onClick={handleClick}
                          >
                            {locales[language].RESCHEDULE}
                          </Button>
                          <Menu
                            id="basic-menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            MenuListProps={{
                              "aria-labelledby": "basic-button"
                            }}
                            anchorOrigin={{
                              vertical: "top",
                              horizontal: "center"
                            }}
                            transformOrigin={{
                              vertical: "bottom",
                              horizontal: "center"
                            }}
                          >
                            <MenuItem
                              onClick={() => {
                                handleRescheduling(false);

                                handleClose();
                              }}
                            >
                              {locales[language].THIS_SESSION}
                            </MenuItem>
                            <MenuItem
                              onClick={() => {
                                handleRescheduling(true);
                                handleClose();
                              }}
                            >
                              {locales[language].FUTURE_SESSION}
                            </MenuItem>
                          </Menu>
                        </>
                      )}
                    </>
                  )}
              </>
          </>)
        ) : (
          ""
        )}
      </Box>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};
export default AppointmentDetails;

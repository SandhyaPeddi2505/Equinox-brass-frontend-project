import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Button,
  Collapse,
  Dialog,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
  Menu,
  IconButton
} from "@mui/material";
import { GRATUITY, GRATUITY_PERCENTAGES, REGEX, successMessage, STATUS_CHECKS, PERMISSIONS } from "@config/app-config";
import { getPriceFormat, getGratuityType } from "@utils/appointment";
import { useDispatch, useSelector } from "react-redux";
import { Close, KeyboardArrowDown } from "@mui/icons-material";
import Backdrop from "@components/loader";
import CalendarStyles from "../calendarStyleConstants";
import CloseIcon from "@mui/icons-material/Close";
import EditIconBlue from "@assets/images/svg/edit-icon-blue.svg";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { decryptBase64ToJSONArray, getSelectedCountryCode } from "@utils/common";
import { getCachedUser } from "@config/msal-auth";
import { getDateFormatByCountry, getTime } from "@utils/date";
import { getFullName, getSelectedServicePackage, calculateDiscount } from "@utils/appointment.js";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { updateMarkAsPaid, updateGratuity } from "@redux/slices/universalCalendar.slice";
import { updateAutoPurhase, chargeCardNow } from "@redux/slices/autoPurchase.slice";
import userProfileImg from "@assets/images/svg/user-mini-profile-pic.svg";
import warningIcon from "@assets/images/svg/exclaimation-icon.svg";
import { first as _first, isEmpty } from "lodash";
import CommonStyleConstants from "@components/CommonStyleConstants";
import AppointmentCardOnFile from "../components/collapse/appointmentCardOnFile";
import { getClientDetails, getCardsDetails } from "@redux/slices/client/details.slice";
import { renderCardIcon, hasAccess, getLastFourDigits } from "@utils/client";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import MarkAsPaidDetails from "./markAsPaidDetails";
import AutoJobPauseDetails from "./autoJobPausedDetails";
import EditGratuity from "./editAppointment/editGratuity";
import PropTypes from "prop-types";
import { isDisableGratuitySave } from "@utils/appointmentTabs";
import { getAddOnsPackageData } from "../../../utils/appointment";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import moment from "moment";

function PaymentDetails({
  appointmentDetails,
  servicePaymentDetails,
  serviceDetails,
  customerDetails,
  selectedEvent,
  setIsPaid,
  setIsPauseAutoJob,
  serviceName,
  currencyCode,
  setCardSelectionUpdated,
  handleEditAppointment,
  isPenaltyChecked,
  servicePackageData,
  setIsGratuityUpdated,
  countryCode,
  discountDetails,
  discountAmount,
  setDiscountAmount,
  selectedDiscount,
  setSelectedDiscount,
  selectedServiceData,
  taxWithDiscount,
  isCheckIn,
  setGratuityPercent,
  gratuityPercent
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isMarkPopUpOpen, setIsMarkPopUpOpen] = useState(false);
  const [isPauseAutoJobPopUpOpen, setIsPauseAutoJobPopUpOpen] = useState(false);
  const [isUpdateForm, setIsUpdateForm] = useState(false);
  const [isServicePaymentExpanded, setIsServicePaymentExpanded] = useState(true);
  const [updatedBy, setUpdatedBy] = useState("");
  const [invoiceId, setInvoiceId] = useState("");
  const [gratuityAmount, setGratuityAmount] = useState(servicePaymentDetails?.gratuity?.gratuityAmount);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [cardCharged, setCardCharged] = useState(false);
  const [chargeError, setChargeError] = useState(null);
  const [isMarkAsPaid, setIsMarkAsPaid] = useState(customerDetails?.isPaid);
  const [isEdit, setIsEdit] = useState(false);
  const [cardSelected, setCardSelected] = useState(null);
  const [clientData, setClientData] = useState(null);
  const [isUpdatedError, setIsUpdatedError] = useState(false);
  const [isInvoiceEmptyError, setIsInvoiceEmptyError] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [hasMarkAsPaidPermission, setHasMarkAsPaidPermission] = useState(false);
  const open = Boolean(anchorEl);
  const totalTaxAmount = useRef(0);
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  let selectedPackageData = null;
  let userLocations = [];
  if (!isEmpty(localStorage.getItem("userLocationRoles"))) {
    userLocations = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles")) || [];
  }

  useEffect(()=> {
    const hasPermission = hasAccess(PERMISSIONS.MarkAsPaid, userLocations, selectedEvent?.locationId);
    setHasMarkAsPaidPermission(hasPermission);
  }, [selectedEvent])
  const getSelectedPackage = () => {
    if (servicePackageData && serviceDetails) {
      selectedPackageData = getSelectedServicePackage(servicePackageData, serviceDetails, countryCode);
      const addonPackages = getAddOnsPackageData(servicePackageData, serviceDetails, countryCode);
      serviceDetails.addons?.map((item) => {
        const isAvailableInAddonPackages = addonPackages.find(
          (addonPackage) => addonPackage?.eventCode === item?.eventCode
        );
        item.isFromServicePackage = Boolean(isAvailableInAddonPackages);
      });
    }
  };
  const gratuityData = servicePaymentDetails?.gratuity;
  const [isCardOnFileEdit, setIsCardOnFileEdit] = useState(false);
  const [customGratuityType, setCustomGratuityType] = useState(currencyCode);
  const [customGratuityValue, setCustomGratuityValue] = useState(
    gratuityData?.paymentType?.toLowerCase() === GRATUITY.DOLLAR
      ? gratuityData?.gratuityAmount
      : !GRATUITY_PERCENTAGES.includes(Number(gratuityData?.percentage || 0)) && gratuityData?.percentage
  );
  const [gratuityType, setGratuityType] = useState(
    gratuityData?.paymentType?.toLowerCase() === GRATUITY.PERCENT
      ? GRATUITY.PERCENT
      : (gratuityData?.paymentType?.toUpperCase() === GRATUITY.CASH && GRATUITY.CASH) || GRATUITY.DOLLAR
  );
  const [gratuityDetails, setGratuityDetails] = useState(null);

  /* This is for temporary purpose, once we are good with the data then we are going to change */
  const selectedSPALocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  const navigations = useSelector((state) => state.navigationMenus);
  const currentUserId = navigations?.data?.practitionerId;
  const purchasedBy = navigations?.data?.userId;

  const getAddOnsRate = () => {
    if (serviceDetails?.addons) {
      return serviceDetails?.addons?.reduce((sum, x) => sum + parseInt(x?.isFromServicePackage ? 0 : x?.rate || 0), 0);
    } else {
      return 0;
    }
  };

  const calculateSubTotal = () => {
    const extraDiscount = servicePaymentDetails?.extraDiscount ? servicePaymentDetails?.extraDiscount : 0;
    const subTotal =
      parseInt(selectedPackageData ? 0 : serviceDetails?.rate || 0) + getAddOnsRate() + parseInt(extraDiscount);
    return subTotal;
  };

  getSelectedPackage();
  const subTotal = calculateSubTotal();

  // calculating gratuity
  useEffect(() => {
    if (gratuityType === GRATUITY.CASH) {
      setGratuityAmount(0);
    } else if (subTotal > 0 && gratuityType === GRATUITY.PERCENT && gratuityPercent) {
      setGratuityAmount(getPriceFormat(subTotal * (Number(gratuityPercent) / 100)));
    } else if (gratuityType === GRATUITY.DOLLAR && customGratuityValue) {
      setGratuityAmount(getPriceFormat(Number(customGratuityValue)));
    } else {
      setGratuityAmount(0);
    }
  }, [gratuityPercent, gratuityType, customGratuityValue, subTotal]);

useEffect(() => {
  if (!clientData && customerDetails && customerDetails?.externalId) {
    setIsLoading(true);
    dispatch(getClientDetails(customerDetails?.externalId))
      .unwrap()
      .then((resp) => {
        setClientData(resp);
        let selectedCard = null;

        if (resp?.data?.cardOnFile.length > 0) {
          selectedCard = _first(
            resp.data.cardOnFile.filter(
              (x) => x.paySourceId === Number(appointmentDetails?.paysourceId)
            )
          );
        }

        if (!selectedCard && appointmentDetails?.cardOnFile) {
          selectedCard = appointmentDetails.cardOnFile;
        }

        if (!selectedCard && appointmentDetails?.shopperReference) {
          return dispatch(getCardsDetails(appointmentDetails.shopperReference))
            .unwrap()
            .then((resp) => {
              if (
                resp && 
                Array.isArray(resp.data) &&
                !isEmpty(resp.data)
              ) {
                selectedCard = _first(resp.data);
                setCardSelected(selectedCard);
              }
            })
            .catch((err) => {
              dispatch(
                showSnackBar({
                  open: true,
                  message: err?.message,
                  type: STATUS_CHECKS.ERROR,
                })
              );
            })
            .finally(() => {
              setIsLoading(false);
            });
        }

        if (selectedCard) {
          setCardSelected(selectedCard);
        }
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: STATUS_CHECKS.ERROR
          })
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }
}, []);

  useEffect(() => {
    setGratuityDetails(getGratuityType(gratuityType, gratuityPercent, customGratuityValue, gratuityAmount));
  }, [gratuityType, gratuityPercent, gratuityAmount, customGratuityValue, subTotal]);

  const handleGratuityEdit = () => {
    setIsEdit(!isEdit);
  };

  const isAdminTrue = () => {
    return selectedSPALocation?.roles?.find((role) => role?.roleName?.toLowerCase() === "admin");
  };
  const isAdmin = isAdminTrue();

  const handleMarkAsDone = () => {
    setIsMarkPopUpOpen(true);
  };
  const handleClickClose = () => {
    setIsMarkPopUpOpen(false);
  };

  const handleIsPauseAutoJob = () => {
    setIsPauseAutoJobPopUpOpen(true);
  };
  const handleClickCloseIsPauseAutoJob = () => {
    setIsPauseAutoJobPopUpOpen(false);
  };

  const handleUpdateClose = () => {
    setUpdatedBy("");
    setIsUpdateForm(false);
    setInvoiceId("");
  };

  const handleYesButton = () => {
    setIsMarkPopUpOpen(false);
    if (isMarkAsPaid) {
      const payload = {
        updatedBy: getCachedUser().username?.toLowerCase(),
        clientId: selectedEvent?.clientId,
        appointmentId: selectedEvent?.eventInstanceId,
        isMarkAsPaid: !isMarkAsPaid
      };

      markAsPaid(payload);
    } else {
      setIsUpdateForm(true);
    }
    setUpdatedBy(isAdmin ? getCachedUser().username : updatedBy);
  };

  const onChageInvoice = (event) => {
    setInvoiceId(event.target.value);
  };

  const getUserName = () => {
    return getCachedUser().username;
  };

  const getAddOnsTax = () => {
    if (serviceDetails?.addons) {
      return serviceDetails?.addons?.reduce(
        (sum, x) => sum + parseFloat(x?.isFromServicePackage ? 0 : x?.taxAmount || 0),
        0
      );
    } else {
      return 0;
    }
  };
  const calculateGrandTotal = () => {
    const serviceTax = selectedPackageData ? 0 : serviceDetails?.taxAmount - getAddOnsTax();
    const taxAmount = serviceTax + getAddOnsTax();
    totalTaxAmount.current = taxAmount;
    return getPriceFormat(subTotal + totalTaxAmount.current + parseFloat(gratuityAmount));
  };

  const handleExpand = () => {
    setIsServicePaymentExpanded(!isServicePaymentExpanded);
  };

  const markAsPaid = (payload) => {
    setIsLoading(true);
    dispatch(updateMarkAsPaid(payload))
      .unwrap()
      .then((resp) => {
        if (resp?.data) {
          setIsMarkAsPaid(!isMarkAsPaid);
          setIsPaid(!isMarkAsPaid);
        }
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.paymentUpdated,
            type: "success"
          })
        );  
        handleUpdateClose();
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        handleUpdateClose();
        setIsLoading(false);
      });
  };
  const options = ["Desk Staff", "Practitioner", "Others"];
  const handleSave = (e) => {
    if (!isEmpty(updatedBy)) {
      setIsUpdatedError(false);
    } else {
      setIsUpdatedError(true);
    }
    if (!isEmpty(invoiceId)) {
      setIsInvoiceEmptyError(false);
    } else {
      setIsInvoiceEmptyError(true);
    }
    if (!isEmpty(invoiceId) && !isEmpty(updatedBy)) {
      const payload = {
        updatedByType: updatedBy,
        updatedBy: getCachedUser().username?.toLowerCase(),
        invoiceId,
        clientId: selectedEvent?.clientId,
        appointmentId: selectedEvent?.eventInstanceId,
        isMarkAsPaid: !isMarkAsPaid
      };
      markAsPaid(payload);
    }
    e.preventDefault();
  };

  const handleCustomGratuityChange = (event) => {
    const inputValue = event.target.value;
    // Validate the input using a regular expression
    const isValidInput = REGEX.CUSTOM_GRATUITY.test(inputValue);
    if (isValidInput) {
      if (gratuityType === GRATUITY.PERCENT) {
        setGratuityPercent(inputValue);
      } else if (gratuityType === GRATUITY.DOLLAR) {
        setGratuityPercent(0);
      }
      setCustomGratuityValue(inputValue);
    }
  };
  const handleUpdateGratuity = () => {
    const payload = {
      body: {
        modifiedBy: Number(currentUserId),
        clientId: selectedEvent?.clientId?.toString(),
        payment: {
          paySourceId: null,
          gratuity: gratuityDetails,
          discountCode: Number(selectedDiscount?.discountCodeId) || null
        }
      },
      params: {
        eventInstanceId: selectedEvent?.eventInstanceId
      }
    };
    updateGratuityAPI(payload);
  };

  const updateGratuityAPI = (payload) => {
    setIsLoading(true);
    dispatch(updateGratuity(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.paymentUpdated,
            type: "success"
          })
        );
        setIsLoading(false);
        setIsEdit(false);
        setIsGratuityUpdated(true);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
        setIsGratuityUpdated(false);
      });
  };
  useEffect(() => {
    if (!isEmpty(updatedBy)) {
      setIsUpdatedError(false);
    } else {
      setIsUpdatedError(true);
    }
    if (!isEmpty(invoiceId)) {
      setIsInvoiceEmptyError(false);
    } else {
      setIsInvoiceEmptyError(true);
    }
  }, [updatedBy, invoiceId]);

  useEffect(() => {
  const purchased = localStorage.getItem(`purchased_${appointmentDetails?.appointmentId}`);
  if (purchased === "true") {
    setCardCharged(true);
  }
}, [appointmentDetails?.appointmentId]);

  const handleClickDiscount = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseDiscount = () => {
    setAnchorEl(null);
  };
  const handleMenuItemClick = (item) => {
    setSelectedDiscount(item);
    setDiscountAmount(item?.discountAmount);
    setAnchorEl(null); // Close the menu
  };

  const calculatedDiscountAmount = calculateDiscount(discountAmount, subTotal, null)?.discountedAmount;
  const afterDiscount = getPriceFormat(subTotal) - calculatedDiscountAmount?.toFixed(2);
  const taxOnDiscount = calculateDiscount(
    serviceDetails?.taxPercentage,
    afterDiscount,
    null
  )?.discountedAmount?.toFixed(2);

  const handleJobPause = (jobPayload) => {
    const payload = {
      isPaused: jobPayload?.isPaused,
      pausedBy: currentUserId,
      eventInstanceId: selectedEvent?.eventInstanceId
    };
    setIsLoading(true);
    dispatch(updateAutoPurhase(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: payload.isPaused ? successMessage.pausedAutoPurchaseJob : successMessage.resumedAutoPurchaseJob,
            type: "success"
          })
        );
        setIsPauseAutoJob(payload.isPaused);
        handleClickCloseIsPauseAutoJob();
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        handleClickCloseIsPauseAutoJob();
        setIsLoading(false);
      });
  };

  const handleChargeCardNow = () => {
    const payload = {
      appointmentId: appointmentDetails?.appointmentId,
      clientId: appointmentDetails?.customer?.customerId,
      purchasedBy: purchasedBy,
      facilityId: appointmentDetails?.locationId,
      amount: calculateGrandTotal() || 0
    };

    setIsLoading(true);
    setChargeError(null);
    dispatch(chargeCardNow(payload))
      .unwrap()
      .then((resp) => {
        localStorage.setItem(`purchased_${appointmentDetails?.appointmentId}`, "true");
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].INVENTORY_PURCHASED_SUCCESSFULLY || "Inventory purchased successfully.",
            type: "success"
          })
        );
        setIsMarkAsPaid(true);
        setIsPaid(true);
        setCardCharged(true);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsMarkAsPaid(false);
        setIsPaid(false);
        setCardCharged(false);
        setChargeError("Error in completing the Payment: " + (err.message || ""));
        setIsLoading(false);
      });
  };

  return !isLoading ? (
    <>
      {/* Warning Confirm Dialog */}
      <Dialog open={isMarkPopUpOpen} onClose={handleClickClose} sx={CalendarStyles().warningConfirmContainer}>
        <Box sx={CalendarStyles().textAlignEnd}>
          <CloseIcon onClick={handleClickClose} sx={CalendarStyles().closeIcon}></CloseIcon>
        </Box>
        <Box component="div" sx={CalendarStyles().confirmDialog}>
          <img src={warningIcon} />
          <Box component="div" sx={CalendarStyles().warningTitle}>
            {locales[language].ARE_YOU_SURE}
          </Box>
          {isMarkAsPaid ? (
            <Box component="div" sx={CalendarStyles().warningText}>
              {locales[language].UNPAID_CONFIRM_TEXT}
            </Box>
          ) : (
            <Box component="div" sx={CalendarStyles().warningText}>
              {locales[language].PAID_CONFIRM_TEXT}
            </Box>
          )}
        </Box>
        <Box sx={{ textAlign: "center", marginTop: "32px" }}>
          <Button onClick={handleClickClose} sx={CalendarStyles().noButton}>
            {locales[language].NO}
          </Button>
          <Button onClick={() => handleYesButton()} sx={CalendarStyles().yesButton}>
            {locales[language].YES}
          </Button>
        </Box>
      </Dialog>
      {/* Warning Confirm Dialog for pause job */}
      <Dialog open={isPauseAutoJobPopUpOpen} onClose={handleClickCloseIsPauseAutoJob} sx={CalendarStyles().warningConfirmContainer}>
        <Box sx={CalendarStyles().textAlignEnd}>
          <CloseIcon onClick={handleClickCloseIsPauseAutoJob} sx={CalendarStyles().closeIcon}></CloseIcon>
        </Box>
        <Box component="div" sx={CalendarStyles().confirmDialog}>
          <img src={warningIcon} />
          <Box component="div" sx={CalendarStyles().warningTitle}>
            {locales[language].ARE_YOU_SURE}
          </Box>
          {!appointmentDetails?.isPaused ? (
            <Box component="div" sx={CalendarStyles().warningText}>
              {locales[language].PAUSE_AUTO_PURCHASE_MESSAGE}
            </Box>
          ) : (
            <Box component="div" sx={CalendarStyles().warningText}>
              {locales[language].RESUME_AUTO_PURCHASE_MESSAGE}
            </Box>
          )}
        </Box>
        <Box sx={{ textAlign: "center", marginTop: "32px" }}>
          <Button onClick={handleClickCloseIsPauseAutoJob} sx={CalendarStyles().noButton}>
            {locales[language].NO}
          </Button>
          <Button onClick={() => handleJobPause({isPaused: !appointmentDetails?.isPaused})} sx={CalendarStyles().yesButton}>
            {locales[language].YES}
          </Button>
        </Box>
      </Dialog>
      {/* Update Form Dialog */}
      <Dialog open={isUpdateForm} sx={CalendarStyles().updateDialog}>
        <form style={CalendarStyles().fullWidth}>
          <Box>
            <br />
            <Box sx={CalendarStyles().flexSpaceBetween}>
              <Box sx={CalendarStyles().flexStart}>
                <img src={userProfileImg} style={CalendarStyles().userProfileImg} />
                <Box>
                  <Typography sx={CalendarStyles().dialogTitleText}>
                    {getFullName(customerDetails?.firstname, customerDetails?.lastname)}
                  </Typography>
                  <Typography sx={CalendarStyles().grandTotalText}>
                    {locales[language].GRAND_TOTAL}- {`${currencyCode}${calculateGrandTotal()}`}
                  </Typography>
                </Box>
              </Box>
              <CloseIcon onClick={handleUpdateClose} sx={CalendarStyles().closeIcon}></CloseIcon>
            </Box>

            <Divider sx={CalendarStyles().divider} />
            <Typography sx={CalendarStyles().dateTimeText}>
              {locales[language].DATE_TIME} - {moment(Date()).format(dateFormat)} {getTime(new Date(), true)}
            </Typography>
            <br />
            {isAdmin ? (
              <Box>
                <Typography variant="div">
                  {" "}
                  {locales[language].UPDATED_BY} - {getUserName()}{" "}
                </Typography>
                <br />
                <br />
                <FormControl>
                  <TextField
                    size="small"
                    placeholder={locales[language].INVOICE_ID}
                    sx={CalendarStyles().invoiceText}
                    label={locales[language].INVOICE_ID}
                    onChange={onChageInvoice}
                  />
                </FormControl>
                <br />
              </Box>
            ) : (
              <Box>
                <FormControl fullWidth>
                  <InputLabel id="demo-simple-select-label">{locales[language].UPDATED_BY}</InputLabel>
                  <Select
                    value={updatedBy}
                    label="{locales[language].UPDATED_BY}"
                    onChange={(e) => {
                      setUpdatedBy(e.target.value);
                    }}
                    fullWidth
                    defaultValue={updatedBy}
                  >
                    {options?.map((option, key) => {
                      return (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </FormControl>
                {isUpdatedError && (
                  <Typography sx={CalendarStyles().validationText}>
                    {locales[language].UPDATED_BY_VALIDATION_MESSAGE}
                  </Typography>
                )}
                <br />
                <br />
                <FormControl fullWidth>
                  <TextField
                    size="small"
                    placeholder={locales[language].INVOICE_ID}
                    sx={CalendarStyles().invoiceText}
                    label={locales[language].INVOICE_ID}
                    onChange={onChageInvoice}
                    required="true"
                  />
                </FormControl>
              </Box>
            )}
          </Box>
          {isInvoiceEmptyError && (
            <Typography sx={CalendarStyles().validationText}>{locales[language].INVOICE_VALIDATION_MESSAGE}</Typography>
          )}
        </form>
        <Box sx={{ textAlign: "center", marginTop: "32px" }}>
          <Button onClick={handleUpdateClose} sx={CalendarStyles().updateNoButton}>
            {locales[language].NO}
          </Button>
          <Button onClick={(e) => handleSave(e)} sx={CalendarStyles().updateYesButton}>
            {locales[language].YES}
          </Button>
        </Box>
      </Dialog>
      <Paper variant="outlined" sx={CalendarStyles().paymentPaper}>
        {isMarkAsPaid ? (
          <Box sx={CalendarStyles().paymentSummaryContainer}>
            <Typography sx={CalendarStyles().paymentSummaryText}>{locales[language].PAYMENT_SUMMARY}</Typography>
            <Box sx={{ display: "flex" }}>
              <Button onClick={() => handleMarkAsDone()} sx={CalendarStyles().paidButton}>
                {locales[language].PAID}
              </Button>
              <ExpandMoreIcon
                onClick={handleExpand}
                style={{
                  cursor: "pointer",
                  transform: isServicePaymentExpanded ? "rotate(-180deg)" : "rotate(0)",
                  transition: "0.2s"
                }}
              />
            </Box>
          </Box>
        ) : (
          <>
            <Box sx={CalendarStyles().paymentSummaryContainer}>
              <Typography sx={CalendarStyles().paymentSummaryText}>{locales[language].PAYMENT_SUMMARY}</Typography>
              <ExpandMoreIcon
                onClick={handleExpand}
                style={{
                  cursor: "pointer",
                  transform: isServicePaymentExpanded ? "rotate(-180deg)" : "rotate(0)",
                  transition: "0.2s"
                }}
              />
            </Box>
            {!appointmentDetails?.isPaused && (<Box sx={CalendarStyles().paymentSummaryContainer}>
              <Typography sx={CalendarStyles().collapseTableBody}>
                {locales[language].APPOINTMENT_ID}{" "}
                <b>
                  <span>{appointmentDetails?.appointmentId}</span>
                </b>
              </Typography>
              {hasMarkAsPaidPermission && (!appointmentDetails?.cancelledBy ? (
                <Button onClick={() => handleMarkAsDone()} sx={CalendarStyles().markAsPaidButton}>
                  {locales[language].MARK_AS_PAID}
                </Button>
              ) : (
                isPenaltyChecked && (
                  <Button onClick={() => handleMarkAsDone()} sx={CalendarStyles().markAsPaidButton}>
                    {locales[language].MARK_AS_PAID}
                  </Button>
                )
              ))}
            </Box>)}
            <Box sx={CalendarStyles().paymentSummaryContainer}>
              <Typography sx={CalendarStyles().collapseTableBody}>
              </Typography>
              { !appointmentDetails?.isPaused ? ( <Button onClick={() =>{handleIsPauseAutoJob({isPaused: true})}} sx={CalendarStyles().pauseJobButton}>
                {locales[language].PAUSE_AUTO_JOBS}
              </Button>) : (
                <Button onClick={() =>{handleIsPauseAutoJob({isPaused: false})}} sx={CalendarStyles().jobpausedButton}>
                  {locales[language].JOBS_PAUSED}
                </Button>
              )}
            </Box>
            <Box sx={CalendarStyles().paymentSummaryContainer}>
              <Typography sx={CalendarStyles().collapseTableBody}>
              </Typography>
              <Box sx={CalendarStyles().chargeCardNowContainer}>
                <Button onClick={() => { handleChargeCardNow()}} sx={CalendarStyles().pauseJobButton} disabled={isMarkAsPaid || cardCharged || isLoading}>
                  {isLoading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    locales[language].CHARGE_CARD_NOW
                  )}
                </Button>

                {cardCharged && (
                  <Typography sx={{ ...CalendarStyles().chargeCardNowMessage, color: "green" }}>
                    {locales[language].CHARGE_CARD_NOW_SUCCESS || "Inventory purchased successfully."}
                  </Typography>
                )}


                {chargeError && (
                  <Typography sx={{ ...CalendarStyles().chargeCardNowMessage, color: "red" }}>
                    {chargeError}
                  </Typography>
                )}
                {isMarkAsPaid && (
                  <Typography sx={CalendarStyles().chargeCardNowMessage}>
                    {locales[language].CHARGE_CARD_NOW_SUCCESS}
                  </Typography>
                )}
              </Box>
            </Box>
          </>
        )}
        <Box>{isMarkAsPaid && <MarkAsPaidDetails appointmentDetails={appointmentDetails} />}</Box>
        <Box>{appointmentDetails?.isPaused && <AutoJobPauseDetails appointmentDetails={appointmentDetails} />}</Box>
        {!isMarkAsPaid && appointmentDetails?.invoiceId && (
          <Typography sx={CalendarStyles().markAsPaidDetailLabel}>
            {locales[language].INVOICE_NO}
            <span style={CalendarStyles().markAsPaidDetails}>{appointmentDetails?.invoiceId}</span>
          </Typography>
        )}
        <Collapse in={isServicePaymentExpanded} timeout="auto" unmountOnExit>
          <Divider sx={CalendarStyles().divider}></Divider>
          <Grid container spacing={2}>
            {serviceName && (
              <>
                <Grid
                  item
                  lg={12}
                  md={12}
                  sx={{ ...CalendarStyles().collapseTableBody, ...CalendarStyles().paymentGridPadding }}
                >
                  <Typography>{locales[language].SERVICE?.toUpperCase()}</Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={{ ...CalendarStyles().paymentGridPadding, display: "flex" }}>
                  <Typography sx={CalendarStyles().collapseTablePurchaseBold}>{serviceName.toUpperCase()}</Typography>
                  {!isCheckIn && (!isMarkAsPaid && !selectedEvent?.cancelled) && (
                    <img src={EditIconBlue} onClick={() => handleEditAppointment()} style={CalendarStyles().editIcon} />
                  )}{" "}
                </Grid>
                <Grid
                  item
                  lg={6}
                  md={6}
                  sx={{ ...CalendarStyles().paymentGridPadding, ...CalendarStyles().gridAlignEnd }}
                >
                  {selectedPackageData ? (
                    `${currencyCode}0`
                  ) : (
                    <Typography sx={CalendarStyles().paymentValue}>{`${currencyCode}${getPriceFormat(
                      serviceDetails?.rate
                    )}`}</Typography>
                  )}
                </Grid>
              </>
            )}
            {serviceDetails?.addons && (
              <>
                <Grid
                  item
                  lg={6}
                  md={6}
                  sx={{ ...CalendarStyles().gridAlignStart, ...CalendarStyles().paymentGridPadding, display: "flex" }}
                >
                  <Typography sx={{ ...CalendarStyles().collapseTableBody, ...CalendarStyles().textCaptilize }}>
                    {serviceDetails?.addons?.map((item, key) => {
                      return <div key={item?.id}>{item?.name}</div>;
                    })}
                  </Typography>
                  {!isCheckIn && (!isMarkAsPaid && serviceDetails?.addons?.length > 0 && !selectedEvent?.cancelled ) && (
                    <img
                      src={EditIconBlue}
                      onClick={() => handleEditAppointment(true)}
                      style={CalendarStyles().editIcon}
                    />
                  )}{" "}
                </Grid>
                <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
                  <Typography sx={CalendarStyles().collapseTableBody}>
                    {serviceDetails?.addons?.map((item, key) => {
                      return (
                        <div key={item?.id}>
                          {`${currencyCode}`}
                          {item?.isFromServicePackage ? 0 : getPriceFormat(item.rate)}
                        </div>
                      );
                    })}
                  </Typography>
                </Grid>
              </>
            )}
          </Grid>
          <Divider sx={CalendarStyles().divider} />
          <Grid container spacing={2}>
            <Grid
              item
              lg={6}
              md={6}
              sx={{ ...CalendarStyles().gridAlignStart, ...CalendarStyles().paymentGridPadding }}
            >
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>
                {locales[language].EXTRA_DISCOUNT}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ ...CalendarStyles().gridAlignEnd, ...CalendarStyles().paymentGridPadding }}>
              <Typography sx={CalendarStyles().paymentValue}>
                {`${currencyCode}${
                  servicePaymentDetails?.extraDiscount
                    ? getPriceFormat(servicePaymentDetails?.extraDiscount)
                    : getPriceFormat(0)
                }`}
              </Typography>
            </Grid>
            <Grid
              item
              lg={6}
              md={6}
              sx={{ ...CalendarStyles().gridAlignStart, ...CalendarStyles().paymentGridPadding }}
            >
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].SUB_TOTAL}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ ...CalendarStyles().gridAlignEnd, ...CalendarStyles().paymentGridPadding }}>
              <Typography sx={CalendarStyles().paymentValue}>{`${currencyCode}${getPriceFormat(subTotal)}`}</Typography>
            </Grid>
            <Grid
              item
              lg={6}
              md={6}
              sx={{ ...CalendarStyles().gridAlignStart, ...CalendarStyles().paymentGridPadding }}
            >
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ ...CalendarStyles().gridAlignEnd, ...CalendarStyles().paymentGridPadding }}>
              <Typography sx={CalendarStyles().paymentValue}>
                {currencyCode}
                {discountAmount > 0 ? taxWithDiscount : getPriceFormat(totalTaxAmount.current)}
              </Typography>
            </Grid>
            <Grid
              item
              lg={6}
              md={6}
              sx={{ ...CalendarStyles().gridAlignStart, ...CalendarStyles().paymentGridPadding }}
            >
              {selectedDiscount && (
                <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <Typography sx={CalendarStyles().collapseTablePurchaseText} /* onClick={handleClickDiscount} */>
                    {selectedDiscount?.name ? (
                      `Discounts (${selectedDiscount?.name})`
                    ) : (
                      <>
                        Discount
                        {
                          // keeping this as commented as this will be needed in future versions
                          /* <IconButton
                          sx={{ paddingTop: "0" }}
                          aria-label="expand row"
                          size="small"
                          onClick={handleClickDiscount}
                        >
                          <KeyboardArrowDown />
                        </IconButton> */
                        }
                      </>
                    )}
                  </Typography>
                  {
                    // keeping this as commented as this will be needed in future versions
                    /* <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleCloseDiscount}
                    MenuListProps={{ "aria-labelledby": "basic-button" }}
                  >
                    {discountDetails?.discounts?.map((item) => (
                      <MenuItem key={item?.discountCodeId} onClick={() => handleMenuItemClick(item)}>
                        {item?.name}
                      </MenuItem>
                    ))}
                  </Menu> */
                  }
                </Box>
              )}
            </Grid>
            <Grid item lg={6} md={6} sx={{ ...CalendarStyles().gridAlignEnd, ...CalendarStyles().paymentGridPadding }}>
              {!isEmpty(selectedDiscount) && (
                <>
                  <Box sx={{ display: "flex", justifyContent: "end" }}>
                    <Typography sx={CalendarStyles().paymentValue}>
                      {calculatedDiscountAmount > 0 ? `- (${calculatedDiscountAmount?.toFixed(2)})` : 0}
                    </Typography>

                    {
                      // keeping this as commented as this will be needed in future versions
                      /* <Close
                      sx={AppointmentStyles().rateCloseButton}
                      onClick={() => {
                        setSelectedDiscount(null);
                        setDiscountAmount(0);
                      }}
                    /> */
                    }
                  </Box>
                </>
              )}
            </Grid>
            <Grid
              item
              lg={6}
              md={6}
              sx={{ ...CalendarStyles().gridAlignStart, ...CalendarStyles().paymentGridPadding }}
            >
              <Typography sx={CalendarStyles().gratuityText}>{locales[language].GRATUITY}</Typography>
              {/* Keeping this commented code which has options for editing the deleting for gratuity */}
              <>
                {!isMarkAsPaid && (
                  <img src={EditIconBlue} onClick={() => handleGratuityEdit()} style={CalendarStyles().editIcon} />
                )}
              </>
            </Grid>
            <Grid item lg={6} md={6} sx={{ ...CalendarStyles().gridAlignEnd, ...CalendarStyles().paymentGridPadding }}>
              {GRATUITY_PERCENTAGES.includes(gratuityPercent) || gratuityType === GRATUITY.PERCENT
                ? `(${gratuityPercent}%)`
                : ""}{" "}
              {currencyCode}
              {getPriceFormat(gratuityAmount)}
            </Grid>
            <Collapse in={isEdit} timeout="auto" unmountOnExit>
              <Grid item lg={11} md={11} sx={{ padding: "10px 20px 0" }}>
                <EditGratuity
                  gratuityPercent={gratuityPercent}
                  setGratuityType={setGratuityType}
                  setGratuityPercent={setGratuityPercent}
                  setCustomGratuityType={setCustomGratuityType}
                  gratuityType={gratuityType}
                  currencyCode={currencyCode}
                  handleCustomGratuityChange={handleCustomGratuityChange}
                  customGratuityValue={customGratuityValue}
                  gratuityAmount={gratuityAmount}
                  setCustomGratuityValue={setCustomGratuityValue}
                />
              </Grid>
              <Grid
                item
                lg={11}
                md={11}
                sx={{ ...CalendarStyles().gridAlignEnd, paddingTop: "10px", paddingRight: "20px" }}
              >
                <Box>
                  <Button
                    disabled={isDisableGratuitySave(gratuityDetails, gratuityData)}
                    type="button"
                    onClick={() => {
                      handleUpdateGratuity();
                    }}
                    sx={CommonStyleConstants().confirmYesButton}
                  >
                    <Box>{locales[language].SAVE}</Box>
                  </Button>
                </Box>
              </Grid>
            </Collapse>
            <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
              <Divider sx={CalendarStyles().grandTotalDivider}></Divider>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().gratuityText}>{locales[language].CARD_ON_FILE}</Typography>
              {!isMarkAsPaid && (
                <img
                  src={EditIconBlue}
                  onClick={() => setIsCardOnFileEdit(!isCardOnFileEdit)}
                  style={CalendarStyles().editIcon}
                />
              )}
            </Grid>
            <Grid
              item
              lg={6}
              md={6}
              sx={{ ...CalendarStyles().gridAlignEnd, display: "flex", justifyContent: "flex-end" }}
            >
              {renderCardIcon(cardSelected?.cardType) ? (
                <img src={renderCardIcon(cardSelected?.cardType)} style={CalendarStyles().cardTypeImg} />
              ) : (
                <Box sx={{ marginTop: "12px" }}>
                  <CreditCardOutlinedIcon />
                </Box>
              )}
              <Typography sx={{ ...CalendarStyles().selectedCardText }}>
                {getLastFourDigits(cardSelected)}
              </Typography>
            </Grid>
            <Grid item lg={12} md={12} sx={CalendarStyles().gridAlignStart}>
              <Collapse in={isCardOnFileEdit} timeout="auto" unmountOnExit>
                <AppointmentCardOnFile
                  appointmentDetails={appointmentDetails}
                  selectedEvent={selectedEvent}
                  currentUserId={currentUserId}
                  setCardSelectionUpdated={setCardSelectionUpdated}
                />
              </Collapse>
            </Grid>

            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseTotal}>{locales[language].GRAND_TOTAL}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().collapseTablePurchaseTotal}>
                {currencyCode}
                {discountAmount > 0
                  ? (
                      parseFloat(afterDiscount) +
                      (parseFloat(taxWithDiscount) + parseFloat(getPriceFormat(gratuityAmount)))
                    )?.toFixed(2)
                  : calculateGrandTotal()}
              </Typography>
            </Grid>
          </Grid>
        </Collapse>
      </Paper>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
}
PaymentDetails.propTypes = {
  appointmentDetails: PropTypes.object.isRequired,
  servicePaymentDetails: PropTypes.object.isRequired,
  serviceDetails: PropTypes.object.isRequired,
  customerDetails: PropTypes.object.isRequired,
  selectedEvent: PropTypes.object.isRequired,
  setIsPaid: PropTypes.func.isRequired,
  serviceName: PropTypes.string.isRequired,
  currencyCode: PropTypes.string.isRequired,
  setCardSelectionUpdated: PropTypes.func.isRequired,
  handleEditAppointment: PropTypes.func.isRequired,
  isPenaltyChecked: PropTypes.bool.isRequired,
  servicePackageData: PropTypes.array.isRequired,
  setIsGratuityUpdated: PropTypes.func.isRequired,
  countryCode: PropTypes.string.isRequired,
  isCheckIn: PropTypes.bool.isRequired,
  setGratuityPercent: PropTypes.func.isRequired,
  gratuityPercent: PropTypes.number.isRequired
};
export default PaymentDetails;

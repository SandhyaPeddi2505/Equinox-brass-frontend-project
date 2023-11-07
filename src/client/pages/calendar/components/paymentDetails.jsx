import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Button,
  Collapse,
  Dialog,
  Divider,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography
} from "@mui/material";
import {
  GRATUITY,
  GRATUITY_PERCENTAGES,
  REGEX,
  successMessage,
  CUSTOM_GRATUITY,
  STATUS_CHECKS
} from "@config/app-config";
import { getPercentage, getPriceFormat, getGratuityType } from "@utils/appointment";
import { useDispatch, useSelector } from "react-redux";

import Backdrop from "@components/loader";
import CalendarStyles from "../calendarStyleConstants";
import CloseIcon from "@mui/icons-material/Close";
import EditIconBlue from "@assets/images/svg/edit-icon-blue.svg";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { getCachedUser } from "@config/msal-auth";
import { getDateTime } from "@utils/date.js";
import { getFullName, getSelectedServicePackage } from "@utils/appointment.js";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { updateMarkAsPaid, updateGratuity } from "@redux/slices/universalCalendar.slice";
import { useForm } from "react-hook-form";
import userProfileImg from "@assets/images/svg/user-mini-profile-pic.svg";
import warningIcon from "@assets/images/svg/exclaimation-icon.svg";
import { first as _first, get as _get, isEmpty } from "lodash";
import CommonStyleConstants from "@components/CommonStyleConstants";
import AppointmentCardOnFile from "../components/collapse/appointmentCardOnFile";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { renderCardIcon } from "@utils/client";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import MarkAsPaidDetails from "./markAsPaidDetails";

export default function PaymentDetails({
  appointmentDetails,
  servicePaymentDetails,
  serviceDetails,
  customerDetails,
  selectedEvent,
  setIsPaid,
  serviceName,
  currencyCode,
  setCardSelectionUpdated,
  handleEditAppointment,
  isPenaltyChecked,
  servicePackageData,
  setIsGratuityUpdated
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isMarkPopUpOpen, setIsMarkUpOpen] = useState(false);
  const [isUpdateForm, setIsUpdateForm] = useState(false);
  const [isServicePaymentExpanded, setIsServicePaymentExpanded] = useState(true);
  const [updatedBy, setUpdatedBy] = useState("");
  const [invoiceId, setInvoiceId] = useState("");
  const [customGratuityValue, setCustomGratuityValue] = useState("");
  const [gratuityAmount, setGratuityAmount] = useState(servicePaymentDetails?.gratuity?.gratuityAmount);
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [isMarkAsPaid, setIsMarkAsPaid] = useState(customerDetails?.isPaid);
  const [customGratuityType, setCustomGratuityType] = useState(currencyCode);
  const [isEdit, setIsEdit] = useState(false);
  const [isValidForm, setIsValidForm] = useState(true);
  const [isSaveEnable, setIsSaveEnable] = useState(false);
  const [cardSelected, setCardSelected] = useState(null);
  const [clientData, setClientData] = useState(null);
  const [isUpdatedError, setIsUpdatedError] = useState(false);
  const [isInvoiceEmptyError, setIsInvoiceEmptyError] = useState(false);
  const totalTaxAmount = useRef(0);
  let selectedPackageData = null;
  const getSelectedPackage = () => {
    if (servicePackageData && serviceDetails) {
      selectedPackageData = getSelectedServicePackage(servicePackageData, serviceDetails);
      serviceDetails.addons?.map((item) => {
        const addOnFilteredData = servicePackageData.find(
          (servicePackage) => _first(servicePackage?.services)?.eventCode === item?.eventCode
        );
        if (addOnFilteredData) {
          item.isFromServicePackage = true;
        }
      });
    }
  };
  const CUSTOM_GRATUITY_OPTIONS = [
    { key: currencyCode, value: _first(CUSTOM_GRATUITY)?.value },
    _get(CUSTOM_GRATUITY, `[1]`)
  ];
  const [isCardOnFileEdit, setIsCardOnFileEdit] = useState(false);

  /* This is for temporary purpose, once we are good with the data then we are going to change */
  const selectedSPALocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  const navigations = useSelector((state) => state.navigationMenus);
  const currentUserId = navigations?.data?.practitionerId;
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
  const gratuityData = servicePaymentDetails?.gratuity;
  const [gratuity, setGratuity] = useState(
    gratuityData?.paymentType?.toLowerCase() === GRATUITY.PERCENT
      ? gratuityData?.percentage
      : (gratuityData?.paymentType?.toUpperCase() === GRATUITY.CASH ? GRATUITY.CASH : GRATUITY.DOLLAR) || 15
  );
  const isAdminTrue = () => {
    return selectedSPALocation?.roles?.find((role) => role?.roleName?.toLowerCase() === "admin");
  };

  useEffect(() => {
    if (gratuity && ![GRATUITY.CUSTOM].includes(gratuity)) {
      if (GRATUITY.CASH === gratuity) {
        setGratuityAmount(0);
      } else {
        setGratuityAmount(
          typeof gratuity === "string" && gratuity?.toLowerCase() === GRATUITY.DOLLAR
            ? getPriceFormat(gratuityData?.gratuityAmount)
            : getPriceFormat(subTotal * (Number(gratuity) / 100))
        );
      }
      setCustomGratuityValue("");
    } else if (gratuity === GRATUITY.CUSTOM) {
      setGratuityAmount(0);
      if (customGratuityValue && customGratuityType === GRATUITY.CUSTOM_PERCENTAGE) {
        setGratuityAmount(getPriceFormat(subTotal * (Number(customGratuityValue) / 100)));
      } else if (customGratuityValue) {
        setGratuityAmount(getPriceFormat(Number(customGratuityValue)));
      }
    }
  }, [gratuity, customGratuityType, customGratuityValue, subTotal]);

  useEffect(() => {
    if (!clientData && customerDetails && customerDetails?.externalId) {
      setLoading(true);
      dispatch(getClientDetails(customerDetails?.externalId))
        .unwrap()
        .then((resp) => {
          setClientData(resp);
          setCardSelected(
            _first(resp?.data?.cardOnFile?.filter((x) => x.paySourceId === Number(appointmentDetails?.paysourceId)))
          );
          setLoading(false);
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err?.message,
              type: STATUS_CHECKS.ERROR
            })
          );
        });
    }
  }, []);
  const handleGratuityEdit = () => {
    setIsEdit(!isEdit);
    setIsSaveEnable(false);
  };
  const isAdmin = isAdminTrue();
  const handleMarkAsDone = () => {
    setIsMarkUpOpen(true);
  };
  const handleClickClose = () => {
    setIsMarkUpOpen(false);
  };

  const handleUpdateClose = () => {
    setUpdatedBy("");
    setIsUpdateForm(false);
    setInvoiceId("");
  };

  const handleYesButton = () => {
    setIsMarkUpOpen(false);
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
    setLoading(true);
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
        if (isMarkAsPaid) {
          setLoading(false);
        }
        handleUpdateClose();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setLoading(false);
        handleUpdateClose();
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
      setIsValidForm(true);
      const payload = {
        updatedByType: updatedBy,
        updatedBy: getCachedUser().username?.toLowerCase(),
        invoiceId,
        clientId: selectedEvent?.clientId,
        appointmentId: selectedEvent?.eventInstanceId,
        isMarkAsPaid: !isMarkAsPaid
      };
      markAsPaid(payload);
    } else {
      setIsValidForm(false);
    }
    e.preventDefault();
  };

  const handleCustomGratuityChange = (event) => {
    const inputValue = event.target.value;
    setIsSaveEnable(true);
    // Validate the input using a regular expression
    const isValidInput = REGEX.CUSTOM_GRATUITY.test(inputValue);
    if (isValidInput && inputValue) {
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
          gratuity: getGratuityType(gratuity, customGratuityValue, customGratuityType, gratuityAmount)
        }
      },
      params: {
        eventInstanceId: selectedEvent?.eventInstanceId
      }
    };
    updateGratuityAPI(payload);
  };

  const updateGratuityAPI = (payload) => {
    setLoading(true);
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
        setLoading(false);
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
        setLoading(false);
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
              {locales[language].DATE_TIME} - {getDateTime(new Date(), true)}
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
          <>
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
          </>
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
            <Box sx={CalendarStyles().paymentSummaryContainer}>
              <Typography sx={CalendarStyles().collapseTableBody}>
                {locales[language].APPOINTMENT_ID}{" "}
                <b>
                  <span>{appointmentDetails?.appointmentId}</span>
                </b>
              </Typography>
              {!appointmentDetails?.cancelledBy ? (
                <Button onClick={() => handleMarkAsDone()} sx={CalendarStyles().markAsPaidButton}>
                  {locales[language].MARK_AS_PAID}
                </Button>
              ) : (
                isPenaltyChecked && (
                  <Button onClick={() => handleMarkAsDone()} sx={CalendarStyles().markAsPaidButton}>
                    {locales[language].MARK_AS_PAID}
                  </Button>
                )
              )}
            </Box>
          </>
        )}
        <Box>{isMarkAsPaid && <MarkAsPaidDetails appointmentDetails={appointmentDetails} />}</Box>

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
                  <img src={EditIconBlue} onClick={() => handleEditAppointment()} style={CalendarStyles().editIcon} />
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
                  {serviceDetails?.addons?.length > 0 && (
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
                      // return <div key={item?.id}>{`${currencyCode}${getPriceFormat(item?.rate)}`}</div>;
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
              <Typography sx={CalendarStyles().paymentValue}>{`${currencyCode}${getPriceFormat(
                totalTaxAmount.current
              )}`}</Typography>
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
                {/* {!isMarkAsPaid && subTotal > 0 && (
                    <img src={DeleteAction} onClick={() => handleGratuityDelete()} style={CalendarStyles().editIcon} />
                  )} */}
              </>
            </Grid>
            <Grid item lg={6} md={6} sx={{ ...CalendarStyles().gridAlignEnd, ...CalendarStyles().paymentGridPadding }}>
              <>
                {gratuity && (
                  <Typography sx={CalendarStyles().paymentValue}>
                    {[GRATUITY.CASH, GRATUITY.CUSTOM].includes(gratuity)
                      ? (customGratuityType === currencyCode && " ") ||
                        `(${customGratuityValue}${GRATUITY.CUSTOM_PERCENTAGE})`
                      : getPriceFormat(gratuity) > 0
                      ? `(${getPriceFormat(gratuity)}${GRATUITY.CUSTOM_PERCENTAGE})`
                      : ""}
                    {currencyCode}
                    {getPriceFormat(gratuityAmount)}
                  </Typography>
                )}
              </>
            </Grid>
            <Collapse in={isEdit} timeout="auto" unmountOnExit>
              <Grid item lg={12} md={12} sx={{ paddingTop: "10px" }}>
                <Box sx={{ display: "flex", gap: "8px" }}>
                  {GRATUITY_PERCENTAGES.map((item) => {
                    return (
                      <Box
                        sx={
                          gratuity === item ? CalendarStyles().gratuitySelected : CalendarStyles().gratuityCollapseBox
                        }
                        key={item}
                        onClick={() => {
                          setGratuity(item);
                          setIsSaveEnable(true);
                        }}
                      >
                        <Typography sx={CalendarStyles().smallFont}>
                          {item}
                          {GRATUITY.CUSTOM_PERCENTAGE}
                        </Typography>
                      </Box>
                    );
                  })}
                  <TextField
                    onClick={() => {
                      setGratuity(GRATUITY.CUSTOM);
                    }}
                    value={customGratuityValue}
                    type="number"
                    placeholder={locales[language].CUSTOM}
                    onChange={handleCustomGratuityChange}
                    InputProps={{
                      sx: { padding: "0px", height: "33px", fontSize: "11px" },
                      min: "0",
                      step: "0.01",
                      endAdornment: (
                        <InputAdornment position="end">
                          <FormControl>
                            <Select
                              onClick={() => {
                                setGratuity(GRATUITY.CUSTOM);
                              }}
                              labelId="select-label"
                              onChange={(e) => {
                                setCustomGratuityType(e.target.value);
                                setIsSaveEnable(true);
                              }}
                              sx={CalendarStyles().customGratuityDropdown}
                              MenuProps={CommonStyleConstants().selectDropDownBG}
                            >
                              {CUSTOM_GRATUITY_OPTIONS.map((item) => {
                                return (
                                  <MenuItem key={item.value} value={item.key}>
                                    {item.key}
                                  </MenuItem>
                                );
                              })}
                            </Select>
                          </FormControl>
                        </InputAdornment>
                      )
                    }}
                  />

                  <Box
                    sx={
                      gratuity === GRATUITY.CASH
                        ? CalendarStyles().cashGratuitySelected
                        : CalendarStyles().cashGratuityCollapseBox
                    }
                    onClick={() => {
                      setGratuity(GRATUITY.CASH);
                      setIsSaveEnable(true);
                    }}
                  >
                    <Typography sx={CalendarStyles().smallFont}> {locales[language].CASH}</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item lg={12} md={12} sx={{ ...CalendarStyles().gridAlignEnd, paddingTop: "10px" }}>
                <Box>
                  <Button
                    disabled={!isSaveEnable}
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
                {cardSelected?.cardNumber?.substring(cardSelected.cardNumber?.length - 4)}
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
              <Typography
                sx={CalendarStyles().collapseTablePurchaseTotal}
              >{`${currencyCode}${calculateGrandTotal()}`}</Typography>
            </Grid>
          </Grid>
        </Collapse>
      </Paper>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
}

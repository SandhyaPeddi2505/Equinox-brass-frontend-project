import React, { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CalendarStyles from "../calendarStyleConstants";
import {
  Box,
  Chip,
  Dialog,
  Paper,
  Tab,
  Typography,
  MenuItem,
  Tabs,
  Grid,
  Divider,
  Button,
  TextField,
  Collapse,
  Select,
  InputLabel,
  FormControl
} from "@mui/material";
import { successMessage, DATE_CONFIG } from "@config/app-config";
import { useForm } from "react-hook-form";
import warningIcon from "@assets/images/svg/exclaimation-icon.svg";
import userProfileImg from "@assets/images/svg/user-mini-profile-pic.svg";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import EditIconBlue from "@assets/images/svg/edit-icon-blue.svg";
import DeleteAction from "@assets/images/svg/deleteAction.svg";
import { updateMarkAsPaid } from "../../../redux/slices/universalCalendar.slice";
import { showSnackBar } from "@redux/slices/global";
import CloseIcon from "@mui/icons-material/Close";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { getCachedUser } from "@config/msal-auth";
import { getFullName } from "@utils/appointment.js";
export default function PaymentDetails({ servicePaymentDetails, serviceDetails, customerDetails, selectedEvent }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isMarkPopUpOpen, setIsMarkUpOpen] = useState(false);
  const [isUpdateForm, setIsUpdateForm] = useState(false);
  const [isServicePaymentExpanded, setIsServicePaymentExpanded] = useState(false);
  const [updatedBy, setUpdatedBy] = useState("");
  const [invoiceId, setInvoiceId] = useState("");
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [isMarkAsPaid, setIsMarkAsPaid] = useState(false);
  /* This is for temporary purpose, once we are good with the data then we are going to change */

  const userLocationRoles = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles"));
  const defaulLocation = userLocationRoles?.filter((location) => location?.isDefault === true);

  const isAdminTrue = (defaulLocation) => {
    if (defaulLocation[0].roles?.find((role) => role?.roleName?.toLowerCase() === "admin")) {
      return true;
    } else return false;
  };

  const isAdmin = isAdminTrue(defaulLocation);
  const handleMarkAsDone = () => {
    setIsMarkUpOpen(true);
  };
  const { handleSubmit, control, reset } = useForm();
  const handleClickClose = () => {
    setIsMarkUpOpen(false);
  };

  const validateUpdateForm = () => {
    if (updatedBy && invoiceId) return true;
    else return false;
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
        queryParams: {
          isMarkAsPaid: !isMarkAsPaid
        },
        body: {
          updatedBy,
          customerId: selectedEvent?.customerId,
          appointmentId: selectedEvent?.id
        }
      };
      console.log("CAll Paid Functionality", payload);
      updateMarkAsPaid(payload);
    } else {
      setIsUpdateForm(true);
    }
    setUpdatedBy(isAdmin ? getCachedUser().username : updatedBy);
  };

  const onChageInvoice = (event) => {
    setInvoiceId(event.target.value);
  };
  const getAddOnsRate = () => {
    if (serviceDetails?.addOn) {
      return serviceDetails?.addOn?.reduce((sum, x) => sum + parseInt(x?.rate ? x?.rate : 0), 0);
    } else {
      return 0;
    }
  };

  const calculateSubTotal = () => {
    const extraDiscount = servicePaymentDetails?.extraDiscount ? servicePaymentDetails?.extraDiscount : 0;
    const gratuityValue = servicePaymentDetails?.gratuity?.value ? servicePaymentDetails?.gratuity?.value : 0;
    const subTotal =
      parseInt(serviceDetails?.rate ? serviceDetails.rate : 0) +
      getAddOnsRate() +
      parseInt(extraDiscount) +
      parseInt(gratuityValue);
    return subTotal;
  };

  const getUserName = () => {
    return getCachedUser().username;
  };

  const calculateGrandTotal = () => {
    return calculateSubTotal() + (parseInt(servicePaymentDetails?.tax) ? parseInt(servicePaymentDetails?.tax) : 0);
  };

  const handleExpand = () => {
    setIsServicePaymentExpanded(!isServicePaymentExpanded);
  };

  const updateMarkAsPaid = (payload) => {
    console.log(payload);
      // dispatch(updateMarkAsPaid(payload))
      // .unwrap()
      // .then((resp) => {
      //   setIsMarkAsPaid(resp?.isMarkAsPaid);
      //   dispatch(
      //     showSnackBar({
      //       open: true,
      //       message: successMessage.availabilityUpdated,
      //       type: "success"
      //     })
      //   );
      //   setLoading(false);
      //   handleUpdateClose();
      // })
      // .catch((err) => {
      //   dispatch(
      //     showSnackBar({
      //       open: true,
      //       message: err.message,
      //       type: "error"
      //     })
      //   );
      //   setLoading(false);
      //   handleUpdateClose();
      // });
  }
  const options = ["Desk Staff", "Practner", "Others"];
  const handleSave = () => {
    // setLoading(true);
    if (invoiceId && updatedBy) {
      const payload = {
        queryParams: {
          isMarkAsPaid: !isMarkAsPaid
        },
        body: {
          updatedBy,
          invoiceId,
          customerId: selectedEvent?.customerId,
          appointmentId: selectedEvent?.id
        }
      };
      console.log(payload);
      updateMarkAsPaid(payload);
    }
  };

  return (
    <>
      {/* Warning Confirm Dialog */}
      <Dialog
        open={isMarkPopUpOpen}
        onClose={handleClickClose}
        sx={{ ".MuiDialog-container": { ".MuiPaper-root": { padding: "24px" } } }}
      >
        <Box sx={{ textAlign: "end" }}>
          <CloseIcon onClick={handleClickClose} sx={{ color: "rgba(132, 133, 143, 1)", cursor: "pointer" }}></CloseIcon>
        </Box>
        <Box component="div" sx={CalendarStyles().confirmDialog}>
          <img src={warningIcon} />
          <Box component="div" sx={CalendarStyles().warningTitle}>
            {locales[language].ARE_YOU_SURE}
          </Box>
          <Box component="div" sx={CalendarStyles().warningText}>
            {locales[language].PAID_CONFIRM_TEXT}
          </Box>
        </Box>
        <Box sx={{ textAlign: "center", marginTop: "32px" }}>
          <Button
            onClick={handleClickClose}
            sx={{
              borderColor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.main,
              border: 1,
              bordercolor: (theme) => theme.palette.button.main,
              padding: "8px 28px",
              textTransform: "capitalize",
              mr: 2,
              width: "136px",
              "&:hover": { backgroundColor: "transparent" }
            }}
          >
            {locales[language].NO}
          </Button>
          <Button
            onClick={() => handleYesButton()}
            sx={{
              bgcolor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.contrastText,
              padding: "8px 28px",
              textTransform: "capitalize",
              width: "136px",
              "&:hover": {
                bgcolor: (theme) => theme.palette.button.main
              }
            }}
          >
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
                  <Typography sx={{ color: "#232429", fontSize: "12px", fontWeight: "600" }}>
                    {locales[language].GRAND_TOTAL}- {`$${calculateGrandTotal()}`}
                  </Typography>
                </Box>
              </Box>
              <CloseIcon
                onClick={handleUpdateClose}
                sx={{ color: "rgba(132, 133, 143, 1)", cursor: "pointer" }}
              ></CloseIcon>
            </Box>

            <Divider sx={{ marginBottom: "24px", marginTop: "24px" }} />
            <Typography sx={{ color: "#84858F", fontSize: "12px", fontWeight: "600" }}>
              {locales[language].DATE_TIME} - {serviceDetails?.date_and_time}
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
                    sx={{ justifyContent: "end", width: "100%" }}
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
                        <MenuItem key={key} value={option}>
                          {option}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </FormControl>
                <FormControl fullWidth sx={{ marginTop: "24px" }}>
                  <TextField
                    size="small"
                    placeholder={locales[language].INVOICE_ID}
                    sx={{ width: "100%", height: "44px" }}
                    label={locales[language].INVOICE_ID}
                    onChange={onChageInvoice}
                    required="true"
                  />
                </FormControl>
              </Box>
            )}
          </Box>
        </form>
        <Box sx={{ textAlign: "center", marginTop: "32px" }}>
          <Button
            onClick={handleUpdateClose}
            sx={{
              borderColor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.main,
              border: 1,
              bordercolor: (theme) => theme.palette.button.main,
              padding: "8px 28px",
              textTransform: "capitalize",
              mr: 2,
              width: "136px",
              "&:hover": { backgroundColor: "transparent" }
            }}
          >
            {locales[language].NO}
          </Button>
          <Button
            onClick={handleSave}
            disabled={!validateUpdateForm}
            sx={{
              bgcolor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.contrastText,
              padding: "8px 28px",
              textTransform: "capitalize",
              width: "136px",
              "&:hover": {
                bgcolor: (theme) => theme.palette.button.main
              }
            }}
          >
            {locales[language].YES}
          </Button>
        </Box>
      </Dialog>
      <Paper variant="outlined" sx={CalendarStyles().paymentPaper}>
        <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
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
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography sx={CalendarStyles().collapseTableBody}>
            {locales[language].ORDER_ID} <span>{servicePaymentDetails?.orderId}</span>
          </Typography>
          {isMarkAsPaid ? (
            <Button onClick={() => handleMarkAsDone()} sx={CalendarStyles().paidButton}>
              {locales[language].PAID}
            </Button>
          ) : (
            <Button onClick={() => handleMarkAsDone()} sx={CalendarStyles().markAsPaidButton}>
              {locales[language].MARK_AS_PAID}
            </Button>
          )}
        </Box>

        <Collapse in={isServicePaymentExpanded} timeout="auto" unmountOnExit>
          <Divider sx={{ mt: 2, mb: 2 }}></Divider>
          <Grid container spacing={2}>
            {serviceDetails?.name && (
              <>
                <Grid item lg={6} md={6} sx={{ pl: "0" }}>
                  <Typography sx={CalendarStyles().collapseTablePurchaseBold}>{serviceDetails?.name}</Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
                  <Typography sx={CalendarStyles().paymentValue}>{`$${serviceDetails?.rate}`}</Typography>
                </Grid>
              </>
            )}
            {serviceDetails?.addOn && (
              <>
                <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignStart}>
                  <Typography sx={CalendarStyles().collapseTableBody}>
                    {serviceDetails?.addOn?.map((addOn, key) => {
                      return <div key={key}>{addOn?.name}</div>;
                    })}
                  </Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
                  <Typography sx={CalendarStyles().collapseTableBody}>
                    {serviceDetails?.addOn?.map((addOn, key) => {
                      return <div key={key}>{`$${addOn?.rate}`}</div>;
                    })}
                  </Typography>
                </Grid>
                <Divider sx={{ mt: 2, mb: 2 }}></Divider>
              </>
            )}
          </Grid>
          <Grid container spacing={2}>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>
                {locales[language].EXTRA_DISCOUNT}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().paymentValue}>
                {`$${servicePaymentDetails?.extraDiscount ? servicePaymentDetails?.extraDiscount : 0}`}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().gratuityText}>{locales[language].GRATUITY}</Typography>
              {isMarkAsPaid ? <img src={EditIconBlue} style={CalendarStyles().editIcon} /> : ""}
              {isMarkAsPaid ? <img src={DeleteAction} style={CalendarStyles().editIcon} /> : ""}
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().paymentValue}>
                {`(${servicePaymentDetails?.gratuity?.percentage ? servicePaymentDetails?.gratuity?.percentage : 0}%)
                 $${servicePaymentDetails?.gratuity?.value ? servicePaymentDetails?.gratuity?.value : 0}`}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].SUB_TOTAL}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().paymentValue}>{`$${calculateSubTotal()}`}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().paymentValue}>{`$${
                servicePaymentDetails?.tax ? servicePaymentDetails?.tax : 0
              }`}</Typography>
            </Grid>
            <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
              <Divider sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}></Divider>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseTotal}>{locales[language].GRAND_TOTAL}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().collapseTablePurchaseTotal}>{`$${calculateGrandTotal()}`}</Typography>
            </Grid>
          </Grid>
        </Collapse>
      </Paper>
    </>
  );
}

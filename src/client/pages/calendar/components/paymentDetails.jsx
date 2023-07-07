import React, { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CalendarStyles from "../calendarStyleConstants";
import {
  Box,
  Chip,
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
import { locales } from "@translations";
import WarningIcon from "@mui/icons-material/Warning";
import { useDispatch, useSelector } from "react-redux";
import ConfirmDialog from "@components/dialog/confirmDialog";
import EditIconBlue from "@assets/images/svg/edit-icon-blue.svg";
import DeleteAction from "@assets/images/svg/deleteAction.svg";
import { updateMarkAsPaid } from "../../../redux/slices/universalCalendar.slice";
import { showSnackBar } from "@redux/slices/global";

export default function PaymentDetails({ servicePaymentDetails, serviceDetails }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isMarkPopUpOpen, setIsMarkUpOpen] = useState(false);
  const [isUpdateForm, setIsUpdateForm] = useState(false);
  // const [isAdmin, setIsAdmin] = useState(false);
  const [isServicePaymentExpanded, setIsServicePaymentExpanded] = useState(false);
  const [updatedBy, setUpdatedBy] = useState("");
  const [invoiceId, setInvoiceId] = useState("");
  const isAdmin = false;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);

  const handleMarkAsDone = () => {
    setIsMarkUpOpen(true);
  };

  const { handleSubmit, control, reset } = useForm();
  const handleClickClose = () => {
    setIsMarkUpOpen(false);
  };

  const handleUpdateClose = () => {
    setIsUpdateForm(false);
  };

  const handleYesButton = () => {
    setIsMarkUpOpen(false);
    setIsUpdateForm(true);
  };

  const onChageInvoice = (event) => {
    setInvoiceId(event.target.value);
  };
  const getAddOnsRate = () => {
    return serviceDetails?.addOns?.reduce((sum, x) => sum + parseInt(x?.rate), 0);
  };

  const calculateSubTotal = () => {
    const extraDiscount = servicePaymentDetails?.extraDiscount ? servicePaymentDetails?.extraDiscount : 0;
    const subTotal =
      parseInt(serviceDetails?.rate) +
      getAddOnsRate() +
      extraDiscount +
      parseInt(servicePaymentDetails?.gratuity.value);
    return subTotal;
  };

  const calculateGrandTotal = () => {
    return calculateSubTotal() + servicePaymentDetails?.tax ? parseInt(servicePaymentDetails?.tax) : 0;
  };

  const handleExpand = () => {
    setIsServicePaymentExpanded(!isServicePaymentExpanded);
  };

  const options = ["Desk Staff", "Practner", "Others"]
  const handleSave = () => {
    setLoading(true);
    if (invoiceId && updatedBy) {
      const payLoad = {
        updatedBy,
        invoiceId
      };
      dispatch(updateMarkAsPaid(payLoad))
        .unwrap()
        .then((resp) => {
          dispatch(
            showSnackBar({
              open: true,
              message: successMessage.availabilityUpdated,
              type: "success"
            })
          );
          setLoading(false);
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
      console.log(payLoad);
    }
  };

  return (
    <>
      {/* Warning Confirm Dialog */}
      <ConfirmDialog
        open={isMarkPopUpOpen}
        onClose={handleClickClose}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        buttonAlign="center"
        onSave={handleYesButton}
        sx={{
          "& .MuiButtonBase-root-MuiIconButton-root": {
            fontSize: "5px !important",
            background: "white",
            padding: "0px !important"
          }
        }}
      >
        <Box component="div" sx={CalendarStyles().confirmDialog}>
          <Box component="div" sx={CalendarStyles().warningIconContainer}>
            <WarningIcon sx={CalendarStyles().warningIcon} />
          </Box>
          <Box component="div" sx={CalendarStyles().warningIconContainer}>
            {locales[language].ARE_YOU_SURE}
          </Box>
          <Box component="div" sx={CalendarStyles().warningText}>
            {locales[language].PAID_CONFIRM_TEXT}
          </Box>
        </Box>

      </ConfirmDialog>
      {/* Update Form Dialog */}

      <ConfirmDialog
        open={isUpdateForm}
        onClose={handleUpdateClose}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        buttonAlign="center"
        onSave={handleSave}
        sx={{
          "& .MuiButtonBase-root-MuiIconButton-root": {
            fontSize: "5px !important",
            background: "white",
            padding: "0px !important"
          }
        }}
      >
        <form>
          <Box>
            <br />
            <br />
            <Typography variant="div">
              {locales[language].DATE_TIME} - {serviceDetails?.date_and_time}
            </Typography>
            <br />
            {isAdmin ? (
              <Box>
                <Typography variant="div"> {locales[language].UPDATED_BY} - John Doe </Typography>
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
                  <InputLabel id="demo-simple-select-label">Updated By</InputLabel>
                  <Select
                    value={updatedBy}
                    label="{Updated By}"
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
                <FormControl>
                  <TextField
                    size="small"
                    placeholder={locales[language].INVOICE_ID}
                    sx={{ justifyContent: "end", width: "100%" }}
                    label={locales[language].INVOICE_ID}
                    onChange={onChageInvoice}
                    required="true"
                  />
                </FormControl>
              </Box>
            )}
          </Box>
        </form>
      </ConfirmDialog>

      <Paper variant="outlined" sx={CalendarStyles().clientPaper}>
        <Grid container spacing={2}>
          <Grid item lg={7}>
            <Typography sx={CalendarStyles().paymentSummaryText}>{locales[language].PAYMENT_SUMMARY}</Typography>
          </Grid>
          <Grid item lg={5}>
            <ExpandMoreIcon onClick={handleExpand} />
          </Grid>
        </Grid>
        <Grid container spacing={2}>
          <Grid item lg={7}>
            <Typography sx={CalendarStyles().collapseTableBody}>
              {locales[language].ORDER_ID} <span>{servicePaymentDetails?.orderId}</span>
            </Typography>
          </Grid>
          <Grid item lg={5}>
            <Button onClick={handleMarkAsDone} sx={CalendarStyles().markAsPaidButton}>
              {locales[language].MARK_AS_PAID}
            </Button>
          </Grid>
        </Grid>
        <Divider sx={{ mt: 2, mb: 2 }}></Divider>
        <Collapse in={isServicePaymentExpanded} timeout="auto" unmountOnExit>
          <Grid container spacing={2}>
            <Grid item lg={6} md={6} sx={{ pl: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseBold}>
                {servicePaymentDetails?.serviceName}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().tableBody}>{`$${serviceDetails?.rate}`}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignStart}>
              <Typography sx={CalendarStyles().collapseTableBody}>
                {serviceDetails?.addOns?.map((addOn, key) => {
                  return <div key={key}>{addOn?.name}</div>;
                })}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().collapseTableBody}>
                {serviceDetails?.addOns?.map((addOn, key) => {
                  return <div key={key}>{`$${addOn?.rate}`}</div>;
                })}
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ mt: 2, mb: 2 }}></Divider>
          <Grid container spacing={2}>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>
                {locales[language].EXTRA_DISCOUNT}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().tableBody}>
                {`$${servicePaymentDetails?.extraDiscount ? servicePaymentDetails?.extraDiscount : 0}`}
              </Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().gratuityText}>{locales[language].GRATUITY}</Typography>
              <img src={EditIconBlue} style={CalendarStyles().editIcon} />
              <img src={DeleteAction} style={CalendarStyles().editIcon} />
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography
                sx={CalendarStyles().tableBody}
              >{`(${servicePaymentDetails?.gratuity?.percentage}%) $${servicePaymentDetails?.gratuity?.value}`}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].SUB_TOTAL}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().tableBody}>{`$${calculateSubTotal()}`}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
              <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
            </Grid>
            <Grid item lg={6} md={6} sx={CalendarStyles().gridAlignEnd}>
              <Typography sx={CalendarStyles().tableBody}>{`$${servicePaymentDetails?.tax}`}</Typography>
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

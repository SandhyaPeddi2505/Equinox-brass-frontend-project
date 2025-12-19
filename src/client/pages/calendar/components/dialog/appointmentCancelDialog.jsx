import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Checkbox
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { TIME_FORMAT, errorMessage } from "@config/app-config";
import React, { useEffect, useState } from "react";
import _, { first as _first, isEmpty } from "lodash";
import { useDispatch, useSelector } from "react-redux";

import Alert from "@mui/material/Alert";
import Backdrop from "@components/loader";
import { Close } from "@mui/icons-material";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import cancelAppointmentIcon from "@assets/images/svg/exclaimation-icon.svg";
import { cancelEvent } from "@redux/slices/universalCalendar.slice";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { getFullServiceName, isLessThanMinutes } from "@utils/appointment";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";

const AppointmentCancelDialog = ({ open, onClose, setAppointmentSuccess, cancellationReasons, appointmentDetails }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  const currentUserId = navigations?.data?.userId;
  const [isLoading, setIsLoading] = useState(false);
  const { language } = globalReducer;
  const { control, handleSubmit } = useForm({ mode: "onChange" });
  const [formData, setFormData] = useState({ reason: "", notes: "" });
  const [disableSubmit, setDisableSubmit] = useState(true);
  const customerData = appointmentDetails?.customer;
  const targetDate = _first(customerData?.serviceDetail?.practitioner?.timeSlots)?.start; // date props
  const lessThan24Reasons = cancellationReasons?.filter((x) => x.reasonVisibility.toUpperCase() === "<24");
  const greaterThan24Reasons = cancellationReasons?.filter((x) => x.reasonVisibility.toUpperCase() === ">24");
  const [isLessThan24Check, setIsLessThan24Check] = useState(isLessThanMinutes(targetDate));
  const isLessThan24 = isLessThanMinutes(targetDate);
  const isRecurringAppointment = appointmentDetails?.recurringType;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const onSubmit = (data) => {
    const isRecurring = data.appointment === "recurring";

    const newReqPayload = {
      applyToSeries: isRecurring,
      cancellationReasonId: data?.cancelReason?.id,
      notes: data?.notes,
      clientIds: [customerData?.customerId],
      cancelledBy: currentUserId,
      eligibleForPenalty: isLessThan24Check,
      shopperReference: appointmentDetails?.shopperReference || null
    };
    const eventInstanceId = appointmentDetails?.appointmentId; // appointmentID
    const payload = {
      newReqPayload,
      eventInstanceId
    };
    setIsLoading(true);
    dispatch(cancelEvent(payload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        setAppointmentSuccess(true);
        onClose();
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

  useEffect(() => {
    if (!isLessThan24 && !isEmpty(formData.reason)) {
      setDisableSubmit(false);
    } else if (!isEmpty(formData.notes) && !isEmpty(formData.reason)) {
      setDisableSubmit(false);
    } else {
      setDisableSubmit(true);
    }
  }, [formData]);

  const mapDataWithOtherAtEnd = (data) => {
    const otherItems = data.filter((item) => item.reasonDescription === "Other");
    const nonOtherItems = data.filter((item) => item.reasonDescription !== "Other");
    const combineData = [...nonOtherItems, ...otherItems];
    return combineData;
  };

  return (
    <>
      {isLoading ? (
        <Backdrop open={isLoading} />
      ) : (
        <Dialog
          disableEscapeKeyDown
          open={open}
          onClose={onClose}
          fullWidth
          maxWidth="xs"
          PaperProps={DialogStyles().dialogBoxPaperProps}
        >
          <DialogContent sx={DialogStyles().appointmentDialogContent}>
            <Box sx={DialogStyles().appointmentBox}>
              <Box>
                <Box sx={DialogStyles().appointmentDialogWrapper}>
                  <DialogTitle id="customized-dialog-title"></DialogTitle>
                  <Close sx={DialogStyles().appointmentCloseBtn} onClick={onClose}></Close>
                </Box>
                <Box sx={DialogStyles().appointmentTypographyWrapper}>
                  <img src={cancelAppointmentIcon} height="50" />
                  <Typography sx={DialogStyles().appointmentDoneTypography}>
                    {locales[language].CANCEL_APPOINTMENT}
                  </Typography>
                  <Typography sx={DialogStyles().appointmentnameTypography}>
                    {customerData?.firstname} {customerData?.lastname}
                  </Typography>
                  {/* Need to check it after appointments are available */}
                  <Typography sx={DialogStyles().appointmentClientName}>
                    {moment(appointmentDetails?.appointmentDate).format(dateFormat)} |{" "}
                    {moment(_first(customerData?.serviceDetail?.practitioner?.timeSlots)?.start).format(
                      TIME_FORMAT.TIME
                    ) + " - "}
                    {moment(_first(customerData?.serviceDetail?.practitioner?.timeSlots)?.end).format(TIME_FORMAT.TIME)}
                  </Typography>
                  <Typography>
                    {getFullServiceName({
                      parentServiceName: appointmentDetails?.parentServiceName,
                      name: customerData?.serviceDetail?.name
                    })}
                  </Typography>
                  <Typography sx={DialogStyles().appointmentDataboxTypography}>
                    {customerData?.serviceDetail?.addons && customerData?.serviceDetail?.addons?.length > 0
                      ? locales[language].ADDONS.toUpperCase() +
                        ":" +
                        customerData?.serviceDetail?.addons?.map((item) => item.name)
                      : ""}
                  </Typography>
                </Box>
                <Divider></Divider>
                {isLessThan24 && (
                  <Box sx={DialogStyles().appointmentAlertWrapper}>
                    <Alert severity="error">{locales[language].CANCELLATION_WARNING}</Alert>
                  </Box>
                )}
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Check for whether an appointment is recurred or not */}
                  {isRecurringAppointment ? (
                    <FormControl fullWidth>
                      <Controller
                        name="appointment"
                        control={control}
                        defaultValue="notRecurring"
                        render={({ field }) => (
                          <RadioGroup aria-labelledby="demo-radio-buttons-group-label" {...field}>
                            <FormControlLabel
                              sx={DialogStyles().radioLabel}
                              value="notRecurring"
                              control={<Radio sx={DialogStyles().checkBoxStyle} />}
                              label={locales[language].CANCEL_CURRENT}
                            />
                            <FormControlLabel
                              sx={DialogStyles().radioLabel}
                              value="recurring"
                              control={<Radio sx={DialogStyles().checkBoxStyle} />}
                              label={locales[language].CANCEL_RECURRING}
                            />
                          </RadioGroup>
                        )}
                      />
                    </FormControl>
                  ) : (
                    " "
                  )}

                  <Box sx={DialogStyles().staffNameContainer}>
                    <Typography variant="div">
                      {" "}
                      {locales[language].STAFF_NAME} - {getCachedUser().name}{" "}
                    </Typography>
                  </Box>
                  <Box>
                    <Controller
                      name="cancelReason"
                      control={control}
                      rules={{
                        required: errorMessage.Required
                      }}
                      render={({ field, fieldState: { error } }) => (
                        <>
                          <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label">{locales[language].CANCEL_REASON}</InputLabel>
                            <Select
                              label={locales[language].CANCEL_REASON}
                              fullWidth
                              {...field}
                              error={error}
                              helperText={error ? error.message : null}
                              onChange={(e) => {
                                field.onChange(e);
                                setFormData({ ...formData, reason: e?.target?.value?.reasonDescription });
                              }}
                            >
                              <MenuItem>{locales[language].SELECT_REASON}</MenuItem>
                              {isLessThan24
                                ? mapDataWithOtherAtEnd(lessThan24Reasons)?.map((option, key) => {
                                    return (
                                      <MenuItem key={key} value={option}>
                                        {option?.reasonDescription}
                                      </MenuItem>
                                    );
                                  })
                                : mapDataWithOtherAtEnd(greaterThan24Reasons)?.map((option, key) => {
                                    return (
                                      <MenuItem key={key} value={option}>
                                        {option?.reasonDescription}
                                      </MenuItem>
                                    );
                                  })}
                            </Select>
                          </FormControl>
                        </>
                      )}
                    />
                  </Box>
                  <Controller
                    name="notes"
                    control={control}
                    rules={
                      isLessThan24
                        ? {
                            required: errorMessage.Required,
                            maxLength: { value: 500, message: errorMessage.maxLength }
                          }
                        : {
                            maxLength: { value: 500, message: errorMessage.maxLength }
                          }
                    }
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <TextField
                          multiline
                          maxRows={5}
                          sx={DialogStyles().commentTextBox}
                          id="reason"
                          name="reason"
                          label={locales[language].NOTES}
                          variant="outlined"
                          placeholder={locales[language].NOTES}
                          fullWidth
                          {...field}
                          inputProps={{ maxLength: 500 }}
                          error={error}
                          helperText={error ? error.message : null}
                          onChange={(e) => {
                            field.onChange(e);
                            setFormData({ ...formData, notes: e.target.value });
                          }}
                        />
                      </>
                    )}
                  />
                  {isLessThan24 && (
                    <>
                      <Box sx={DialogStyles().penaltyCancelText}>
                        <Typography>
                          <Checkbox
                            checked={isLessThan24Check}
                            onChange={(event) => {
                              setIsLessThan24Check(!isLessThan24Check);
                            }}
                          />
                          {locales[language].PENALTY_CANCEL_TEXT}
                        </Typography>
                      </Box>
                    </>
                  )}
                  <Button
                    type="submit"
                    autoFocus
                    disabled={disableSubmit}
                    sx={
                      disableSubmit ? DialogStyles().disableappointmentCancelBtn : DialogStyles().appointmentCancelBtn
                    }
                  >
                    {locales[language].CANCEL_APPOINTMENT}
                  </Button>
                </form>
              </Box>
            </Box>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default AppointmentCancelDialog;

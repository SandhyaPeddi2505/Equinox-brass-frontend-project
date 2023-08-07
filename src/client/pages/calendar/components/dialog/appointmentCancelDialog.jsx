import React, { useEffect, useState } from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Typography, Divider, TextField } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector, useDispatch } from "react-redux";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import cancelAppointmentIcon from "@assets/images/svg/exclaimation-icon.svg";
import { useForm, Controller } from "react-hook-form";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import Alert from "@mui/material/Alert";
import moment from "moment";
import { DATE_CONFIG, TIME_FORMAT, errorMessage } from "@config/app-config";
import _ from "lodash";
import { getCachedUser } from "@config/msal-auth";

import { cancelEvent } from "@redux/slices/universalCalendar.slice";
import { getCancelReasons } from "../../../../redux/slices/universalCalendar.slice";

const AppointmentCancelDialog = ({ open, onClose, customerData, setAppointmentSuccess }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const [response, setResponse] = useState({});
  const [reason, setReason] = useState("");
  // handling penalty
  const targetDate = customerData?.serviceDetails?.date_and_time; // date props
  const { language } = globalReducer;
  const { control, handleSubmit } = useForm();
  const eventCancelledBy = getCachedUser();

  const isWithin24Hours = (dateString) => {
    const currentDate = new Date();
    const targetDate = new Date(dateString);
    // Calculate the difference in milliseconds between the current date and the target date
    const differenceInMilliseconds = currentDate - targetDate;
    // Calculate the number of milliseconds in 24 hours
    const millisecondsIn24Hours = 24 * 60 * 60 * 1000;
    // Check if the difference is less than 24 hours
    const isWithin24Hours = differenceInMilliseconds >= 0 && differenceInMilliseconds < millisecondsIn24Hours;
    return isWithin24Hours;
  };

  // Get Cancellation Reasons

  useEffect(() => {
    dispatch(getCancelReasons())
      .unwrap()
      .then((res) => {
        console.log("Cancellation Reasons----", res);
      })
      .catch(() => {});
  }, []);

  const isDateCrossed = isWithin24Hours(targetDate);
  console.log(isDateCrossed, "IsDate Crossed ");
  const onSubmit = (data) => {
    const isRecurring = data.appointment === "recurring";
    const requestPaylaod = {
      eventInstanceId: customerData?.id,
      clientId: customerData?.customerId,
      cancelledBy: eventCancelledBy?.username?.toLowerCase(),
      cancellationReason: data.reason,
      isRecurring
    };

    // get form data from data
    dispatch(cancelEvent(requestPaylaod))
      .unwrap()
      .then((resp) => {
        setResponse(resp);
        setAppointmentSuccess(true);
        onClose();
      });
  };
  return (
    <>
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
                  {customerData?.clientFirstName} {customerData?.clientLastName}
                </Typography>
                {/* Need to check it after appointments are available */}
                <Typography sx={DialogStyles().appointmentClientName}> 
                  {moment(customerData?.date).format(`${DATE_CONFIG.DATE_FORMAT} `)} |{" "}
                  {moment(customerData?.timeSlot?.startTime).format(TIME_FORMAT.TIME)}- 
                  {moment(customerData?.timeSlot?.endTime).format(TIME_FORMAT.TIME)} 
                </Typography>
                <Typography sx={DialogStyles().appointmentDataboxTypography}>
                  {_.get(customerData, "services[0].name")} {_.get(customerData, "services[0].serviceType")}{" "}
                  {_.get(customerData, "services[0].addOn[0].name")}
                </Typography>
              </Box>
              <Divider></Divider>
              <Box sx={DialogStyles().appointmentAlertWrapper}>
                <Alert severity="error">{locales[language].CANCELLATION_WARNING}</Alert>
              </Box>
              <form onSubmit={handleSubmit(onSubmit)}>
                {customerData?.isRecurring ? (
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
                <Controller
                  name="reason"
                  control={control}
                  rules={{
                    required: errorMessage.Required
                  }}
                  onChange={(e) => setReason(e.target.value)}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <TextField
                        multiline
                        maxRows={5}
                        sx={DialogStyles().commentTextBox}
                        id="reason"
                        name="reason"
                        label={locales[language].COMMENTS}
                        variant="outlined"
                        placeholder={locales[language].CANCELLATION_REASON}
                        fullWidth
                        {...field}
                        error={error}
                        helperText={error ? error.message : null}
                        onChange={(e) => {
                          field.onChange(e);
                        }}
                      />
                    </>
                  )}
                />
                <Button
                  type="submit"
                  autoFocus
                  sx={DialogStyles().appointmentCancelBtn}
                >
                  {locales[language].CANCEL_APPOINTMENT}
                </Button>
              </form>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AppointmentCancelDialog;

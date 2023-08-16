import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
  Divider,
  TextField,
  Select,
  InputLabel,
  MenuItem
} from "@mui/material";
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
import _, { first as _first } from "lodash";
import { getCachedUser } from "@config/msal-auth";
import { convertDateToUTC } from "@utils/date";
import { cancelEvent } from "@redux/slices/universalCalendar.slice";

const AppointmentCancelDialog = ({ open, onClose, customerData, setAppointmentSuccess, cancellationReasons }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  const currentUserId = navigations?.data?.userId;
  const [staffName, setStaffName] = useState("");
  const [cancelReason, setCancelReason] = useState("");
  // handling penalty
  const targetDate = customerData?.start; // date props
  const { language } = globalReducer;
  const { control, handleSubmit } = useForm();

  const lessThan24Reasons = cancellationReasons?.filter((x) => x.reasonVisibility.toUpperCase() === "< 24");
  const greaterThan24Reasons = cancellationReasons?.filter((x) => x.reasonVisibility.toUpperCase() === "> 24");
  const isLessThan24Hours = (dateString) => {
    const currentDate = new Date();
    const difference = currentDate.getTime() - new Date(dateString).getTime();
    const hoursInMilliSeconds = 1000 * 60 * 60 * 24; // milliseconds * seconds * minutes
    if (Math.abs(difference) < hoursInMilliSeconds) {
      return true;
    } else {
      return false;
    }
  };
  const isLessThan24 = isLessThan24Hours(targetDate);
  const getUserName = () => {
    return getCachedUser().username;
  };

  const onSubmit = (data) => {
    const isRecurring = data.appointment === "recurring";

    const newReqPayload = {
      applyToSeries: isRecurring,
      cancellationReasonId: data?.cancelReason?.id,
      notes: data?.notes,
      clientIds: [customerData?.customerId],
      cancelledBy: currentUserId,
      eligibleForPenalty: isLessThan24
    };
    const eventInstanceId = customerData?.id;
    const payload = {
      newReqPayload,
      eventInstanceId
    };
    dispatch(cancelEvent(payload))
      .unwrap()
      .then((resp) => {
        // setResponse(resp);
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
                {/* Check for whether an appointment is recurred or not */}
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

                <Box>
                  <Typography variant="div">
                    {" "}
                    {locales[language].STAFF_NAME} - {getCachedUser().name}{" "}
                  </Typography>
                  <br />
                  <br />
                </Box>
                {/* Check for whether an appointment is scheduled for lessthan 24hours or not */}
                {isLessThan24 ? (
                  <Box>
                    <Controller
                      name="cancelReason"
                      control={control}
                      rules={{
                        required: errorMessage.Required
                      }}
                      onChange={(e) => {
                        setCancelReason(e.target.value);
                      }}
                      render={({ field, fieldState: { error } }) => (
                        <>
                          <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label">{locales[language].CANCEL_REASON}</InputLabel>
                            <Select
                              value={cancelReason}
                              label="{locales[language].CANCEL_REASON}"
                              fullWidth
                              {...field}
                              error={error}
                              helperText={error ? error.message : null}
                            >
                              {lessThan24Reasons?.map((option, key) => {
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
                ) : (
                  <Controller
                    name="cancelReason"
                    control={control}
                    rules={{
                      required: errorMessage.Required
                    }}
                    onChange={(e) => {
                      setCancelReason(e.target.value);
                    }}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <Box>
                          <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label">{locales[language].CANCEL_REASON}</InputLabel>
                            <Select
                              value={cancelReason}
                              label="{locales[language].CANCEL_REASON}"
                              onChange={(e) => {
                                setCancelReason(e.target.value);
                              }}
                              fullWidth
                              defaultValue={_first(greaterThan24Reasons)}
                            >
                              {greaterThan24Reasons?.map((option, key) => {
                                return (
                                  <MenuItem key={key} value={option}>
                                    {option?.reasonDescription}
                                  </MenuItem>
                                );
                              })}
                            </Select>
                          </FormControl>
                        </Box>
                      </>
                    )}
                  />
                )}
                <Controller
                  name="notes"
                  control={control}
                  rules={{
                    required: errorMessage.Required
                  }}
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
                        error={error}
                        helperText={error ? error.message : null}
                        onChange={(e) => {
                          field.onChange(e);
                        }}
                      />
                    </>
                  )}
                />
                <Button type="submit" autoFocus sx={DialogStyles().appointmentCancelBtn}>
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

import React, { useEffect, useState } from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Typography, Divider, TextField } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector, useDispatch } from "react-redux";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import cancelAppointmentIcon from "@assets/images/svg/exclaimation-icon.svg";
import { useTheme } from "@mui/material/styles";
import { useForm, Controller } from "react-hook-form";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Alert from "@mui/material/Alert";

import { getEventDetails } from "@redux/slices/universalCalendar.slice";

const AppointmentCancelDialog = ({ open, onClose, data, setAppointmentSuccess }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const [appointmentDetails, setAppointmentDetails] = useState([]);
  // handling penalty
  const targetDate = "2023-07-06T20:57:00"; // date props
  const [isCrossed, setIsCrossed] = useState(isDateCrossed(targetDate));

  const { language } = globalReducer;
  const theme = useTheme();
  const { control, handleSubmit } = useForm();

  function isDateCrossed(dateString) {
    const currentDate = new Date();
    const targetDate = new Date(dateString);
    return currentDate > targetDate;
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setIsCrossed(isDateCrossed(targetDate));
    }, 1000); // Update every second

    return () => {
      clearInterval(interval);
    };
  }, [targetDate]);

  const onSubmit = (data) => {
    console.log(data);
    setAppointmentSuccess(true);
  };

  useEffect(() => {
    return () => {
      dispatch(getEventDetails())
        .unwrap()
        .then((resp) => {
          setAppointmentDetails(resp?.customer);
        });
    };
  }, []);
  return (
    <>
      <Dialog
        disableEscapeKeyDown
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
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
                  {appointmentDetails?.firstname} {appointmentDetails?.lastname}
                </Typography>
                <Typography sx={DialogStyles().appointmentClientName}>
                  {appointmentDetails?.serviceDetails?.date_and_time}
                </Typography>
                <Typography sx={DialogStyles().appointmentDataboxTypography}>
                  {appointmentDetails?.serviceDetails?.serviceName}
                </Typography>
              </Box>
              <Divider sx={DialogStyles().appointmentDivider}></Divider>
              <Box sx={DialogStyles().appointmentAlertWrapper}>
                <Alert severity="error">{locales[language].CANCELLATION_WARNING}</Alert>
              </Box>
              <form onSubmit={handleSubmit(onSubmit)} style={{ margin: "24px" }}>
                <FormControl fullWidth>
                  <Controller
                    name="appointment"
                    control={control}
                    defaultValue="female"
                    render={({ field }) => (
                      <RadioGroup aria-labelledby="demo-radio-buttons-group-label" {...field}>
                        <FormControlLabel
                          sx={DialogStyles().radioLabel}
                          value="female"
                          control={<Radio sx={DialogStyles().checkBoxStyle} />}
                          label="Cancel current appointment"
                        />
                        <FormControlLabel
                          sx={DialogStyles().radioLabel}
                          value="male"
                          control={<Radio sx={DialogStyles().checkBoxStyle} />}
                          label="Cancel the entire recurring appointment"
                        />
                      </RadioGroup>
                    )}
                  />
                </FormControl>
                <TextField
                  sx={DialogStyles().commentTextBox}
                  maxRows={5}
                  multiline
                  fullWidth
                  id="outlined-basic"
                  label="Comments"
                  variant="outlined"
                  placeholder="Reason for cancelling the appointment..."
                />
                <Button
                  type="submit"
                  autoFocus
                  onClick={() => {
                    onClose();
                  }}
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

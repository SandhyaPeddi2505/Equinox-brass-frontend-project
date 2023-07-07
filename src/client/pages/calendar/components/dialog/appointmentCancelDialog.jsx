import React, { useEffect, useState } from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { useTheme } from "@mui/material/styles";
import { useForm, Controller } from "react-hook-form";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Alert from '@mui/material/Alert';

const AppointmentCancelDialog = ({ open, onClose, data, setAppointmentSuccess }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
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
  console.log(!isCrossed, "under 24 hrs from given time");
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
                {/* <img src={successDialogIcon} height="150" /> */}
                <Typography sx={DialogStyles().appointmentDoneTypography}>Cancel Appointment</Typography>
                <Typography sx={DialogStyles().appointmentDoneTypography}>Allean Brewer</Typography>
                <Typography sx={DialogStyles().appointmentClientName}>Date | Time</Typography>
                <Typography sx={DialogStyles().appointmentDataboxTypography}>Service to take</Typography>
              </Box>
              <hr />
              <Box sx={DialogStyles().appointmentTypographyWrapper}>
              <Alert severity="error">This is a warning alert — check it out!</Alert>
              </Box>
              <form onSubmit={handleSubmit(onSubmit)}>
                <FormControl>
                  <Controller
                    name="appointment"
                    control={control}
                    defaultValue="female"
                    render={({ field }) => (
                      <RadioGroup aria-labelledby="demo-radio-buttons-group-label" {...field}>
                        <FormControlLabel value="female" control={<Radio />} label="Cancel current appointment" />
                        <FormControlLabel
                          value="male"
                          control={<Radio />}
                          label="Cancel the entire recurring appointment"
                        />
                      </RadioGroup>
                    )}
                  />
                </FormControl>
                {/* <button type="submit">Submit</button> */}
                <Button
                  type="submit"
                  autoFocus
                  onClick={() => {
                    onClose();
                  }}
                  sx={DialogStyles().appointmentDoneBtn}
                >
                  Cancel Appointment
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

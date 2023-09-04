import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import successDialogIcon from "@assets/images/svg/success-tick-icon.svg";
import { getYearMonthDateFormat } from "@utils/date";
import { appointment as APPOINTMENT_PATH } from "@routes/routePaths";

const AppointmentSuccessDialog = ({ open, onClose, appointmentDate, showMyCalendar, calendarView }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigate = useNavigate();
  return (
    <>
      <Dialog
        disableEscapeKeyDown
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="xs"
        PaperProps={DialogStyles().dialogSuccessBoxPaperProps}
      >
        <DialogContent sx={DialogStyles().appointmentDialogContent}>
          <Box sx={DialogStyles().appointmentBox}>
            <Box>
              <Box sx={DialogStyles().appointmentDialogWrapper}>
                <DialogTitle id="customized-dialog-title"></DialogTitle>
                <Close sx={DialogStyles().appointmentCloseBtn} onClick={onClose}></Close>
              </Box>

              <Box sx={DialogStyles().appointmentTypographyWrapper}>
                <img src={successDialogIcon} height="50" />
                <Typography sx={DialogStyles().appointmentDoneTypography}>{locales[language].SUCCESS}</Typography>
                <Typography sx={DialogStyles().appointmentSuccessSubtitle}>
                  {locales[language].CANCELLED_APPOINTMENT}
                </Typography>
                {/* <Typography sx={DialogStyles().appointmentSuccessData}>{locales[language].REFUND_TEXT}</Typography> */}
              </Box>

              <Button
                autoFocus
                sx={DialogStyles().appointmentDoneBtn}
                onClick={() => {
                  onClose();
                  const selectedDate = getYearMonthDateFormat(appointmentDate);
                  navigate(APPOINTMENT_PATH, { state: { selectedDate, showMyCalendar, calendarView } });
                }}
              >
                {locales[language].OKAY}
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AppointmentSuccessDialog;

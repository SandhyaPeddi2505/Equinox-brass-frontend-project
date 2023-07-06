import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { useTheme } from "@mui/material/styles";
import moment from "moment";
import { TIME_FORMAT, DATE_CONFIG } from "@config/app-config";

const AppointmentSuccessDialog = ({ open, onClose, data }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const theme = useTheme();
  return (
    <>
      <Dialog
        disableEscapeKeyDown
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="xs"
        PaperProps={AppointmentStyles().dialogBoxPaperProps}
      >
        <DialogContent sx={AppointmentStyles().appointmentDialogContent}>
          <Box sx={AppointmentStyles().appointmentBox}>
            <Box>
              <Box sx={AppointmentStyles().appointmentDialogWrapper}>
                <DialogTitle id="customized-dialog-title"></DialogTitle>
                <Close sx={AppointmentStyles().appointmentCloseBtn} onClick={onClose}></Close>
              </Box>

              <Box sx={AppointmentStyles().appointmentTypographyWrapper}>
                <img src={successDialogIcon} height="150" />
                <Typography sx={AppointmentStyles().appointmentDoneTypography}>Success</Typography>
                <Typography sx={AppointmentStyles().appointmentContentTypography}>
                  Your appointment has been cancelled
                </Typography>
                <Typography sx={AppointmentStyles().appointmentClientName}>
                  We will promptly initiate the refund process for your payment. You can expect refund within 3 to 4 working days.
                </Typography>
              </Box>

              <Button autoFocus onClick={onClose} sx={AppointmentStyles().appointmentDoneBtn}>
              Okay
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AppointmentSuccessDialog;

import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";

import { locales } from "@translations";
import { useSelector } from "react-redux";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import successDialogIcon from "@assets/images/svg/success-tick-icon.svg";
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
                <Typography sx={DialogStyles().appointmentDoneTypography}>Success</Typography>
                <Typography sx={DialogStyles().appointmentSuccessSubtitle}>
                  Your appointment has been cancelled
                </Typography>
                <Typography sx={DialogStyles().appointmentSuccessData}>
                  We will promptly initiate the refund process for your payment. You can expect refund within 3 to 4
                  working days.
                </Typography>
              </Box>

              <Button autoFocus onClick={onClose} sx={DialogStyles().appointmentDoneBtn}>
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

import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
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
        maxWidth="sm"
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
                <Typography sx={AppointmentStyles().appointmentDoneTypography}>{locales[language].DONE}!</Typography>
                <Typography sx={AppointmentStyles().appointmentContentTypography}>
                  {locales[language].CONFIRM_APPOINTMENT}
                </Typography>
              </Box>

              <Box sx={AppointmentStyles().appointmentDataBox}>
                <Typography sx={AppointmentStyles().appointmentClientName}>
                  {data.clientFirstName} {data.clientLastName}
                </Typography>
                <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                  {moment(data.startTime).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
                  {moment(data.startTime).format(TIME_FORMAT.TIME)} - {moment(data.endTime).format(TIME_FORMAT.TIME)}
                </Typography>
                <Typography sx={AppointmentStyles().appointmentDataboxTypography}>{data.eventTypeName}</Typography>
                <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                  {locales[language].PRACTITIONERS} : {data.practitionerFirstName} {data.practitionerLastName}
                </Typography>
              </Box>
              <Button autoFocus onClick={onClose} sx={AppointmentStyles().appointmentDoneBtn}>
                {locales[language].DONE}
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AppointmentSuccessDialog;

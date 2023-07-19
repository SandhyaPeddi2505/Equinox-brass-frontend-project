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
import { useNavigate } from "react-router-dom";
import { getYearMonthDateFormat } from "@utils/date";

const SuccessPopUp = ({ open, onClose, successData, isRescheduling }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigate = useNavigate();
  //to handle navigation
  const handleClose = () => {
    onClose();
    if (isRescheduling && successData?.length) {
      const selectedDate = getYearMonthDateFormat(successData[0]?.startTime);
      if (selectedDate) {
        navigate(`/appointment`, { state: { selectedDate } });
      }
    }
  };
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
                {successData?.length
                  ? successData.map((eachResponse) => {
                      return (
                        <>
                          <Typography sx={AppointmentStyles().appointmentClientName}>
                            {eachResponse.clientFirstName} {eachResponse.clientLastName}
                          </Typography>
                          <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                            {moment(eachResponse.startTime).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
                            {moment(eachResponse.startTime).format(TIME_FORMAT.TIME)} -{" "}
                            {moment(eachResponse.endTime).format(TIME_FORMAT.TIME)}
                          </Typography>
                          <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                            {eachResponse.eventTypeName}
                          </Typography>
                          <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                            {locales[language].PRACTITIONERS} : {eachResponse.practitionerFirstName}{" "}
                            {eachResponse.practitionerLastName}
                          </Typography>
                        </>
                      );
                    })
                  : ""}
              </Box>
              <Button autoFocus onClick={handleClose} sx={AppointmentStyles().appointmentDoneBtn}>
                {locales[language].DONE}
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SuccessPopUp;

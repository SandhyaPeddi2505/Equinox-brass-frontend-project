import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Grid, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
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
                {successData?.length ? (
                  <Typography sx={AppointmentStyles().appointmentClientName}>
                    {successData[0]?.clientFirstName} {successData[0]?.clientLastName}
                  </Typography>
                ) : (
                  ""
                )}
                <Grid container sx={{ justifyContent: "center" }}>
                  {successData?.length
                    ? successData.map((eachResponse) => {
                        return (
                          <Grid item lg={6} md={6} key={eachResponse.bookigID} sx={{ padding: "0 20px" }}>
                            <>
                              <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                                {moment(eachResponse.startTime).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
                                {moment(eachResponse.startTime).format(TIME_FORMAT.TIME)} -{" "}
                                {moment(eachResponse.endTime).format(TIME_FORMAT.TIME)}
                              </Typography>
                              <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                                {eachResponse.eventTypeName}{" "}
                                {`(${eachResponse.recurringDates ? locales[language].RECURRING_EVENT : ""})`}
                              </Typography>
                              <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                                {locales[language].PRACTITIONERS} : {eachResponse.practitionerFirstName}{" "}
                                {eachResponse.practitionerLastName} {`(${eachResponse.eventTypeName})`}
                              </Typography>
                            </>
                          </Grid>
                        );
                      })
                    : ""}
                </Grid>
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

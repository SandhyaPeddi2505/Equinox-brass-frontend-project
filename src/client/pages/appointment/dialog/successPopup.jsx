import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Divider, Grid, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import moment from "moment";
import { TIME_FORMAT, DATE_CONFIG } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import { getYearMonthDateFormat } from "@utils/date";
import { first as _first } from "lodash";
import { appointment as APPOINTMENT_PATH } from "@routes/routePaths";
import { getFullServiceName } from "@utils/appointment";

const SuccessPopUp = ({ open, onClose, successData, isRescheduling }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigate = useNavigate();
  //to handle navigation
  const handleClose = () => {
    onClose();
    if (isRescheduling && successData?.length) {
      const selectedDate = getYearMonthDateFormat(_first(successData)?.startTime);
      if (selectedDate) {
        navigate(APPOINTMENT_PATH, { state: { selectedDate } });
      }
    }
  };
  const joinEventTypesWithAddons = (service) => {
    const serviceData = { ...service, name: service.eventTypeName };
    let serviceName = getFullServiceName(serviceData);
    if (service?.addOns?.length) {
      service.addOns.forEach((eachAddon) => {
        serviceName = serviceName + ` + ${locales[language].ADD_ON} ${eachAddon.name}`;
      });
    }
    return serviceName;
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
                    {_first(_first(successData)?.clients)?.firstName} {_first(_first(successData)?.clients)?.lastName}
                  </Typography>
                ) : (
                  ""
                )}
                <Grid container sx={{ justifyContent: "center" }}>
                  {successData?.length
                    ? successData.map((eachResponse, index) => {
                        return (
                          <Grid item lg={12} md={12} key={eachResponse.bookigID} sx={{ padding: "0 20px" }}>
                            <>
                              <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                                {moment(eachResponse.startTime).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
                                {moment(eachResponse.startTime).format(TIME_FORMAT.TIME)} -{" "}
                                {moment(eachResponse.endTime).format(TIME_FORMAT.TIME)}
                              </Typography>
                              <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                                {joinEventTypesWithAddons(eachResponse)}{" "}
                                {eachResponse.eventSeriesId ? `(${locales[language].RECURRING_EVENT})` : ""}
                              </Typography>
                              <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                                {locales[language].PRACTITIONERS} : {eachResponse.practitionerFirstName}{" "}
                              </Typography>
                              {index + 1 < successData?.length && (
                                <Divider variant="middle" light={false} sx={{ marginBottom: "20px" }} />
                              )}
                            </>
                          </Grid>
                        );
                      })
                    : ""}
                </Grid>
              </Box>
              <Button onClick={handleClose} sx={AppointmentStyles().appointmentDoneBtn}>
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

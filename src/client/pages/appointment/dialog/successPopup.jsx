import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Divider, Grid, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import { first as _first, get as _get, isEmpty } from "lodash";
import { appointment as APPOINTMENT_PATH } from "@routes/routePaths";
import { getFullServiceName, renderSlot } from "@utils/appointment";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";

import PropTypes from "prop-types";
const SuccessPopUp = ({
  open,
  onClose,
  successData,
  isRescheduling,
  fetchCalendarEvents,
  addEventWithTooltip,
  showMyCalendar,
  calendarView
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigate = useNavigate();
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format2;
  // to handle navigation
  const handleClose = () => {
    onClose();
    const selectedDate = moment(_first(successData.services)?.appointmentDate).format(DATE_CONFIG.YEAR_DATE_FORMAT);
    if (isRescheduling && !isEmpty(successData)) {
      if (selectedDate) {
        navigate(APPOINTMENT_PATH, { state: { selectedDate, showMyCalendar, calendarView } });
      }
    } else if (addEventWithTooltip) {
      fetchCalendarEvents(selectedDate);
    }
  };
  const joinEventTypesWithAddons = (service) => {
    let serviceName = getFullServiceName(service);
    if (service?.addOns?.length) {
      service.addOns.forEach((eachAddon) => {
        serviceName = serviceName + ` + ${locales[language].ADD_ON} ${eachAddon.name}`;
      });
    }
    return serviceName;
  };
  return (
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
              {!isEmpty(successData) ? (
                <Typography sx={AppointmentStyles().appointmentClientName}>
                  {_get(successData, "customerDetails.firstName")} {_get(successData, "customerDetails.lastName")}
                </Typography>
              ) : (
                ""
              )}
              <Grid container sx={{ justifyContent: "center" }}>
                {!isEmpty(successData) && successData?.services?.length
                  ? successData.services.map((eachResponse, index) => {
                      return (
                        <Grid item lg={12} md={12} key={eachResponse.id} sx={{ padding: "0 20px" }}>
                          <>
                            <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                              {moment(eachResponse.appointmentDate).format(dateFormat)} |{" "}
                              {renderSlot(eachResponse.startTime)} - {renderSlot(eachResponse.endTime)}
                            </Typography>
                            <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                              {joinEventTypesWithAddons(eachResponse)}{" "}
                              {eachResponse.isReccuring ? `(${locales[language].RECURRING_EVENT})` : ""}
                            </Typography>
                            <Typography sx={AppointmentStyles().appointmentDataboxTypography}>
                              {locales[language].PRACTITIONERS} : {eachResponse.practitionerName}{" "}
                            </Typography>
                            {index + 1 < successData.services.length && (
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
  );
};
SuccessPopUp.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  successData: PropTypes.object.isRequired,
  isRescheduling: PropTypes.bool,
  fetchCalendarEvents: PropTypes.func,
  addEventWithTooltip: PropTypes.bool,
  showMyCalendar: PropTypes.bool,
  calendarView: PropTypes.string
};
export default SuccessPopUp;

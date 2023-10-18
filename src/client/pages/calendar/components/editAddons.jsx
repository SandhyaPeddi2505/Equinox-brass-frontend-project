import React from "react";
import { Box, Button, Dialog, DialogContent, DialogTitle, Divider, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { locales } from "@translations";
import RescheduleStyles from "@pages/appointment/dialog/rescheduleAppointment/RescheduleStyles";
import { useSelector } from "react-redux";
import { getDayDateFormat } from "@utils/date";
import moment from "moment";
import { first as _first } from "lodash";
import { TIME_FORMAT } from "@config/app-config";
import AppointmentStyles from "../../appointment/AppointmentStyleConstants";
import { getFullServiceName } from "@utils/appointment";

function EditAddons({ appointmentDetails, handleClose }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const appointmentDate = appointmentDetails?.appointmentDate;
  const customerData = appointmentDetails?.customer;
  const practitionerData = appointmentDetails?.customer?.serviceDetail?.practitioner;
  return (
    <Dialog
      disableEscapeKeyDown
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      PaperProps={DialogStyles().dialogBoxPaperProps}
    >
      <Box sx={DialogStyles().appointmentDialogWrapper}>
        <DialogTitle sx={{ paddingBottom: "10px" }} id="customized-dialog-title">
          {" "}
          <Typography>
            {locales[language].EDIT_SERVICE_FOR}{" "}
            <span style={{ fontWeight: "600" }}>
              {customerData?.firstname} {customerData?.lastname}
            </span>
          </Typography>
          <Typography sx={{ marginTop: "5px", fontWeight: "600" }}>
            {getDayDateFormat(appointmentDate)} |{" "}
            {moment(_first(practitionerData?.timeSlots)?.start).format(TIME_FORMAT.TIME) + " - "}
            {moment(_first(practitionerData?.timeSlots)?.end).format(TIME_FORMAT.TIME)}
          </Typography>
        </DialogTitle>
        <Close sx={DialogStyles().appointmentCloseBtn} onClick={handleClose}></Close>
      </Box>
      <DialogContent sx={{ paddingTop: "0" }}>
        <Divider />
        <Typography sx={{ ...AppointmentStyles().checkBoxTitle, paddingTop: "8px" }}>
          {getFullServiceName({
            parentServiceName: appointmentDetails?.parentServiceName,
            name: customerData?.serviceDetail?.name
          })}
        </Typography>
        <Box mt={3} sx={RescheduleStyles().btnWrapper}>
          <Button sx={RescheduleStyles().proceedButtons} type="submit">
            {locales[language].SAVE}
          </Button>
        </Box>{" "}
      </DialogContent>
    </Dialog>
  );
}

export default EditAddons;

import React from "react";
import { Box, DialogTitle, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { locales } from "@translations";
import { getDayDateFormat } from "@utils/date";
import moment from "moment";
import { first as _first, isEmpty as _isEmpty } from "lodash";
import { TIME_FORMAT } from "@config/app-config";
import { useSelector } from "react-redux";

function EditTitle({ isServices, customerData, appointmentDate, practitionerData, handleClose }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <Box sx={DialogStyles().appointmentDialogWrapper}>
      <DialogTitle sx={{ paddingBottom: "10px" }} id="customized-dialog-title">
        {" "}
        <Typography>
          {isServices ? locales[language].EDIT_SERVICE_FOR : locales[language].EDIT_ADDONS_FOR}{" "}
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
  );
}

export default EditTitle;

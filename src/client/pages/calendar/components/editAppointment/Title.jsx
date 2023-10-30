import React from "react";
import { Box, DialogTitle, Typography, Button } from "@mui/material";
import { Close } from "@mui/icons-material";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { locales } from "@translations";
import { getDayDateFormat } from "@utils/date";
import moment from "moment";
import { first as _first, isEmpty as _isEmpty } from "lodash";
import { TIME_FORMAT } from "@config/app-config";
import { useSelector } from "react-redux";
import stepperStyle from "@components/CommonStyleConstants";
import leftBackArrow from "@assets/images/svg/left-back-arrow.svg";

function EditTitle({ customerData, appointmentDate, practitionerData, handleClose, setCurrentStep, currentStep }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const back = () => {
    setCurrentStep(currentStep > 0 ? currentStep - 1 : 0);
  };
  return (
    <Box sx={DialogStyles().appointmentDialogWrapper}>
      <DialogTitle sx={{ paddingBottom: "10px" }} id="customized-dialog-title">
        {" "}
        {currentStep > 0 && (
          <Typography sx={{ color: "gray", cursor: "pointer" }} onClick={back} disabled={currentStep <= 0}>
            <img src={leftBackArrow} style={{ marginRight: "8px" }} />
            {locales[language].BACK}
          </Typography>
        )}
        <Typography>
          {currentStep == 0
            ? locales[language].EDIT_SERVICE_FOR
            : (currentStep === 1 && locales[language].EDIT_ADDONS_FOR) || locales[language].EDIT_APPOINTMENT_FOR}{" "}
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

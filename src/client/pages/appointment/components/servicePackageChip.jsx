import { Box, Typography } from "@mui/material";
import React from "react";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { ClearRounded } from "@mui/icons-material";
function ServicePackageChip({ details, handleClick, isAvailableInServices, onDelete }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <Box sx={AppointmentStyles().servicePackageChip}>
      <div>
        <Typography variant="body2" sx={AppointmentStyles().servicePackageChipHeader}>
          {details.serviceName}
        </Typography>
        <Typography variant="body2" sx={AppointmentStyles().servicePackageChipSubHeader}>
          {"("}
          {locales[language].USED_FROM} - {details.servicePackageName}
          {")"}
        </Typography>
        {isAvailableInServices && (
          <Typography variant="body2" sx={AppointmentStyles().servicePackageChipLink} onClick={() => handleClick()}>
            {locales[language].REGULAR_SERVICE}
          </Typography>
        )}
      </div>
      <ClearRounded onClick={onDelete} sx={AppointmentStyles().servicePackageChipDelete} />
    </Box>
  );
}

export default ServicePackageChip;

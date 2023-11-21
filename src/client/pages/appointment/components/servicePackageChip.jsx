import { Box, Typography } from "@mui/material";
import React from "react";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { ClearRounded } from "@mui/icons-material";
import { getFullServiceName } from "@utils/appointment";

function ServicePackageChip({ details, handleClick, isAvailableInServices, onDelete, isFormEditMode }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <Box sx={AppointmentStyles().servicePackageChip}>
      <div>
        <Typography sx={AppointmentStyles().servicePackageChipHeader}>{getFullServiceName(details)}</Typography>
        {details.serviceName && (
          <Typography sx={AppointmentStyles().servicePackageChipSubHeader}>
            {"("}
            {locales[language].USED_FROM} - {details.serviceName}
            {")"}
          </Typography>
        )}
        {isAvailableInServices && (
          <Typography sx={AppointmentStyles().servicePackageChipLink} onClick={() => handleClick()}>
            {locales[language].REGULAR_SERVICE}
          </Typography>
        )}
      </div>
      {!isFormEditMode && <ClearRounded onClick={onDelete} sx={AppointmentStyles().servicePackageChipDelete} />}
    </Box>
  );
}

export default ServicePackageChip;

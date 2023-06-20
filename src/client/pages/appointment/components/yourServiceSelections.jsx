import React from "react";
import { Chip, Divider, Grid, Typography } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getGroupIconURL } from "@utils/appointment";

function ServiceSelection({
  handleServiceGroup,
  handleServicePackage,
  serviceSelectionGrouped,
  servicePackageSelection
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <Grid item lg={4} md={4}>
      <Typography sx={AppointmentStyles().yourSelection}>{locales[language].YOUR_SELECTION}</Typography>
      <Typography sx={AppointmentStyles().yourSelectionDesc}>{locales[language].SELECT_TO_CONTINUE}</Typography>

      {Object.keys(serviceSelectionGrouped)?.length
        ? Object.keys(serviceSelectionGrouped).map((serviceGroup) => {
            const IconURL = serviceSelectionGrouped[serviceGroup]?.length
              ? getGroupIconURL(
                  serviceSelectionGrouped[serviceGroup][0].iconURL
                    ? serviceSelectionGrouped[serviceGroup][0].iconURL
                    : ""
                )
              : "";

            return (
              <>
                <Typography variant="body2" sx={AppointmentStyles().selectedServiceHeader}>
                  {IconURL && <img src={IconURL} alt="no-icon" style={AppointmentStyles().selectedServiceIcon} />}{" "}
                  {serviceGroup}
                </Typography>
                {serviceSelectionGrouped[serviceGroup].map((service) => {
                  return (
                    <Chip
                      label={service.serviceName}
                      sx={AppointmentStyles().selectedServiceDesc}
                      onDelete={() => handleServiceGroup(false, service)}
                    />
                  );
                })}
              </>
            );
          })
        : null}
      {servicePackageSelection?.length ? (
        <>
          <Divider />
          <Typography variant="body2" sx={AppointmentStyles().selectedServiceHeader}>
            <img src={ServicePackagesIcon} /> {locales[language].SERVICE_FROM_PACKAGE}
          </Typography>
          <>
            {servicePackageSelection.map((servicePackage) => {
              return (
                <Chip
                  label={servicePackage.serviceName}
                  sx={AppointmentStyles().selectedServiceDesc}
                  onDelete={() => handleServicePackage(false, servicePackage)}
                />
              );
            })}
          </>
        </>
      ) : (
        ""
      )}
    </Grid>
  );
}

export default ServiceSelection;

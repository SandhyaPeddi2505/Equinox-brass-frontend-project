import React from "react";
import { Chip, Divider, Grid, Tooltip, Typography, tooltipClasses } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getGroupIconURL } from "@utils/appointment";
import ServicePackageChip from "./servicePackageChip";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import CustomTooltip from "./tootlTip";

function ServiceSelection({
  handleServiceGroup,
  handleServicePackage,
  serviceSelectionGrouped,
  servicePackageSelection,
  isServiceAvailable,
  isExistingUser
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  function handleServiceChange(serviceData, isPackages) {
    console.log({ serviceData, isPackages });
    handleServiceGroup(false, serviceData);
    handleServicePackage(!isPackages, serviceData);
  }
  return (
    <Grid item lg={4} md={4}>
      <Typography sx={AppointmentStyles().yourSelection}>{locales[language].YOUR_SELECTION}</Typography>
      <Typography sx={AppointmentStyles().yourSelectionDesc}>{locales[language].SELECT_TO_CONTINUE}</Typography>

      {serviceSelectionGrouped?.length
        ? serviceSelectionGrouped?.map((serviceGroup) => {
            const IconURL = serviceGroup?.services?.length
              ? getGroupIconURL(serviceGroup?.services[0]?.iconURL ? serviceGroup?.services[0]?.iconURL : "")
              : "";
            return (
              <>
                <Typography variant="body2" sx={AppointmentStyles().selectedServiceHeader}>
                  {IconURL && <img src={IconURL} alt="no-icon" style={AppointmentStyles().selectedServiceIcon} />}{" "}
                  {serviceGroup?.serviceGroupName}
                </Typography>
                {serviceGroup?.services?.map((service, key) => {
                  const isAvailableInServicePackage = isServiceAvailable(service.serviceId, true);
                  return (
                    <>
                      <Chip
                        key={key}
                        label={service?.serviceName}
                        sx={AppointmentStyles().selectedServiceDesc}
                        onDelete={(event) => handleServiceGroup(event, service)}
                      />{" "}
                      {isAvailableInServicePackage && isExistingUser && (
                        <CustomTooltip
                          title={
                            <React.Fragment>
                              {locales[language].PLEASE}
                              <span
                                color="primary"
                                style={AppointmentStyles().tooltipLink}
                                // onClick={() => handleServiceChange(isAvailableInServicePackage)}
                              >
                                {locales[language].CLICK_HERE}
                              </span>
                              {locales[language].USE_FROM_SERVICE_PACKAGE}
                            </React.Fragment>
                          }
                          placement="right"
                          size="lg"
                          variant="outline"
                          color=""
                          sx={AppointmentStyles().serviceToolTip}
                        >
                          <img src={ServiceToolTipIcon} style={AppointmentStyles().serviceToolTipIcon} />
                        </CustomTooltip>
                      )}
                    </>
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
            <img src={ServicePackagesIcon} /> {locales[language].SERVICE_PACKAGE}
          </Typography>
          <>
            {servicePackageSelection.map((servicePackage) => {
              const isAvailableInServices = isServiceAvailable(servicePackage.eventTypeId);
              return (
                <ServicePackageChip
                  key={servicePackage.eventTypeId}
                  details={servicePackage}
                  handleClick={() => handleServiceChange(isAvailableInServices)}
                  isAvailableInServices={isAvailableInServices}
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

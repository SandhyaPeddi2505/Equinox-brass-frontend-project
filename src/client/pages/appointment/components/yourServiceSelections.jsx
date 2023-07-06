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

  //to handle switching btwn direct services and package services
  function handleServiceSwitch(serviceData, isPackages) {
    handleServiceGroup(isPackages, serviceData);
    handleServicePackage(isPackages, serviceData);
  }
  const hasDirectServices = (serviceSelectionGrouped) => {
    const newData = serviceSelectionGrouped.map((element) => {
      const directServices = element.services.filter((each) => !each.isPackage);
      if (directServices?.length) {
        return {
          ...element,
          services: directServices
        };
      }
    });
    return newData;
  };
  return (
    <Grid item lg={4} md={4}>
      <Typography sx={AppointmentStyles().yourSelection}>{locales[language].YOUR_SELECTION}</Typography>
      <Typography sx={AppointmentStyles().yourSelectionDesc}>{locales[language].SELECT_TO_CONTINUE}</Typography>

      {serviceSelectionGrouped?.length && hasDirectServices(serviceSelectionGrouped)?.length
        ? hasDirectServices(serviceSelectionGrouped)?.map((serviceGroup) => {
            const IconURL =
              (serviceGroup?.services?.length &&
                getGroupIconURL(serviceGroup?.services[0]?.iconURL ? serviceGroup?.services[0]?.iconURL : "")) ||
              "";
            return (
              <>
                <Typography variant="body2" sx={AppointmentStyles().selectedServiceHeader}>
                  {IconURL && <img src={IconURL} alt="no-icon" style={AppointmentStyles().selectedServiceIcon} />}{" "}
                  {serviceGroup?.serviceGroupName}
                </Typography>
                {serviceGroup?.services?.map((service) => {
                  if (!service.isPackage) {
                    const isAvailableInServicePackage = isServiceAvailable(service.serviceId, true);
                    return (
                      <>
                        <Chip
                          key={service.serviceId}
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
                                  onClick={() =>
                                    handleServiceSwitch(
                                      {
                                        ...isAvailableInServicePackage,
                                        serviceGroupName: serviceGroup.serviceGroupName,
                                        eventGroupId: serviceGroup.serviceGroupId,
                                        serviceId: service.serviceId,
                                        isPackage: true
                                      },
                                      true
                                    )
                                  }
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
                  }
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
                  handleClick={() => handleServiceSwitch(isAvailableInServices)}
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

import React from "react";
import { Chip, Divider, Grid, Typography } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getGroupIconURL, getFullServiceName } from "@utils/appointment";
import ServicePackageChip from "./servicePackageChip";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import CustomTooltip from "./tootlTip";
import { first as _first } from "lodash";

function ServiceSelection({
  handleServiceGroup,
  handleServicePackage,
  serviceSelectionGrouped,
  servicePackageSelection,
  isExistingUser,
  isFormEditMode
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  // to handle switching btwn direct services and package services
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
    <Grid item lg={4} md={4} sx={{ paddingLeft: "3px" }}>
      <Typography sx={AppointmentStyles().yourSelection}>{locales[language].YOUR_SELECTION}</Typography>
      <Typography sx={AppointmentStyles().yourSelectionDesc}>{locales[language].SELECT_TO_CONTINUE}</Typography>

      {serviceSelectionGrouped?.length && hasDirectServices(serviceSelectionGrouped)?.length
        ? hasDirectServices(serviceSelectionGrouped)?.map((serviceGroup) => {
            const IconURL =
              (serviceGroup?.services?.length &&
                getGroupIconURL(
                  _first(serviceGroup?.services)?.iconURL ? _first(serviceGroup?.services).iconURL : ""
                )) ||
              "";
            return (
              <>
                <Typography variant="body2" sx={AppointmentStyles().selectedServiceHeader}>
                  {IconURL && <img src={IconURL} alt="no-icon" style={AppointmentStyles().selectedServiceIcon} />}{" "}
                  {serviceGroup?.serviceGroupName}
                </Typography>
                {serviceGroup?.services?.map((service) => {
                  if (!service.isPackage) {
                    const isAvailableInServicePackage = false;
                    return (
                      <>
                        {isFormEditMode ? (
                          <Chip
                            key={service.id}
                            label={getFullServiceName(service)}
                            sx={AppointmentStyles().selectedServiceDesc}
                          />
                        ) : (
                          <Chip
                            key={service.id}
                            label={getFullServiceName(service)}
                            sx={AppointmentStyles().selectedServiceDesc}
                            onDelete={(event) => handleServiceGroup(event, service)}
                          />
                        )}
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
                                        serviceId: service.id,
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
            <img src={ServicePackagesIcon} style={{ marginRight: "8px" }} /> {locales[language].SERVICE_PACKAGE}
          </Typography>
          <>
            {servicePackageSelection.map((servicePackage) => {
              const isAvailableInServices = false;
              return (
                <ServicePackageChip
                  isFormEditMode={isFormEditMode}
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

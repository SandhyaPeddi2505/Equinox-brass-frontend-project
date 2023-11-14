import { Checkbox, FormControlLabel, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import Backdrop from "@components/loader";
import { first as _first, isEmpty } from "lodash";
import { getAddonsByService } from "@redux/slices/appointmentSlice";
import { getFullServiceName } from "@utils/appointment";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import CustomTooltip from "@pages/appointment/components/tootlTip";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import PropTypes from "prop-types";
function EditAddons({
  serviceAddOns,
  handleAddOnChange,
  locationId,
  selectedServiceData,
  isServiceOrAddonAvailableInPackages,
  appointmentDetails,
  practitionerData,
  selectedService,
  setValue,
  setServiceAddOns
}) {
  const [addonsByServices, setAddonsByServices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  useEffect(() => {
    if (!isEmpty(appointmentDetails) && !selectedService) {
      setValue("service", appointmentDetails?.customer?.serviceDetail?.id);
    }
  }, [selectedService, appointmentDetails]);

  useEffect(() => {
    const serviceIdsList = [];
    if (!isEmpty(selectedServiceData) && !isEmpty(practitionerData) && !isEmpty(appointmentDetails)) {
      const servicesList = [{ ...selectedServiceData }];
      servicesList?.forEach((item) => {
        if (item?.eventTypeId) {
          serviceIdsList.push(Number(item.eventTypeId));
        }
      });

      if (serviceIdsList?.length) {
        const payload = {
          startDateTime:
            appointmentDetails?.appointmentDate &&
            moment(appointmentDetails?.appointmentDate).format(
              DATE_CONFIG.YEAR_DATE_FORMAT + " " + DATE_CONFIG.HOUR_MINUTE
            ),
          employeeId: practitionerData?.id,
          locationId,
          eventInstanceId: appointmentDetails?.appointmentId, // appointment id
          eventId: serviceIdsList[0], // service id
          isAddon: true
        };

        setIsLoading(true);
        dispatch(getAddonsByService(payload))
          .unwrap()
          .then((resp) => {
            setIsLoading(false);
            if (resp) {
              setServiceAddOns((prev) => {
                let existingAddons = [];
                if (prev?.length && resp?.servicesResponse?.length) {
                  resp?.servicesResponse.forEach((serviceGroup) => {
                    if (serviceGroup?.services?.length) {
                      serviceGroup?.services.forEach((item) => {
                        const index = prev?.findIndex((event) => event?.eventTypeId === item?.eventTypeId);
                        if (index >= 0) {
                          existingAddons.push(prev.find((event) => event?.eventTypeId === item?.eventTypeId));
                        }
                      });
                    }
                  });
                }
                return existingAddons;
              });
              let addons = [];
              if (resp?.servicesResponse?.length) {
                resp?.servicesResponse.forEach((item) => {
                  addons = addons.concat(...item.services);
                });
              }
              setAddonsByServices(addons);
            }
          })
          .catch((err) => {
            setIsLoading(false);
            dispatch(
              showSnackBar({
                open: true,
                message: err.message,
                type: "error"
              })
            );
          });
      }
    }
  }, [selectedServiceData, practitionerData, appointmentDetails]);

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <>
      {" "}
      {(addonsByServices?.length > 0 && (
        <Grid container>
          <Grid item lg={12} md={12}>
            <Typography sx={AppointmentStyles().dialogTitle}>
              {getFullServiceName({
                name: selectedServiceData?.displayName,
                parentServiceName: selectedServiceData?.parentServiceName
              })}{" "}
            </Typography>

            {addonsByServices.map((item) => {
              const addOnPackage = isServiceOrAddonAvailableInPackages(item?.eventCode, true);
              return (
                <Grid item lg={12} md={12} key={item?.eventTypeId} sx={{ display: "flex", paddingRight: "10px" }}>
                  <FormControlLabel
                    key={item?.eventTypeId}
                    sx={{ ...AppointmentStyles().anyPractitioner, marginRight: "5px" }}
                    control={<Checkbox disableRipple sx={AppointmentStyles().checkBoxStyle} />}
                    label={item?.displayName}
                    checked={
                      serviceAddOns?.length &&
                      serviceAddOns.findIndex((e) => e?.eventTypeId === item?.eventTypeId) !== -1
                    }
                    onChange={() =>
                      handleAddOnChange({
                        ...item,
                        isPackageAddon: Boolean(!isEmpty(addOnPackage)),
                        quantity: addOnPackage ? addOnPackage?.quantity : 0,
                        serviceName: selectedServiceData?.displayName,
                        parentServiceName: selectedServiceData?.masterServicesName,
                        serviceId: selectedServiceData?.eventTypeId,
                        rate: item?.unitCostBeforeTax
                      })
                    }
                  />
                  {isServiceOrAddonAvailableInPackages(item?.eventCode, true) && (
                    <CustomTooltip
                      title={locales[language].PART_OF_PACKAGE}
                      placement="right"
                      size="lg"
                      variant="outline"
                      color=""
                    >
                      <img src={ServiceToolTipIcon} style={AppointmentStyles().serviceToolTipIcon} />
                    </CustomTooltip>
                  )}
                </Grid>
              );
            })}
          </Grid>
        </Grid>
      )) || <Typography>{locales[language].NO_ADDONS_FOUND}</Typography>}
    </>
  );
}

EditAddons.propTypes = {
  serviceAddOns: PropTypes.array.isRequired,
  handleAddOnChange: PropTypes.func.isRequired,
  locationId: PropTypes.array.isRequired,
  selectedServiceData: PropTypes.object.isRequired,
  isServiceOrAddonAvailableInPackages: PropTypes.func.isRequired,
  appointmentDetails: PropTypes.object.isRequired,
  practitionerData: PropTypes.object.isRequired,
  selectedService: PropTypes.object.isRequired,
  setValue: PropTypes.func.isRequired
};
export default EditAddons;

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
import CustomTooltip from "../../../appointment/components/tootlTip";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
function EditAddons({
  serviceSelection,
  serviceAddOns,
  handleAddOnChange,
  isFormEditMode,
  locationId,
  selectedServiceData,
  isServiceOrAddonAvailableInPackages,
  appointmentDetails,
  practitionerData
}) {
  const [addonsByServices, setAddonsByServices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();

  useEffect(() => {
    const serviceIdsList = [];
    if (!isEmpty(selectedServiceData) && !isEmpty(practitionerData) && !isEmpty(appointmentDetails)) {
      const servicesList = [{ ...selectedServiceData }];
      servicesList.forEach((item) => {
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
              setAddonsByServices(resp);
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

  const hasAddOns = (addOnsData) => {
    let hasAddOnsForSelectedServices = false;
    if (addOnsData?.length) {
      addonsByServices.forEach((element) => {
        if (element.addons?.length) {
          hasAddOnsForSelectedServices = true;
          return hasAddOnsForSelectedServices;
        }
      });
    }
    return hasAddOnsForSelectedServices;
  };

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <>
      {" "}
      {(hasAddOns(addonsByServices) && (
        <>
          <Grid container>
            {addonsByServices.map((service) => {
              const serviceDetails =
                serviceSelection?.length > 0 && serviceSelection.find((e) => e?.id === service.serviceId);
              if (service.addons?.length) {
                return (
                  <Grid item lg={12} md={12} key={service.serviceId}>
                    <Typography sx={AppointmentStyles().dialogTitle} key={service.serviceId}>
                      {getFullServiceName({
                        ...serviceDetails,
                        parentServiceName: serviceDetails?.masterServicesName || serviceDetails?.parentServiceName
                      })}{" "}
                    </Typography>

                    {service.addons.map((item) => {
                      const addOnPackage = isServiceOrAddonAvailableInPackages(item.eventCode, true);
                      return (
                        <Grid item lg={12} md={12} key={item.id} sx={{ display: "flex", paddingRight: "10px" }}>
                          <FormControlLabel
                            key={item.id}
                            disabled={isFormEditMode}
                            sx={{ ...AppointmentStyles().anyPractitioner, marginRight: "5px" }}
                            control={<Checkbox disableRipple sx={AppointmentStyles().checkBoxStyle} />}
                            label={item.name}
                            checked={
                              serviceAddOns?.length &&
                              serviceAddOns.findIndex((e) => e.id === item.id && e.serviceId === service.serviceId) !==
                                -1
                            }
                            onChange={() =>
                              handleAddOnChange({
                                ...item,
                                isPackageAddon: Boolean(addOnPackage),
                                quantity: addOnPackage ? addOnPackage.quantity : 0,
                                serviceName: service.serviceName,
                                parentServiceName: serviceDetails?.parentServiceName,
                                serviceId: service.serviceId
                              })
                            }
                          />
                          {isServiceOrAddonAvailableInPackages(item.eventCode, true) && (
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
                );
              }
            })}
          </Grid>
        </>
      )) || <Typography>{locales[language].NO_ADDONS_FOUND}</Typography>}
    </>
  );
}

export default EditAddons;

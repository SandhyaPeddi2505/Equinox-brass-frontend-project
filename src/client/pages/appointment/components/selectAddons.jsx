import {
  Box,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  Typography
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import Backdrop from "@components/loader";
import CloseIcon from "@mui/icons-material/Close";
import CustomTooltip from "./tootlTip";
import { SERVICE_TYPES } from "@config/app-config";
import SearchInput from "@pages/appointment/components/searchInput";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import YourAddOnSelection from "@pages/appointment/components/yourAddonSelections";
import { first as _first } from "lodash";
import { fetchAddonsByServices } from "@redux/slices/appointmentSlice";
import { getFullServiceName } from "../../../utils/appointment";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";

function SelectAddons({
  selectedServicesList,
  serviceAddOns,
  handleAddOnChange,
  isFormEditMode,
  handleClose,
  isDisableFormValues,
  serviceSelection,
  locationId
}) {
  const [searchParam, setSearchParam] = useState("");
  const [addonsByServices, setAddonsByServices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const servicePackagesData = useSelector((state) => state?.servicePackage?.data?.data);
  const dispatch = useDispatch();

  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const countryId = _first(locations?.filter((location) => location.id === locationId))?.countryId;

  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    const serviceIdsList = selectedServicesList?.length ? selectedServicesList.map((item) => item.id) : [];
    if (serviceIdsList?.length) {
      const payload = {
        serviceIdsList,
        locationId
      };
      setIsLoading(true);
      dispatch(fetchAddonsByServices(payload))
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
  }, []);

  const handleSearch = (value) => {
    setSearchParam(value.toLowerCase());
  };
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

  const isAddOnAvailableInPackages = (eventCode) => {
    let addOnData;
    if (servicePackagesData?.length) {
      servicePackagesData.forEach((element) => {
        if (
          element?.countryCode.toLowerCase() === countries[countryId]?.code.toLowerCase() &&
          element.services?.length
        ) {
          element.services.forEach((item) => {
            if (
              item.eventServiceType === SERVICE_TYPES.ADDONS &&
              (item?.eventCode?.includes(eventCode) || item?.eventCode === eventCode)
            ) {
              addOnData = { ...item, quantity: element.quantity, packageId: element.id };
              return "";
            }
          });
        }
      });
    }
    return addOnData;
  };
  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <Box sx={AppointmentStyles().newAppointmentBox}>
      <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
        <Box>
          <Typography sx={AppointmentStyles().dialogTitle}>{locales[language].SELECT_ADD_ONS}</Typography>
          <Typography sx={AppointmentStyles().dialogTitleDesc}>
            {locales[language].PLEASE.concat(" ", locales[language].SELECT_ADD_ONS, " ", locales[language].TO_CONTINUE)}
          </Typography>
        </Box>
        <IconButton
          aria-label="close"
          color="inherit"
          onClick={handleClose}
          sx={AppointmentStyles().appointmentIconButton}
        >
          <CloseIcon sx={AppointmentStyles().appointmentClose} />
        </IconButton>
      </Box>
      {isLoading ? (
        <CircularProgress color="primary" size={30} sx={{ display: "flex", margin: "auto" }} />
      ) : (
        (hasAddOns(addonsByServices) && (
          <>
            <SearchInput
              placeholder={locales[language].SEARCH.concat(" ", locales[language].ADD_ONS)}
              label={locales[language].SEARCH.concat(" ", locales[language].ADD_ONS)}
              onChange={(e) => handleSearch(e.target.value)}
              style={{ width: "43%" }}
            />
            <Grid container sx={{ marginTop: "40px" }}>
              <Grid item lg={7} md={7}>
                <Grid container>
                  {addonsByServices.map((service) => {
                    const serviceDetails = serviceSelection.find((e) => e.id === service.serviceId);
                    if (service.addons?.length) {
                      return (
                        <Grid item lg={6} md={6} key={service.serviceId}>
                          <Typography sx={AppointmentStyles().dialogTitle} key={service.serviceId}>
                            {getFullServiceName(serviceDetails)}{" "}
                          </Typography>

                          {service.addons.map((item) => {
                            if (item.name.toLowerCase().includes(searchParam)) {
                              const addOnPackage = isAddOnAvailableInPackages(item.eventCode);
                              return (
                                <Grid item lg={12} md={12} key={item.id} sx={{ display: "flex", paddingRight: "10px" }}>
                                  <FormControlLabel
                                    key={item.id}
                                    disabled={isFormEditMode}
                                    sx={{ ...AppointmentStyles().anyPractitioner, marginRight: "5px" }}
                                    control={
                                      <Checkbox disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />
                                    }
                                    label={item.name}
                                    checked={
                                      serviceAddOns?.length &&
                                      serviceAddOns.findIndex(
                                        (e) => e.id === item.id && e.serviceId === service.serviceId
                                      ) !== -1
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
                                  {Boolean(addOnPackage) && (
                                    <CustomTooltip
                                      title={locales[language].PART_OF_PACKAGE_ADDON}
                                      placement="right"
                                      size="lg"
                                      variant="outline"
                                      color=""
                                    >
                                      <img src={ServiceToolTipIcon} style={AppointmentStyles().addonToolTipIcon} />
                                    </CustomTooltip>
                                  )}
                                </Grid>
                              );
                            }
                          })}
                        </Grid>
                      );
                    }
                  })}
                </Grid>
              </Grid>
              {!isDisableFormValues && (
                <>
                  <Divider orientation="vertical" flexItem></Divider>

                  <Grid item lg={4} md={4} sx={{ paddingLeft: "2px" }}>
                    <YourAddOnSelection selectedAddons={serviceAddOns} handleAddOnChange={handleAddOnChange} />
                  </Grid>
                </>
              )}
            </Grid>
          </>
        )) || <Typography>{locales[language].NO_ADDONS_FOUND}</Typography>
      )}
    </Box>
  );
}

export default SelectAddons;

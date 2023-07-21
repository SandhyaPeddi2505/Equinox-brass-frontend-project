import React, { useEffect, useState, useRef } from "react";
import { Box, Button, CircularProgress, Divider, Grid, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import ServiceGroupTabs from "@pages/appointment/components/serviceTabs";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import YourServiceSelection from "@pages/appointment/components/yourServiceSelections";
import { getServicePackagesByLocationAndClientIds } from "@redux/slices/servicePackage.slice";
import ServicePackages from "@pages/appointment/table/servicePackages";
import { findServiceElementId, getAllFathers } from "@utils/appointment";
import { USER_APPROACH } from "@config/app-config";
import SearchInput from "@pages/appointment/components/searchInput";
import { fetchServicesByLocationId } from "@redux/slices/appointmentSlice";

const SelectServices = ({
  clientId,
  defaultServiceGroup,
  selectUserApproach,
  handleClose,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  setServiceSelection,
  serviceSelectionGrouped,
  setServiceSelectionGrouped,
  setServicePackageSelection,
  servicePackageSelection,
  locationId,
  isFormEditMode,
  isDisableFormValues
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const isServiceGroupsLoading = useSelector((state) => state.appointment.loading);
  const servicesByLocation = useSelector((state) => state.appointment?.data?.data);
  const servicePackagesData = useSelector((state) => state.servicePackage.data?.data);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [isShowServicePackages, setIsShowServicePackages] = useState(false);
  const [expanded, setExpanded] = useState([]);
  const [selectedServiceGroupData, setSelectedServiceGroupData] = useState(null);
  const [searchParam, setSearchParam] = useState(null);

  const isFetchingServicePackages = useRef(true);
  useEffect(() => {
    if (isFetchingServicePackages.current) {
      isFetchingServicePackages.current = false;
      return;
    }
    if (clientId) {
      dispatch(getServicePackagesByLocationAndClientIds({ clientId, locationId }));
    }
  }, [clientId, locationId]);

  const isFetchingServices = useRef(true);
  useEffect(() => {
    if (isFetchingServices.current) {
      isFetchingServices.current = false;
      return;
    }
    if (locationId) {
      dispatch(fetchServicesByLocationId(locationId));
    }
  }, [locationId]);

  useEffect(() => {
    if (selectedGroupId && serviceGroups?.length) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceGroupData(ServicesByServiceGroupId);
    }
  }, [serviceGroups, selectedGroupId]);

  useEffect(() => {
    if (defaultServiceGroup?.serviceGroupId && serviceGroups?.length) {
      if (serviceGroups.find((e) => e.serviceGroupId === defaultServiceGroup?.serviceGroupId)) {
        setSelectedGroupId(defaultServiceGroup?.serviceGroupId);
      } else {
        setSelectedGroupId(serviceGroups[0]?.serviceGroupId);
      }
    }
  }, [defaultServiceGroup, serviceGroups]);

  useEffect(() => {
    if (servicesByLocation?.length) {
      setServiceGroups(servicesByLocation);
    }
  }, [servicesByLocation]);

  useEffect(() => {
    if (serviceSelection?.length || servicePackageSelection?.length) {
      const allServices = serviceSelection.concat(servicePackageSelection);
      const grouped_data = _.groupBy(allServices, "serviceGroupName");
      const modifiedData = Object.keys(grouped_data).map((item) => {
        return {
          serviceGroupName: item,
          serviceGroupId: grouped_data[item][0]?.eventGroupId,
          services: grouped_data[item]
        };
      });
      setServiceSelectionGrouped(modifiedData);
    } else {
      setServiceSelectionGrouped([]);
    }
  }, [serviceSelection, servicePackageSelection]);

  const handleServiceGroup = (event, service) => {
    if (event?.stopPropagation) {
      event.stopPropagation();
    }
    if (serviceSelection?.length && serviceSelection.find((e) => e.id === service.id)) {
      if (serviceSelection?.length === 1) {
        setServiceSelectionGrouped([]);
      }
      setServiceSelection((prevSelectedNodes) => prevSelectedNodes.filter((node) => ![service.id].includes(node.id)));
    } else {
      if (service.services) {
        delete service.services;
      }
      setServiceSelection((prevSelectedNodes) => [...prevSelectedNodes].concat([service]));
    }
  };
  const handleServicePackage = (checked, packageData) => {
    if (checked) {
      setServicePackageSelection((prev) => [
        ...prev,
        {
          ...packageData
        }
      ]);
    } else {
      if (servicePackageSelection?.length) {
        const index = servicePackageSelection.findIndex((e) => e.eventTypeId === packageData.eventTypeId);
        if (servicePackageSelection?.length === 1) {
          setServicePackageSelection([]);
        } else {
          servicePackageSelection.splice(index, 1);
          setServicePackageSelection([...servicePackageSelection]);
        }
      }
    }
  };

  const handleSearch = (value) => {
    let nodeIds = [];
    if (value && selectedServiceGroupData && Object.keys(selectedServiceGroupData)?.length) {
      const listOfIds = findServiceElementId(value, selectedServiceGroupData.services);
      // Collecting all parent ID's to expand the tree
      nodeIds = nodeIds.concat(listOfIds.map((item) => item.parentServiceId));
      getAllFathers(nodeIds[0], selectedServiceGroupData.services, nodeIds);
    }

    setExpanded(nodeIds);
    setSearchParam(value);
  };

  // searching if service is available in direct services/packages
  const isServiceAvailable = (serviceId, isPackages) => {
    let serviceData;
    if (isPackages) {
      if (servicePackagesData?.length) {
        servicePackagesData.forEach((element) => {
          if (element.services?.length) {
            element.services.forEach((item) => {
              if (item.eventTypeId === serviceId) {
                serviceData = { ...item, packageId: element.id };
                return "";
              }
            });
          }
        });
      }
    } else {
      function getServiceDetails(item) {
        item.services.forEach((eachService) => {
          if (eachService.id === serviceId) {
            serviceData = { ...eachService, serviceGroupName: item.serviceGroupName };
            return "";
          } else if (eachService?.services?.length) {
            getServiceDetails(eachService);
          }
        });
      }
      serviceGroups.forEach((item) => {
        if (item.services?.length) {
          getServiceDetails(item);
        }
      });
    }
    return serviceData;
  };

  useEffect(() => {
    if (
      isFormEditMode &&
      selectedServiceGroupData &&
      Object.keys(selectedServiceGroupData)?.length &&
      serviceSelection?.length
    ) {
      let nodeIds = [];
      const value = serviceSelection[0].name.substring(0, 2);
      if (value && selectedServiceGroupData && Object.keys(selectedServiceGroupData)?.length) {
        const listOfIds = findServiceElementId(value, selectedServiceGroupData.services);
        //Collecting all parent ID's to expand the tree
        nodeIds = nodeIds.concat(listOfIds.map((item) => item.parentServiceId));
        getAllFathers(nodeIds[0], selectedServiceGroupData.services, nodeIds);
      }
      setExpanded(nodeIds);
    }
  }, [isFormEditMode, serviceSelection, selectedServiceGroupData]);
  return (
    <Box sx={AppointmentStyles().newAppointmentBox}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box>
          <Typography sx={AppointmentStyles().dialogTitle}>
            {locales[language].SELECT.concat(" ", locales[language].SERVICES)}
          </Typography>
          <Typography sx={AppointmentStyles().dialogTitleDesc}>
            {locales[language].PLEASE.concat(
              " ",
              locales[language].SELECT,
              " ",
              locales[language].SERVICES,
              " ",
              locales[language].TO_CONTINUE
            )}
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
      <SearchInput
        placeholder={locales[language].SEARCH.concat(" ", locales[language].SERVICES)}
        label={locales[language].SEARCH}
        disabled={isServiceGroupsLoading}
        onChange={(e) => handleSearch(e.target.value)}
      />
      <Button
        sx={
          isShowServicePackages
            ? AppointmentStyles().activeServicePackageButton
            : AppointmentStyles().servicePackageButton
        }
        disabled={selectUserApproach === USER_APPROACH.NEW || isDisableFormValues}
        onClick={() => setIsShowServicePackages(!isShowServicePackages)}
      >
        <Typography sx={AppointmentStyles().servicePackageText}>{locales[language].SERVICE_PACKAGES} </Typography>
        <img src={ServicePackagesIcon} />
      </Button>
      {!isShowServicePackages ? (
        <Grid container sx={AppointmentStyles().servicePackageContainerStyle}>
          <>
            {(isServiceGroupsLoading && <CircularProgress color="primary" size={30} />) || (
              <>
                <Grid item lg={7} md={7}>
                  <ServiceGroupTabs
                    serviceGroups={serviceGroups}
                    setSelectedGroupId={setSelectedGroupId}
                    selectedGroupId={selectedGroupId}
                    serviceSelection={serviceSelection}
                    handleServiceGroup={handleServiceGroup}
                    setServiceSelection={setServiceSelection}
                    expanded={expanded}
                    setExpanded={setExpanded}
                    setSelectedServiceGroupData={setSelectedServiceGroupData}
                    isExistingUser={selectUserApproach === USER_APPROACH.EXISTING}
                    selectedServiceGroupData={selectedServiceGroupData}
                    searchParam={searchParam}
                    isDisableFormValues={isDisableFormValues}
                  />
                </Grid>
                {!isDisableFormValues && (
                  <>
                    <Divider orientation="vertical" flexItem></Divider>
                    <YourServiceSelection
                      serviceSelectionGrouped={serviceSelectionGrouped}
                      servicePackageSelection={servicePackageSelection}
                      handleServicePackage={handleServicePackage}
                      handleServiceGroup={handleServiceGroup}
                      isExistingUser={selectUserApproach === USER_APPROACH.EXISTING}
                      isServiceAvailable={isServiceAvailable}
                      isFormEditMode={isFormEditMode}
                    />
                  </>
                )}
              </>
            )}
          </>
        </Grid>
      ) : (
        <Grid container sx={AppointmentStyles().servicePackageContainerStyle2}>
          {servicePackagesData && (
            <ServicePackages
              isFormEditMode={isFormEditMode}
              isServiceAvailable={isServiceAvailable}
              handleServicePackage={handleServicePackage}
              servicePackagesData={servicePackagesData}
              servicePackageSelection={servicePackageSelection}
              isServicesTab
            />
          )}
        </Grid>
      )}
    </Box>
  );
};

export default SelectServices;

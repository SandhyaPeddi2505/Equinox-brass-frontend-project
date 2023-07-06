import React, { useEffect, useState } from "react";
import { Box, Button, Divider, Grid, InputAdornment, TextField, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import ServiceGroupTabs from "@pages/appointment/components/serviceTabs";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import YourServiceSelection from "@pages/appointment/components/yourServiceSelections";
import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";
import ServicePackages from "@pages/appointment/table/servicePackages";
import { findServiceElementId, getAllFathers } from "@utils/appointment";
import { USER_APPROACH } from "@config/app-config";

const SelectServices = ({
  clientId,
  defaultServiceGroup,
  selectUserApproach,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  setServiceSelection,
  serviceSelectionGrouped,
  setServiceSelectionGrouped,
  setServicePackageSelection,
  servicePackageSelection
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const serviceGroupsData = useSelector((state) => state.serviceGroupDetails?.data?.data);
  const servicePackagesData = useSelector((state) => state.servicePackage.data?.data);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [isShowServicePackages, setIsShowServicePackages] = useState(false);
  const [expanded, setExpanded] = useState([]);
  const [selectedServiceGroupData, setSelectedServiceGroupData] = useState(null);
  const [searchParam, setSearchParam] = useState(null);
  useEffect(() => {
    if (clientId) dispatch(getServicePackageGroups(clientId));
  }, [clientId]);

  useEffect(() => {
    if (selectedGroupId && serviceGroups?.length) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceGroupData(ServicesByServiceGroupId);
    }
  }, [serviceGroups, selectedGroupId]);

  useEffect(() => {
    if (defaultServiceGroup) {
      setSelectedGroupId(defaultServiceGroup?.serviceGroupId);
    }
  }, [defaultServiceGroup]);

  useEffect(() => {
    if (serviceGroupsData?.length) {
      setServiceGroups(serviceGroupsData);
    }
  }, [serviceGroupsData]);

  useEffect(() => {
    if (serviceSelection?.length || servicePackageSelection?.length) {
      const allServices = serviceSelection.concat(servicePackageSelection);
      let grouped_data = _.groupBy(allServices, "serviceGroupName");
      const modifiedData = Object.keys(grouped_data).map((item) => {
        return {
          serviceGroupName: item,
          serviceGroupId: grouped_data[item][0]?.eventGroupId,
          services: grouped_data[item]
        };
      });
      setServiceSelectionGrouped(modifiedData);
    }
  }, [serviceSelection, servicePackageSelection]);

  const handleServiceGroup = (event, service) => {
    if (event?.stopPropagation) {
      event.stopPropagation();
    }
    if (serviceSelection?.length && serviceSelection.find((e) => e.serviceId === service.serviceId)) {
      if (serviceSelection?.length === 1) {
        setServiceSelectionGrouped([]);
      }
      setServiceSelection((prevSelectedNodes) =>
        prevSelectedNodes.filter((node) => ![service.serviceId].includes(node.serviceId))
      );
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
        servicePackageSelection.splice(index, 1);
        setServicePackageSelection([...servicePackageSelection]);
      }
    }
  };

  const handleSearch = (value) => {
    let nodeIds = [];
    if (value) {
      const listOfIds = findServiceElementId(value, selectedServiceGroupData.services);
      //Collecting all parent ID's to expand the tree
      nodeIds = nodeIds.concat(listOfIds.map((item) => item.parentServiceId));
      getAllFathers(nodeIds[0], selectedServiceGroupData.services, nodeIds);
    }
    setExpanded(nodeIds);

    setSearchParam(value);
  };

  //searching if service is available in direct services/packages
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
          if (eachService.serviceId === serviceId) {
            serviceData = { ...eachService, serviceGroupName: item.serviceGroupName };
            return "";
          } else if (eachService?.services?.length) {
            getServiceDetails(eachService);
          }
        });
      }
      serviceGroupsData.forEach((item) => {
        if (item.services?.length) {
          getServiceDetails(item);
        }
      });
    }
    return serviceData;
  };
  return (
    <Box sx={{ marginLeft: "60px" }}>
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
      <TextField
        size="small"
        fullWidth
        placeholder={locales[language].SEARCH.concat(" ", locales[language].SERVICES)}
        sx={{ justifyContent: "end", width: "32%" }}
        label={locales[language].SEARCH}
        onChange={(e) => handleSearch(e.target.value)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />
      <Button
        sx={
          isShowServicePackages
            ? AppointmentStyles().activeServicePackageButton
            : AppointmentStyles().servicePackageButton
        }
        disabled={selectUserApproach === USER_APPROACH.NEW}
        onClick={() => setIsShowServicePackages(!isShowServicePackages)}
      >
        <Typography sx={{ marginRight: "15px" }}>{locales[language].SERVICE_PACKAGES} </Typography>
        <img src={ServicePackagesIcon} />
      </Button>
      {!isShowServicePackages ? (
        <Grid container sx={{ marginTop: "40px" }}>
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
                isExistingUser={selectUserApproach === USER_APPROACH.EXISTING}
                selectedServiceGroupData={selectedServiceGroupData}
                searchParam={searchParam}
              />
            </Grid>
            <Divider orientation="vertical" flexItem></Divider>
            <YourServiceSelection
              serviceSelectionGrouped={serviceSelectionGrouped}
              servicePackageSelection={servicePackageSelection}
              handleServicePackage={handleServicePackage}
              handleServiceGroup={handleServiceGroup}
              isExistingUser={selectUserApproach === USER_APPROACH.EXISTING}
              isServiceAvailable={isServiceAvailable}
            />
          </>
        </Grid>
      ) : (
        <Grid container sx={{ margin: "40px 0" }}>
          {servicePackagesData && (
            <ServicePackages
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

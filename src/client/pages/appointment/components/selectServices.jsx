import React, { useEffect, useState } from "react";
import { Box, Button, Divider, Grid, InputAdornment, TextField, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import ServiceGroupTabs from "./serviceTabs";
import AppointmentStyles from "../AppointmentStyleConstants";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import YourServiceSelection from "./yourServiceSelections";
import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";
import ServicePackages from "../table/servicePackages";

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
  const [searchParam, setSearchParam] = useState(null);
  const [isShowServicePackages, setIsShowServicePackages] = useState(false);

  useEffect(() => {
    if (clientId) dispatch(getServicePackageGroups(clientId));
  }, [clientId]);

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
    if (serviceSelection?.length) {
      let grouped_data = _.groupBy(serviceSelection, "serviceGroupName");
      const modifiedData = Object.keys(grouped_data).map((item) => {
        return {
          serviceGroupName: item,
          services: grouped_data[item]
        };
      });
      setServiceSelectionGrouped(modifiedData);
    }
  }, [serviceSelection]);

  const handleServiceGroup = (checked, service, selectedServiceData) => {
    if (checked) {
      setServiceSelection((prev) => [
        ...prev,
        {
          ...service,
          ...selectedServiceData
        }
      ]);
    } else {
      if (serviceSelection?.length) {
        const index = serviceSelection.findIndex((item) => item.serviceId === service.serviceId);
        serviceSelection.splice(index, 1);
        if (!serviceSelection.length) {
          setServiceSelectionGrouped([]);
        }
        setServiceSelection([...serviceSelection]);
      } else {
      }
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
        onChange={(e) => setSearchParam(e.target.value)}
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
        disabled={selectUserApproach === "NEW"}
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
                searchParam={searchParam}
                serviceGroups={serviceGroups}
                setSelectedGroupId={setSelectedGroupId}
                selectedGroupId={selectedGroupId}
                serviceSelection={serviceSelection}
                handleServiceGroup={handleServiceGroup}
              />
            </Grid>
            <Divider orientation="vertical" flexItem></Divider>
            <YourServiceSelection
              serviceSelectionGrouped={serviceSelectionGrouped}
              servicePackageSelection={servicePackageSelection}
              handleServicePackage={handleServicePackage}
              handleServiceGroup={handleServiceGroup}
            />
          </>
        </Grid>
      ) : (
        <Grid container sx={{ margin: "40px 0" }}>
          {servicePackagesData && (
            <ServicePackages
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

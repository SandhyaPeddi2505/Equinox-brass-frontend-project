import {
  Box,
  Button,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";

import CollapsibleListItem from "./collapsibleListItem";
import { Search } from "@mui/icons-material";
import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function ServicesList({
  servicesListData,
  openAddNewService,
  setSelectedService,
  selectedService,
  selectedGroupId,
  updatedServiceData,
  setRefreshServiceGroup,
  newlyAddedServiceId,
  setNewlyAddedServiceId,
  disableGroupsFields,
  setDisableGroupFields
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const [serviceAutoCompleteList, setServiceAutoCompleteList] = useState(servicesListData);
  const { language } = globalReducer;
  const [searchService, setSearchService] = useState("");

  useEffect(() => {
    setSearchService("");
    setServiceAutoCompleteList(servicesListData);
  }, [servicesListData, selectedGroupId]);

  const handleChange = (prop) => (event) => {
    setSearchService(event?.target?.value);
    // const filteredServiceList = servicesListData?.filter(({ serviceName }) => {
    //   return serviceName?.toLowerCase()?.includes(event?.target?.value?.toLowerCase());
    // });
    const filterServices = (data, searchText) => {
      if (searchText === "") {
        return data;
      }
      const filtered = data.filter((service) => {
        if (service && service.serviceName) {
          return service.serviceName.toLowerCase().includes(searchText.toLowerCase());
        }
        return false;
      });
      data.forEach((service) => {
        if (service && service?.services && service?.services?.length > 0) {
          const childFiltered = filterServices(service.services, searchText);
          filtered.push(...childFiltered);
        }
      });
      return filtered;
    };
    setServiceAutoCompleteList(filterServices(servicesListData, event?.target?.value) || servicesListData);
  };

  useEffect(() => {
    setServiceAutoCompleteList(servicesListData);
    setRefreshServiceGroup(false);
    return () => {
      setServiceAutoCompleteList([]);

      newlyAddedServiceId && setNewlyAddedServiceId(0);
    };
  }, []);
  const isChildSelected = (service) => {
    const isChildSel =
      service?.services?.length > 0 &&
      service?.services?.filter((s) => {
        if (s.serviceId === selectedService?.serviceId) return s;
      });
    const isGrandChildSel =
      isChildSel?.length > 0 &&
      isChildSel[0]?.services?.some((s) => {
        if (s.serviceId === selectedService?.serviceId) return s;
      });
    return isChildSel?.length > 0 || isGrandChildSel;
  };
  return (
    <Box sx={ServiceStyles().parentBoxList}>
      <Paper variant="outlined" sx={ServiceStyles().serviceListPaper}>
        <Box>
          <List>
            <Box sx={ServiceStyles().listHeaderBox}>
              <Typography sx={ServiceStyles().listHeaderTypograph}>{locales[language].SERVICES}</Typography>
              <Typography sx={ServiceStyles().serviceListHeaderCountBadge}>
                {(serviceAutoCompleteList || servicesListData)?.length || "0"}
              </Typography>
            </Box>
            <Box sx={ServiceStyles().listItemParentBox}>
              <TextField
                size="small"
                id="searchService"
                label={locales[language].SEARCH_SERVICES}
                variant="outlined"
                fullWidth
                value={searchService}
                onChange={handleChange()}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Search sx={{ fontSize: "18px" }} />
                    </InputAdornment>
                  )
                }}
              />
            </Box>
          </List>
          <List sx={ServiceStyles().serviceList}>
            {(serviceAutoCompleteList || servicesListData)?.map((service, index) =>
              service?.services?.length === 0 ? (
                <ListItem
                  pb={0}
                  sx={ServiceStyles().serviceListItem}
                  key={service.serviceName + "_" + service.serviceId}
                  disableGutters
                >
                  <ListItemButton
                    onClick={() => {
                      newlyAddedServiceId && setNewlyAddedServiceId(0);
                      setSelectedService(service);
                    }}
                    disablePadding
                    disableRipple
                    disableFocusRipple
                    sx={ServiceStyles().listItemButton}
                    selected={
                      newlyAddedServiceId > 0
                        ? newlyAddedServiceId === service.serviceId
                        : !!(
                            selectedService?.serviceId === service.serviceId ||
                            (selectedService?.serviceId === undefined && index === 0)
                          )
                    }
                  >
                    {updatedServiceData?.id == service.serviceId ? updatedServiceData.name : service.displayName}
                  </ListItemButton>
                </ListItem>
              ) : (
                <ListItem
                  sx={ServiceStyles().serviceListItemCollapse}
                  key={service.serviceName + "_" + service.serviceId}
                  disableGutters
                >
                  <CollapsibleListItem
                    service={
                      updatedServiceData?.id == service.serviceId ? updatedServiceData.name : service.serviceName
                    }
                    serviceId={service.serviceId}
                    subServices={service.services}
                    setDisableGroupFields={setDisableGroupFields}
                    click={() => {
                      setSelectedService(service);
                    }}
                    setSelectedService={setSelectedService}
                    newlyAddedServiceId={newlyAddedServiceId}
                    selectedService={selectedService}
                    isSelected={
                      newlyAddedServiceId > 0
                        ? newlyAddedServiceId === service.serviceId
                        : !!(
                            selectedService?.serviceId === service.serviceId ||
                            (selectedService?.serviceId === undefined && index === 0)
                          )
                    }
                    isChildSelected={isChildSelected(service)}
                  />
                </ListItem>
              )
            )}
          </List>
        </Box>
        <Button type="submit" sx={ServiceStyles().addServiceButton} onClick={() => openAddNewService(true)}>
          {locales[language].ADD_NEW_SERVICE}
        </Button>
      </Paper>
    </Box>
  );
}

export default ServicesList;

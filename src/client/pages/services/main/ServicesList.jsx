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
  setNewlyAddedServiceId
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
    const filteredServiceList = servicesListData?.filter(({ serviceName }) => {
      return serviceName?.toLowerCase()?.includes(event?.target?.value?.toLowerCase());
    });
    setServiceAutoCompleteList(filteredServiceList || servicesListData);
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
      service?.services.length > 0 &&
      service?.services.filter((s) => {
        if (s.serviceId === selectedService?.serviceId) return s;
      });
    const isGrandChildSel =
      isChildSel.length > 0 &&
      isChildSel[0]?.services?.some((s) => {
        if (s.serviceId === selectedService?.serviceId) return s;
      });
    console.log(isChildSel, isGrandChildSel);
    return isChildSel.length > 0 || isGrandChildSel;
  };
  return (
    <Box sx={ServiceStyles().parentBoxList}>
      <Paper
        variant="outlined"
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          maxHeight: "100vh",
          overflowY: "auto",
          backgroundColor: (theme) => theme.palette.primary.contrastText
        }}
      >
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
                id="searchService"
                label={locales[language].SEARCH_SERVICES}
                variant="outlined"
                fullWidth
                value={searchService}
                onChange={handleChange()}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Search />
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
                          ? true
                          : false
                        : selectedService?.serviceId === service.serviceId ||
                          (selectedService?.serviceId === undefined && index === 0)
                        ? true
                        : false
                    }
                  >
                    {updatedServiceData?.id == service.serviceId ? updatedServiceData.name : service.serviceName}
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
                    click={() => {
                      setSelectedService(service);
                    }}
                    setSelectedService={setSelectedService}
                    newlyAddedServiceId={newlyAddedServiceId}
                    selectedService={selectedService}
                    isSelected={
                      newlyAddedServiceId > 0
                        ? newlyAddedServiceId === service.serviceId
                          ? true
                          : false
                        : selectedService?.serviceId === service.serviceId ||
                          (selectedService?.serviceId === undefined && index === 0)
                        ? true
                        : false
                    }
                    isChildSelected={isChildSelected(service)}
                  />
                </ListItem>
              )
            )}
          </List>
        </Box>
        <Button type="submit" sx={ServiceStyles().addServiceButton} onClick={() => openAddNewService(true)}>
          {locales[language].ADD_SERVICE}
        </Button>
      </Paper>
    </Box>
  );
}

export default ServicesList;

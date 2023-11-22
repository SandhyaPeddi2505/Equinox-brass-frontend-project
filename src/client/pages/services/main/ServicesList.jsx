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
import { useSelector, useDispatch } from "react-redux";
import { getAllFathers } from "@utils/appointment";
import { first as _first, uniq as _uniq } from "lodash";
import refresh from "@assets/images/svg/refresh.svg";
import { showSnackBar } from "@redux/slices/global";
import { refreshServiceCategoryById } from "@redux/slices/services.slice";
import Backdrop from "@components/loader";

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
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    setSearchService("");
    setServiceAutoCompleteList(servicesListData);
  }, [servicesListData, selectedGroupId]);

  const refreshServices = () => {
    setIsLoading(true);
    dispatch(refreshServiceCategoryById(selectedGroupId))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_PRICE_SYNC_SUCCESS,
            type: "success"
          })
        );
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
  };

  const handleChange = (event) => {
    setSearchService(event?.target?.value);
    const parentServiceIdsList = [];
    const filterServices = (data, searchText) => {
      if (searchText === "") {
        return data;
      }
      const filtered = data.filter((service) => {
        if (service?.serviceName) {
          return service.serviceName.toLowerCase().includes(searchText.toLowerCase());
        }
        return false;
      });
      data.forEach((service) => {
        if (service?.services?.length > 0) {
          const childFiltered = filterServices(service.services, searchText);
          filtered.push(...childFiltered);
        }
      });
      return filtered;
    };
    let filteredServices = filterServices(servicesListData, event?.target?.value);
    if (filteredServices?.length) {
      filteredServices.forEach((service) => {
        if (service?.parentServiceId) {
          parentServiceIdsList.push(service?.parentServiceId);
          getAllFathers(service.serviceId, servicesListData, parentServiceIdsList);
        }
      });
      if (parentServiceIdsList?.length) {
        const getParentServices = (data, idList, newData) => {
          data.forEach((element) => {
            if (idList.includes(element?.serviceId)) {
              newData.push(element);
              if (element?.services?.length) {
                getParentServices(element.services, idList, newData);
              }
            }
          });
        };
        const newData = [];
        getParentServices(servicesListData, parentServiceIdsList, newData);
        filteredServices.push(...newData);
      }
      filteredServices = _uniq(filteredServices.filter((item) => !item?.parentServiceId));
    }

    setServiceAutoCompleteList(filteredServices || servicesListData);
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
        if (
          s.serviceId === selectedService?.serviceId ||
          (searchService && s.serviceName.toLowerCase().includes(searchService?.toLowerCase()))
        ) {
          return s;
        }
      });
    const isGrandChildSel =
      isChildSel?.length > 0 &&
      _first(isChildSel)?.services?.some((s) => {
        if (
          s.serviceId === selectedService?.serviceId ||
          (searchService && s.serviceName.toLowerCase().includes(searchService?.toLowerCase()))
        )
          return s;
      });
    return isChildSel?.length > 0 || isGrandChildSel;
  };
  return (
    <Box sx={ServiceStyles().parentBoxList}>
      <Backdrop open={isLoading} />
      <Paper variant="outlined" sx={ServiceStyles().serviceListPaper}>
        <Box>
          <List>
            <Box sx={ServiceStyles().listHeaderBox}>
              <Typography sx={ServiceStyles().listHeaderTypograph}>
                {locales[language].SERVICES}{" "}
                <img
                  src={refresh}
                  style={{ height: "15px", cursor: "pointer", marginLeft: "5px" }}
                  alt="Refresh Services Price"
                  title="Refresh Services Price"
                  onClick={refreshServices}
                />
              </Typography>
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
                onChange={(e) => handleChange(e)}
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
            {serviceAutoCompleteList?.length > 0 || servicesListData?.length > 0
              ? (serviceAutoCompleteList || servicesListData)?.map((service, index) => {
                  if (service) {
                    return !service?.services?.length ? (
                      <ListItem
                        pb={0}
                        sx={ServiceStyles().serviceListItem}
                        key={service?.serviceName + "_" + service?.serviceId}
                        disableGutters
                      >
                        <ListItemButton
                          onClick={() => {
                            newlyAddedServiceId && setNewlyAddedServiceId(0);
                            setSelectedService(service);
                          }}
                          disableRipple
                          sx={ServiceStyles().listItemButton}
                          selected={
                            newlyAddedServiceId > 0
                              ? newlyAddedServiceId === service?.serviceId
                              : !!(
                                  selectedService?.serviceId === service?.serviceId ||
                                  (selectedService?.serviceId === undefined && index === 0)
                                )
                          }
                        >
                          {updatedServiceData?.id == service?.serviceId
                            ? updatedServiceData.name
                            : service?.displayName}
                        </ListItemButton>
                      </ListItem>
                    ) : (
                      <ListItem
                        sx={ServiceStyles().serviceListItemCollapse}
                        key={service?.serviceName + "_" + service?.serviceId}
                        disableGutters
                      >
                        <CollapsibleListItem
                          service={
                            updatedServiceData?.id == service?.serviceId
                              ? updatedServiceData.name
                              : service?.serviceName
                          }
                          serviceId={service?.serviceId}
                          subServices={service?.services}
                          setDisableGroupFields={setDisableGroupFields}
                          click={() => {
                            setSelectedService(service);
                          }}
                          setSelectedService={setSelectedService}
                          newlyAddedServiceId={newlyAddedServiceId}
                          selectedService={selectedService}
                          isSelected={
                            newlyAddedServiceId > 0
                              ? newlyAddedServiceId === service?.serviceId
                              : !!(
                                  selectedService?.serviceId === service?.serviceId ||
                                  (selectedService?.serviceId === undefined && index === 0)
                                )
                          }
                          isChildSelected={isChildSelected(service)}
                          searchParam={searchService}
                          isChildSelectedFunc={isChildSelected}
                        />
                      </ListItem>
                    );
                  }
                })
              : ""}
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

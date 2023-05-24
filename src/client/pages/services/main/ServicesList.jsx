import {
  Autocomplete,
  Badge,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Link,
  List,
  ListItem,
  ListItemButton,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";

import SearchIcon from "@mui/icons-material";
import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";
import { spacing } from "@mui/system";
import { useSelector } from "react-redux";

function ServicesList({ servicesListData, openAddNewService, setSelectedService, selectedService }) {
console.log("🖖 ~ file: ServicesList.jsx:25 ~ ServicesList ~ servicesListData:", selectedService, servicesListData, serviceAutoCompleteList );

  const globalReducer = useSelector((state) => state.globalReducer);
  const [serviceAutoCompleteList, setServiceAutoCompleteList] = useState(servicesListData);
  const { language } = globalReducer;

  const [values, setValues] = React.useState({
    searchService: ""
  });

  const handleChange = (prop) => (event) => {
    const filteredServiceList = servicesListData?.filter(({ serviceName }) => {
      return serviceName?.toLowerCase()?.includes(event?.target?.value?.toLowerCase());
    });
    setServiceAutoCompleteList(filteredServiceList || servicesListData);
  };

  console.log(
    "🖖 ~ file: ServicesList.jsx:27 ~ ServicesList ~ globalReducer:",
    serviceAutoCompleteList,
    servicesListData
  );

  useEffect(() => {
    setServiceAutoCompleteList(servicesListData);
  }, []);

  return (
    <Box sx={ServiceStyles().parentBoxList}>
      <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
        <List>
          <Box sx={ServiceStyles().listHeaderBox}>
            <Typography sx={ServiceStyles().listHeaderTypograph}>{locales[language].SERVICES}</Typography>
            <Typography sx={ServiceStyles().serviceListHeaderCountBadge}>{servicesListData?.length || "0"}</Typography>
          </Box>
          <Box sx={ServiceStyles().listItemParentBox}>
            <TextField
              id="searchService"
              label={locales[language].SEARCH_SERVICES}
              variant="outlined"
              fullWidth
              onChange={handleChange()}
              endAdornment={<InputAdornment position="end"></InputAdornment>}
            />
          </Box>
        </List>
        <List sx={ServiceStyles().serviceList}>
          {(serviceAutoCompleteList || servicesListData)?.map((service) => (
            <ListItem
              sx={
                selectedService?.serviceId === service.serviceId
                  ? ServiceStyles().selectedServiceListItemButton
                  : ServiceStyles().serviceListItem
              }
              key={service.serviceName + "_" + service.serviceId}
              disableGutters
            >
              <ListItemButton
                onClick={() => setSelectedService(service)}
                disablePadding
                disableRipple
                disableFocusRipple
                sx={ServiceStyles().listItemButton}
              >
                {service.serviceName}{" "}
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Button type="submit" sx={ServiceStyles().addServiceButton} onClick={() => openAddNewService(true)}>
          {locales[language].ADD_SERVICE}
        </Button>
      </Paper>
    </Box>
  );
}

export default ServicesList;

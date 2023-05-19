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
  const globalReducer = useSelector((state) => state.globalReducer);
  const [serviceAutoCompleteList, setServiceAutoCompleteList] = useState(servicesListData);
  const { language } = globalReducer;

  const [values, setValues] = React.useState({
    searchService: ""
  });

  const handleChange = (prop) => (event) => {
    const filteredServiceList = servicesListData?.filter(({ name }) => {
      return name?.toLowerCase()?.includes(event?.target?.value?.toLowerCase());
    });
    setServiceAutoCompleteList(filteredServiceList || servicesListData);
  };

  useEffect(() => {
    setServiceAutoCompleteList(servicesListData);
  }, []);

  return (
    <Box sx={ServiceStyles().parentBoxList}>
      <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
        <List>
          <Box sx={{ display: "flex", justifyContent: "space-between", margin: "24px" }}>
            <Typography sx={{ color: (theme) => theme.palette.header.contrastText, fontWeight: "700" }}>
              {locales[language].SERVICES}
            </Typography>
            <Typography
              sx={{
                color: (theme) => theme.palette.secondary.grey,
                fontWeight: "400",
                fontSize: "12px"
              }}
            >
              {servicesListData?.length || "0"}
            </Typography>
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
                selectedService?.id === service.id
                  ? ServiceStyles().selectedServiceListItemButton
                  : ServiceStyles().serviceListItem
              }
              key={service.name + "_" + service.id}
              disableGutters
            >
              <ListItemButton onClick={() => setSelectedService(service)}>{service.name}</ListItemButton>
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

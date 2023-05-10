import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  Autocomplete,
  Badge,
  Box,
  Button,
  Link,
  List,
  ListItem,
  ListItemButton,
  Paper,
  TextField,
  Typography,
  IconButton,
  InputAdornment
} from "@mui/material";
import { spacing } from '@mui/system';
import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";
import SearchIcon from "@mui/icons-material";

function ServicesList({ servicesListData, openAddNewService, setSelectedService, selectedService }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const [serviceAutoCompleteList, setServiceAutoCompleteList] = useState(servicesListData)
  const { language } = globalReducer;

  const [values, setValues] = React.useState({
    searchService: ''
  });

  const handleChange = (prop) => (event) => {
    console.log(event.target.value);
    const filteredServiceList = servicesListData?.filter(({ name }) => {
      return name?.toLowerCase()?.includes(event?.target?.value?.toLowerCase())
    });
    setServiceAutoCompleteList(filteredServiceList || servicesListData)
  };

  useEffect(() => {
    console.log(servicesListData);
    setServiceAutoCompleteList(servicesListData)
  },[])

  console.log(servicesListData);
  return <Box sx={ServiceStyles().parentBoxList}>
    <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
      <List>
        <Box sx={ServiceStyles().listItemParentBox}>
          <Typography sx={{ fontWeight: "bold" }}>
            {locales[language].SERVICES}
          </Typography>
          <Link variant="body1" href="#">
            <Badge badgeContent={servicesListData?.length || "0"} color="primary" />
          </Link>
        </Box>
        <Box sx={ServiceStyles().listItemParentBox}>
          <TextField 
            id="searchService" 
            label={"Search service"} 
            variant="outlined" 
            fullWidth 
            onChange={handleChange()}
            endAdornment={
              <InputAdornment position="end">
              </InputAdornment>
            }/>
        </Box>
      </List>
      <List sx={ServiceStyles().serviceList}>
        {(serviceAutoCompleteList || servicesListData)?.map((service) => (
          <ListItem
            sx={selectedService?.id == service.id ? ServiceStyles().selectedServiceListItemButton : ServiceStyles().serviceListItem}
            key={service.name + '_' + service.id}
            disableGutters>
            <ListItemButton onClick={() => setSelectedService(service)}>
              {service.name}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Button type="submit"
        sx={ServiceStyles().addServiceButton}
        onClick={() => openAddNewService(true)}>
        {locales[language].ADD_SERVICE}
      </Button>
    </Paper>
  </Box>
}

export default ServicesList;

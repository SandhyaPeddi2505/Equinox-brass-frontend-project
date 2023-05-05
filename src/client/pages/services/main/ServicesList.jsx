import React, { useState, useEffect } from "react";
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
  Typography
} from "@mui/material";
import { spacing } from '@mui/system';
import ServiceStyles from "./ServicesStyleConstants";

const ServicesList = ({servicesListData, openAddNewService, setSelectedService, selectedService}) => {
    return <Box sx={ServiceStyles().parentBoxList}>
    <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
      <List>
        <Box sx={ServiceStyles().listItemParentBox}>
          <Typography sx={{ fontWeight: "bold" }}>
            Services
          </Typography>
          <Link variant="body1" href="#">
            <Badge badgeContent={servicesListData?.length || "0"} color="primary" />
          </Link>
        </Box>
        <Autocomplete freeSolo id="servicesAutoComplete" sx={ServiceStyles().serviceAutoComplete} disableClearable
        //options={servicesListData}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search Services"
              options={servicesListData}
              getOptionLabel={(option) => service.name}
              InputProps={{
                ...params.InputProps,
                type: "search"
              }}
            />
          )}
        />
      </List>
      <List sx={ServiceStyles().serviceList}>
      {servicesListData?.map((service) => (
        <ListItem 
          sx={selectedService?.id == service.id ? ServiceStyles().selectedServiceListItemButton : ServiceStyles().serviceListItem}
          key={service.name + '_' + service.id}
          disableGutters>
          <ListItemButton sx={ServiceStyles().serviceListItemButton} onClick={() => setSelectedService(service)}>
          {service.name}
          </ListItemButton>
        </ListItem>
      ))}
      </List>
      <Button type="submit"
        sx={ServiceStyles().addServiceButton}
        onClick={() => openAddNewService(true)}>
        Add Service
      </Button>
    </Paper>
  </Box>
}

export default ServicesList;

import React from "react";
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
  Typography
} from "@mui/material";
import { spacing } from "@mui/system";
import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";

function ServicesList({ servicesListData, openAddNewService, setSelectedService, selectedService }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <Box sx={ServiceStyles().parentBoxList}>
      <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
        <List>
          <Box sx={ServiceStyles().listItemParentBox}>
            <Typography sx={{ fontWeight: "bold" }}>{locales[language].SERVICES}</Typography>
            <Link variant="body1" href="#">
              <Badge
                badgeContent={servicesListData?.length || "0"}
                color="primary"
                sx={{ fontWeight: "400", fontSize: "12px", color: "#84858F" }}
              />
            </Link>
          </Box>
          <Autocomplete
            freeSolo
            id="servicesAutoComplete"
            sx={ServiceStyles().serviceAutoComplete}
            disableClearable
            //options={servicesListData}
            renderInput={(params) => (
              <TextField
                {...params}
                label={locales[language].SEARCH_SERVICES}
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
              sx={
                selectedService?.id == service.id
                  ? ServiceStyles().selectedServiceListItemButton
                  : ServiceStyles().serviceListItem
              }
              key={service.name + "_" + service.id}
              disableGutters
            >
              <ListItemButton sx={ServiceStyles().serviceListItemButton} onClick={() => setSelectedService(service)}>
                {service.name}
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

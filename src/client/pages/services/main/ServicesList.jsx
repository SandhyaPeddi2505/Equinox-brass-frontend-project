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

import React from "react";
import ServiceStyles from "../ServicesStyleConstants";

const ServicesList = ({ servicesListData }) => {
  return (
    <Box sx={ServiceStyles().parentBoxList}>
      <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
        <List>
          <Box sx={ServiceStyles().listItemParentBox}>
            <Typography variant="h6" sx={ServiceStyles().listHeaderTypograph}>
              Services
            </Typography>
            <Link variant="body1" href="#" sx={ServiceStyles().serviceListHeaderCountBadge}>
              <Badge badgeContent={servicesListData?.length || "0"} color="primary" />
            </Link>
          </Box>
          <Autocomplete
            freeSolo
            id="servicesAutoComplete"
            sx={ServiceStyles().serviceAutoComplete}
            disableClearable
            options={servicesListData}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search Services"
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
            <ListItem sx={ServiceStyles().serviceListItem} key={service.name + "_" + service.id} disableGutters>
              <ListItemButton>{service.name}</ListItemButton>
            </ListItem>
          ))}
        </List>
        <Button type="submit" sx={ServiceStyles().addServiceButton}>
          Add Service
        </Button>
      </Paper>
    </Box>
  );
};

export default ServicesList;

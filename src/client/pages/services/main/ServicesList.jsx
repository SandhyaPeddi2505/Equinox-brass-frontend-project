import React from "react";
import {
  Autocomplete,
  Box,
  Link,
  List,
  ListItem,
  ListItemButton,
  Typography,
  TextField,
  Paper,
  Badge,
  Button
} from "@mui/material";
import ServiceStyles from "./ServicesStyleConstants";

const ServicesList = ({ servicesListData }) => {
    return <Box sx={ServiceStyles().parentBoxList}>
    <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
      <List>
        <Box sx={ServiceStyles().listItemParentBox}>
          <Typography variant="h6" sx={ServiceStyles().listHeaderTypograph}>
            Services
          </Typography>
          <Link variant="body1" href="#" sx={ServiceStyles().serviceListHeaderCountBadge}>
            <Badge badgeContent={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]?.length || "0"} color="primary" />
          </Link>
        </Box>
        <Autocomplete freeSolo id="servicesAutoComplete" sx={ServiceStyles().serviceAutoComplete} disableClearable
        options={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]}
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
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((value) => (
        <ListItem 
          sx={ServiceStyles().serviceListItem}
          key={value}
          disableGutters
        >
          <ListItemButton>
          Body Scrub ${value}
          </ListItemButton>
        </ListItem>
      ))}
      </List>
      <Button type="submit"
        sx={ServiceStyles().addServiceButton}>
        Add Service
      </Button>
    </Paper>
  </Box>
}

export default ServicesList;
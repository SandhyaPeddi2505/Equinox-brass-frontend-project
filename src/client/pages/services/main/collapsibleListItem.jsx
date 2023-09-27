import React, { useState } from "react";
import {
  Box,
  Button,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  Paper,
  TextField,
  Typography,
  Collapse,
  ListItemText
} from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ServiceStyles from "./ServicesStyleConstants";
export const GetChildren = (props) => {
  const [isOpen, setOpen] = useState(false);
  const {
    subServices,
    service,
    click,
    setSelectedService,
    newlyAddedServiceId,
    serviceId,
    selectedService,
    isSelected
  } = props;
  const handleClick = () => {
    click();
    setOpen(!isOpen);
  };
  return (
    <>
      <ListItemButton
        disableRipple
        disableElevation
        selected={isSelected}
        sx={ServiceStyles().listItemButtonCollapseSubGroup}
        onClick={handleClick}
      >
        {service}
        {isOpen ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={isOpen} timeout="auto" unmountOnExit>
        <List component="div" disablePadding sx={{ backgroundColor: "#F4F7FC", padding: "12px", margin: "12px 28px" }}>
          {subServices?.map((ss) => (
            <ListItemButton
              disableRipple
              selected={selectedService?.serviceId === ss.serviceId}
              onClick={() => setSelectedService(ss)}
              sx={ServiceStyles().listItemButtonChildrenCollapse}
            >
              {ss.displayName}
            </ListItemButton>
          ))}
        </List>
      </Collapse>
    </>
  );
};

const collapsibleListItem = (props) => {
  const {
    subServices,
    service,
    click,
    setSelectedService,
    newlyAddedServiceId,
    selectedService,
    serviceId,
    isSelected,
    isChildSelected,
    setDisableGroupFields
  } = props;
  const [open, setOpen] = useState(false);
  const handleClick = () => {
    click();
    setOpen(!open);
    setDisableGroupFields(true);
  };
  return (
    <>
      <ListItemButton selected={isSelected} sx={ServiceStyles().listItemButtonCollapse} onClick={handleClick}>
        {service}
        {open || isChildSelected ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse sx={{ marginLeft: "12px" }} in={open || isChildSelected} timeout="auto" unmountOnExit>
        <List
          component="div"
          disablePadding
          sx={{
            listStyle: "none",
            color: "#747474",
            fontSize: "12px"
          }}
        >
          {subServices?.map((ss) => (
            <>
              {ss?.services?.length === 0 && (
                <ListItemButton
                  disableRipple
                  disableElevation
                  selected={selectedService?.serviceId === ss?.serviceId}
                  onClick={() => {
                    setSelectedService(ss);
                    setDisableGroupFields(false);
                  }}
                  sx={ServiceStyles().listItemButtonCollapseSub}
                >
                  {ss.displayName}
                </ListItemButton>
              )}
              {ss?.services?.length > 0 && (
                <GetChildren
                  service={ss?.serviceName}
                  subServices={ss?.services}
                  setSelectedService={setSelectedService}
                  click={() => {
                    setSelectedService(ss);
                    setDisableGroupFields(false);
                  }}
                  newlyAddedServiceId={newlyAddedServiceId}
                  serviceId={ss.serviceId}
                  selectedService={selectedService}
                  isSelected={selectedService?.serviceId === ss.serviceId}
                />
              )}
            </>
          ))}
        </List>
      </Collapse>
    </>
  );
};

export default collapsibleListItem;

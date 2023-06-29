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
  const { subServices, service, click, setSelectedService, newlyAddedServiceId, serviceId, selectedService } = props;
  const handleClick = () => {
    click();
    setOpen(!isOpen);
  };
  return (
    <>
      <ListItemButton
        selected={newlyAddedServiceId === serviceId || selectedService?.serviceId === serviceId}
        sx={ServiceStyles().listItemButton}
        onClick={handleClick}
      >
        {service}
        {isOpen ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={isOpen} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {subServices?.map((ss) => (
            <ListItemButton
              selected={newlyAddedServiceId === ss.serviceId || selectedService?.serviceId === ss.serviceId}
              onClick={() => setSelectedService(ss)}
              sx={ServiceStyles().listItemButton}
            >
              {ss.serviceName}
            </ListItemButton>
          ))}
        </List>
      </Collapse>
    </>
  );
};

const collapsibleListItem = (props) => {
  const { subServices, service, click, setSelectedService, newlyAddedServiceId, selectedService, serviceId } = props;
  const [open, setOpen] = useState(false);
  const handleClick = () => {
    click();
    setOpen(!open);
  };
  return (
    <>
      <ListItemButton
        selected={newlyAddedServiceId === serviceId || selectedService?.serviceId === serviceId}
        sx={ServiceStyles().listItemButton}
        onClick={handleClick}
      >
        {service}
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {subServices?.map((ss) => (
            <>
              {ss.services.length === 0 && (
                <ListItemButton
                  selected={newlyAddedServiceId === ss.serviceId || selectedService?.serviceId === ss.serviceId}
                  onClick={() => setSelectedService(ss)}
                  sx={ServiceStyles().listItemButton}
                >
                  {ss.serviceName}
                </ListItemButton>
              )}
              {ss.services.length > 0 && (
                <GetChildren
                  service={ss.serviceName}
                  subServices={ss.services}
                  setSelectedService={setSelectedService}
                  click={() => {
                    setSelectedService(ss);
                  }}
                  newlyAddedServiceId={newlyAddedServiceId}
                  serviceId={ss.serviceId}
                  selectedService={selectedService}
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

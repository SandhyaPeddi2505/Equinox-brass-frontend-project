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
  const { subServices, service, click, setSelectedService } = props;
  const handleClick = () => {
    click();
    setOpen(!isOpen);
  };
  return (
    <>
      <ListItemButton sx={ServiceStyles().listItemButton} onClick={handleClick}>
        {service}
        {isOpen ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={isOpen} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {subServices?.map((ss) => (
            <ListItemButton onClick={() => setSelectedService(ss)} sx={ServiceStyles().listItemButton}>
              {ss.serviceName}
            </ListItemButton>
          ))}
        </List>
      </Collapse>
    </>
  );
};

const collapsibleListItem = (props) => {
  const { subServices, service, click, setSelectedService } = props;
  const [open, setOpen] = useState(false);
  const handleClick = () => {
    click();
    setOpen(!open);
  };
  return (
    <>
      <ListItemButton sx={ServiceStyles().listItemButton} onClick={handleClick}>
        {service}
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {subServices?.map((ss) => (
            <>
              {ss.subSubServices.length === 0 && (
                <ListItemButton onClick={() => setSelectedService(ss)} sx={ServiceStyles().listItemButton}>
                  {ss.serviceName} 
                </ListItemButton>
              )}
              {ss.subSubServices.length > 0 && (
                <GetChildren
                  service={ss.serviceName}
                  subServices={ss.subSubServices}
                  setSelectedService={setSelectedService}
                  click={() => {
                    setSelectedService(ss);
                  }}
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

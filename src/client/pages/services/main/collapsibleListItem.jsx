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
        sx={ServiceStyles().listItemButtonCollapse}
        onClick={handleClick}
      >
        {service}
        {isOpen ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={isOpen} timeout="auto" unmountOnExit>
        <List
          component="div"
          disablePadding
          sx={{ backgroundColor: "rgba(220, 229, 246, 0.1)", padding: "12px", margin: "12px 30px" }}
        >
          {subServices?.map((ss) => (
            <ListItemButton
              disableRipple
              selected={newlyAddedServiceId === ss.serviceId || selectedService?.serviceId === ss.serviceId}
              onClick={() => setSelectedService(ss)}
              sx={ServiceStyles().listItemButtonChildrenCollapse}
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
        sx={ServiceStyles().listItemButtonCollapse}
        onClick={handleClick}
      >
        {service}
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List
          component="div"
          disablePadding
          sx={{
            listStyle: "none",
            color: "#747474",
            fontSize: "12px",
            position: "relative"
            // "&::before": {
            //   position: "absolute",
            //   content: '""',
            //   display: "block",
            //   height: "122px",
            //   width: "33px",
            //   top: "12px",
            //   left: "2px",
            //   background: "radial-gradient(circle, #DCE5F6 20%, transparent 20%)",
            //   backgroundSize: "25px 25px"
            // },
            // "&:after ": {
            //   position: "absolute",
            //   content: '""',
            //   display: "block",
            //   top: "3px",
            //   left: "14px",
            //   height: "49px",
            //   width: "1px",
            //   background: "#DCE5F6",
            //   marginTop: "12px"
            // }
          }}
        >
          {subServices?.map((ss) => (
            <>
              {ss.services.length === 0 && (
                <ListItemButton
                  disableRipple
                  selected={newlyAddedServiceId === ss.serviceId || selectedService?.serviceId === ss.serviceId}
                  onClick={() => setSelectedService(ss)}
                  sx={ServiceStyles().listItemButtonCollapseSub}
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

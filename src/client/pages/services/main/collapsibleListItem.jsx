import React, { useEffect, useState } from "react";
import { List, ListItemButton, Collapse } from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ServiceStyles from "./ServicesStyleConstants";

export const GetChildren = (props) => {
  const [isOpen, setOpen] = useState(false);
  const { subServices, service, click, setSelectedService, selectedService, isSelected, searchParam, isChildSelected } =
    props;
  const handleClick = () => {
    click();
    setOpen(!isOpen);
  };
  const isSearched = (service) => searchParam && service?.toLowerCase().includes(searchParam?.toLowerCase());

  useEffect(() => {
    if (searchParam) {
      if (isSearched(service) && isChildSelected) {
        setOpen(true);
      } else {
        setOpen(false);
      }
    }
  }, [searchParam, service]);

  return (
    <>
      <ListItemButton
        disableRipple
        selected={isSelected}
        sx={ServiceStyles().listItemButtonCollapseSubGroup}
        onClick={handleClick}
      >
        {service}
        {isOpen || isChildSelected ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={isOpen || isChildSelected} timeout="auto" unmountOnExit>
        <List component="div" disablePadding sx={{ backgroundColor: "#F4F7FC", padding: "12px", margin: "12px 28px" }}>
          {subServices?.length > 0
            ? subServices?.map((ss) => {
                if (ss && (!searchParam || isSearched(service) || isSearched(ss?.serviceName))) {
                  return (
                    <ListItemButton
                      key={ss.serviceId}
                      disableRipple
                      selected={selectedService?.serviceId === ss.serviceId}
                      onClick={() => setSelectedService(ss)}
                      sx={ServiceStyles().listItemButtonChildrenCollapse}
                    >
                      {ss?.displayName}
                    </ListItemButton>
                  );
                }
                return <></>;
              })
            : ""}
        </List>
      </Collapse>
    </>
  );
};

const CollapsibleListItem = (props) => {
  const {
    subServices,
    service,
    click,
    setSelectedService,
    newlyAddedServiceId,
    selectedService,
    isSelected,
    isChildSelected,
    setDisableGroupFields,
    searchParam,
    isChildSelectedFunc
  } = props;
  const [open, setOpen] = useState(false);
  const isSearched = (service) => searchParam && service?.toLowerCase().includes(searchParam?.toLowerCase());

  const handleClick = () => {
    click();
    setOpen(!open);
    setDisableGroupFields(true);
  };
  const isSubServicesSearched = (service) => {
    const isChildSel =
      service?.services?.length > 0 &&
      service?.services?.filter((s) => {
        if (searchParam && s.serviceName.toLowerCase().includes(searchParam?.toLowerCase())) {
          return s;
        }
        if (s.services?.length) {
          return isSubServicesSearched(s);
        }
      });
    return isChildSel?.length > 0;
  };
  const isChildServiceSelected = isChildSelected || isSubServicesSearched({ services: subServices });
  const isOpenCollapse = open || isChildServiceSelected;
  useEffect(() => {
    if (searchParam) {
      if (isSearched(service) && isChildServiceSelected) {
        setOpen(true);
      } else {
        setOpen(false);
      }
    }
  }, [searchParam, service, isChildServiceSelected]);
  return (
    <>
      <ListItemButton selected={isSelected} sx={ServiceStyles().listItemButtonCollapse} onClick={handleClick}>
        {service}
        {isOpenCollapse ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse sx={{ marginLeft: "12px" }} in={isOpenCollapse} timeout="auto" unmountOnExit>
        <List
          component="div"
          disablePadding
          sx={{
            listStyle: "none",
            color: "#747474",
            fontSize: "12px"
          }}
        >
          {subServices?.length > 0
            ? subServices?.map((ss) => {
                if (ss) {
                  return (
                    <>
                      {!ss?.services?.length &&
                        (!searchParam || isSearched(service) || isSearched(ss?.serviceName)) && (
                          <ListItemButton
                            key={ss?.serviceId}
                            disableRipple
                            selected={selectedService?.serviceId === ss?.serviceId}
                            onClick={() => {
                              setSelectedService(ss);
                              setDisableGroupFields(false);
                            }}
                            sx={ServiceStyles().listItemButtonCollapseSub}
                          >
                            {ss?.displayName}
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
                          searchParam={searchParam}
                          isChildSelected={isChildSelectedFunc(ss)}
                        />
                      )}
                    </>
                  );
                }
              })
            : ""}
        </List>
      </Collapse>
    </>
  );
};

export default CollapsibleListItem;

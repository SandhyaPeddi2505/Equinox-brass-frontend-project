// import packages
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Drawer, Box, Toolbar, Divider, List, ListItem, ListItemButton } from "@mui/material";
import SidebarStyleConstants from "../sidebar/sidebarStyleConstants";
import dashboardIcon from "@assets/images/svg/dashboard-icon-grey.svg";
import schedulerIcon from "@assets/images/svg/scheduler-icon-grey.svg";
import servicesIcon from "@assets/images/svg/services-icon-grey.svg";
import equipmentIcon from "@assets/images/svg/equipment-icon-grey.svg";

import dtLogo from "@assets/images/dt-gradient-logo.png";
// import redux actions
import { fetchUserPermissions } from "@redux/slices/permissions";

// import constants
import { getActiveMenu } from "@config/app-config";
import { MENU_LIST } from "./sidebar";

// import css
import "./sidebar.scss";

const Sidebar = ({ toggleSidebar, handleDrawerToggle, drawerWidth, IsHidden }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userPermissions = useSelector((state) => state?.userPermissions);

  const [active, setActive] = useState([]);
  const [sideNavMenus, setSideNavMenus] = useState([]);

  const activeMenu = getActiveMenu(location);
  const currentMenu = sideNavMenus?.find((menus) => menus?.submenu?.some((subMenu) => subMenu?.route === activeMenu));

  useEffect(() => {
    setActive([activeMenu, currentMenu?.menu?.route]);
  }, [activeMenu, currentMenu]);

  // FOR DISPATCHING THE FETCH USER PERMISSIONS
  useEffect(() => {
    !IsHidden && dispatch(fetchUserPermissions(3396));
  }, [dispatch, IsHidden]);

  // FOR GETTING THE MENUS BASED ON USER PERMISSIONS
  useEffect(() => {
    setSideNavMenus(MENU_LIST(userPermissions?.permissions || []));
  }, [userPermissions]);

  if (IsHidden) {
    return null;
  }

  const drawer = () => {
    return (
      <>
        <List>
          <ListItem sx={{ justifyContent: "center" }}>
            <Box sx={{ maxWidth: { xs: "14rem", md: "18rem" } }}>
              <img src={dtLogo} alt="logo-icon" style={{ marginTop: "36px", width: "44px", marginBottom: "36px" }} />
            </Box>
          </ListItem>
        </List>
        <List>
          <ListItem
            sx={{
              justifyContent: "center",
              color: (theme) => theme.palette.header.contrastText,
              fontWeight: "500",
              fontSize: "15px"
            }}
          >
            MENU
          </ListItem>
        </List>
        <List>
          <ListItem sx={{ paddingTop: "26px", paddingBottom: "26px" }}>
            <ListItemButton sx={{ justifyContent: "center", p: 0 }}>
              <img src={dashboardIcon} alt="dashboard-icon" width="24" height="24" />
            </ListItemButton>
          </ListItem>
          <ListItem sx={{ paddingTop: "26px", paddingBottom: "26px" }}>
            <ListItemButton sx={{ justifyContent: "center", p: 0 }}>
              <img src={schedulerIcon} alt="scheduler-icon" width="24" height="24" />
            </ListItemButton>
          </ListItem>
          <ListItem sx={{ paddingTop: "26px", paddingBottom: "26px" }}>
            <ListItemButton sx={{ justifyContent: "center", p: 0 }}>
              <img src={servicesIcon} alt="services-icon" width="24" height="24" />
            </ListItemButton>
          </ListItem>
          <ListItem sx={{ paddingTop: "26px", paddingBottom: "26px" }}>
            <ListItemButton sx={{ justifyContent: "center", p: 0 }}>
              <img src={equipmentIcon} alt="equipment-icon" width="24" height="24" />
            </ListItemButton>
          </ListItem>
        </List>
        <Toolbar />
      </>
    );
  };

  return (
    <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="mailbox folders">
      <Drawer
        className="mui-sidebar"
        container={document.body}
        variant="temporary"
        open={toggleSidebar}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true // Better open performance on mobile.
        }}
        sx={{
          display: { sm: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth, overflowY: "hidden" }
        }}
      >
        {drawer()}
      </Drawer>
      <Drawer
        className="mui-sidebar"
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },

          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth, overflowY: "hidden" }
        }}
        open
      >
        {drawer()}
      </Drawer>
    </Box>
  );
};

export default Sidebar;

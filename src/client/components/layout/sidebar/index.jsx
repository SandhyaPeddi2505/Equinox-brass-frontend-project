// import packages
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Drawer,
  Box,
  Toolbar,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon
} from "@mui/material";
import dashboardIcon from "@assets/images/svg/dashboard-icon-grey.svg";
import schedulerIcon from "@assets/images/svg/scheduler-icon-grey.svg";
import servicesIcon from "@assets/images/svg/services-icon-grey.svg";
import equipmentIcon from "@assets/images/svg/equipment-icon-grey.svg";
import adminIconGrey from "@assets/images/svg/admin-icon-grey.svg";
import downArrow from "@assets/images/svg/down-arrow.svg";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import dtLogo from "@assets/images/dt-gradient-logo.png";

// import css
import "./sidebar.scss";

const Sidebar = ({ toggleSidebar, handleDrawerToggle, drawerWidth, IsHidden }) => {
  const [open, setOpen] = React.useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activeMenu, setActive] = useState(null);
  const [activeSubMenu, setActiveSub] = useState(null);
  const navigations = useSelector((state) => state.navigationMenus?.menus);

  const menuIcons = {
    Dashboard: dashboardIcon,
    Scheduler: schedulerIcon,
    Services: servicesIcon,
    Admin: adminIconGrey
  };
  const handleNavigate = (link, target, id, subId) => {
    setActive(id);
    setActiveSub(subId);
    if (toggleSidebar) handleDrawerToggle();
    if (target === "_blank" || link.includes("http")) {
      window.open(link);
    } else {
      navigate(link);
    }
  };

  if (IsHidden) {
    return null;
  }

  const drawer = () => {
    return (
      <>
        <List>
          <ListItem sx={{ justifyContent: "center" }}>
            <Box sx={{ maxWidth: { xs: "14rem", md: "18rem" } }}>
              <img src={dtLogo} alt="logo-icon" style={{ marginTop: "18px", width: "44px", marginBottom: "0" }} />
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
          {navigations &&
            navigations?.menu?.map((dt) => {
              return dt?.submenu?.length === 0 ? (
                <ListItem sx={{ p: 0 }}>
                  <ListItemButton
                    selected={activeMenu === dt.id}
                    onClick={() => handleNavigate(dt.route, null, dt.id, null)}
                    sx={{ justifyContent: "center", paddingTop: "26px", paddingBottom: "26px" }}
                  >
                    <img src={menuIcons[dt.name]} alt="dashboard-icon" width="24" height="24" />
                  </ListItemButton>
                </ListItem>
              ) : (
                <ListItem sx={{ p: 0 }}>
                  <Box
                    sx={{
                      justifyContent: "center",
                      width: "149px",
                      bgcolor: open ? "rgba(255, 255, 255, 1)" : null,
                      pb: open ? 2 : 0
                    }}
                  >
                    <ListItemButton
                      alignItems="flex-start"
                      onClick={() => {
                        setOpen(!open);
                      }}
                      sx={{
                        paddingTop: "26px",
                        paddingBottom: open ? "0" : "26px",
                        "&:hover, &:focus": { "& svg": { opacity: open ? 1 : 0 } }
                      }}
                    >
                      <ListItemText
                        primary={<img src={menuIcons[dt.name]} />}
                        primaryTypographyProps={{
                          fontSize: 15,
                          fontWeight: "medium",
                          lineHeight: "20px",
                          mb: "2px",
                          color: "#000",
                          textAlign: "center"
                        }}
                        sx={{ my: 0 }}
                      />
                      <img
                        src={downArrow}
                        style={{
                          mr: -1,
                          transform: open ? "rotate(-180deg)" : "rotate(0)",
                          transition: "0.2s",
                          marginTop: "10px"
                        }}
                      />
                      {/* <KeyboardArrowDown /> */}
                    </ListItemButton>
                    {open &&
                      dt?.submenu?.map((item) => (
                        <ListItemButton
                          key={item.id}
                          sx={{ py: 0, minHeight: 32, color: "#737485" }}
                          selected={activeSubMenu === item.id}
                          onClick={() => handleNavigate(item.route, null, null, item.id)}
                        >
                          <ListItemIcon sx={{ color: "inherit", minWidth: "32px" }}>
                            <FiberManualRecordRoundedIcon sx={{ fontSize: "5px" }} />
                            <Divider orientation="vertical" />
                          </ListItemIcon>
                          <ListItemText
                            primary={item.name}
                            primaryTypographyProps={{ fontSize: 14, fontWeight: "medium" }}
                          />
                        </ListItemButton>
                      ))}
                  </Box>
                </ListItem>
              );
            })}
        </List>
        <Toolbar />
      </>
    );
  };

  return (
    <Box component="nav" sx={{ width: { lg: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="mailbox folders">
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
          display: { sm: "block", md: "block", lg: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth, overflowY: "hidden" }
        }}
      >
        {drawer()}
      </Drawer>
      <Drawer
        className="mui-sidebar"
        variant="permanent"
        sx={{
          display: { sm: "none", md: "none", lg: "block" },

          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: { sm: "10px", md: "10px", lg: drawerWidth },
            overflowY: "hidden"
          }
        }}
        open
      >
        {drawer()}
      </Drawer>
    </Box>
  );
};

export default Sidebar;

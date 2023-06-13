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
import SidebarStyleConstants from "../sidebar/sidebarStyleConstants";
import dashboardIcon from "@assets/images/svg/dashboard-icon-grey.svg";
import schedulerIcon from "@assets/images/svg/scheduler-icon-grey.svg";
import servicesIcon from "@assets/images/svg/services-icon-grey.svg";
import equipmentIcon from "@assets/images/svg/equipment-icon-grey.svg";
import adminIconGrey from "@assets/images/svg/admin-icon-grey.svg";
import downArrow from "@assets/images/svg/down-arrow.svg";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import dtLogo from "@assets/images/dt-gradient-logo.png";
import { fetchNavigationMenu, getUserData } from "@redux/slices/navigationMenuSlice";
// import redux actions
import { fetchUserPermissions } from "@redux/slices/permissions";
import { usePermissionContext } from "../../../context/navigationMenus";
// import constants
import { getActiveMenu } from "@config/app-config";
import { MENU_LIST } from "./sidebar";

// import css
import "./sidebar.scss";
const data = [
  {
    icon: (
      <>
        <FiberManualRecordRoundedIcon sx={{ fontSize: "5px" }} />
        <Divider orientation="vertical" />
      </>
    ),
    label: "User",
    route: "/users"
  },
  {
    icon: (
      <>
        <FiberManualRecordRoundedIcon sx={{ fontSize: "5px" }} />
        <Divider orientation="vertical" />
      </>
    ),
    label: "Roles",
    route: "/roles/main"
  },
  {
    icon: (
      <>
        <FiberManualRecordRoundedIcon sx={{ fontSize: "5px" }} />
        <Divider orientation="vertical" />
      </>
    ),
    label: "Locations",
    route: "/locations"
  },
  {
    icon: (
      <>
        <FiberManualRecordRoundedIcon sx={{ fontSize: "5px" }} />
        <Divider orientation="vertical" />
      </>
    ),
    label: "Clients",
    route: "/client"
  },
  {
    icon: (
      <>
        <FiberManualRecordRoundedIcon sx={{ fontSize: "5px" }} />
        <Divider orientation="vertical" />
      </>
    ),
    label: "Inventory",
    route: "/users"
  },
  {
    icon: (
      <>
        <FiberManualRecordRoundedIcon sx={{ fontSize: "5px" }} />
        <Divider orientation="vertical" />
      </>
    ),
    label: "Practitioner",
    route: "/practitioner"
  }
];
const Sidebar = ({ toggleSidebar, handleDrawerToggle, drawerWidth, IsHidden }) => {
  const [open, setOpen] = React.useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userPermissions = useSelector((state) => state?.userPermissions);

  const [active, setActive] = useState([]);
  const [sideNavMenus, setSideNavMenus] = useState([]);

  const activeMenu = getActiveMenu(location);
  const currentMenu = sideNavMenus?.find((menus) => menus?.submenu?.some((subMenu) => subMenu?.route === activeMenu));
  // const navigations = useSelector((state) => state.navigationMenus);
  // useEffect(() => {
  //   dispatch(getUserData()).then((resp) => {
  //     console.log("sidebar", resp);
  //     dispatch(fetchNavigationMenu()).then((res) => {
  //       console.log(res);
  //       // setNavigations("sidebar", res.payload);
  //     });
  //   });
  // }, [[fetchNavigationMenu, getUserData]]);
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

  const { navigations } = usePermissionContext();
  console.log(navigations);

  const dataMenu = [
    {
      menu: [
        {
          id: 1,
          name: "Dashboard",
          route: "/dashboard",
          hasPermission: true,
          submenu: []
        },
        {
          id: 2,
          name: "Scheduler",
          route: "/users",
          hasPermission: true,
          submenu: []
        },
        {
          id: 3,
          name: "Services",
          route: "/services",
          hasPermission: true,
          submenu: []
        },
        {
          id: 4,
          name: "Admin",
          // route: "/home",
          hasPermission: true,
          submenu: [
            {
              id: 1,
              name: "Users",
              route: "/users",
              hasPermission: true
            },
            {
              id: 2,
              name: "Roles",
              route: "/roles/main",
              hasPermission: true
            },
            {
              id: 7,
              name: "Locations",
              route: "/locations",
              hasPermission: true
            },
            {
              id: 8,
              name: "Clients",
              route: "/client",
              hasPermission: true
            },
            {
              id: 9,
              name: "Inventory",
              route: "/home",
              hasPermission: true
            },
            {
              id: 10,
              name: "Practitioner",
              route: "/practitioner",
              hasPermission: true
            }
          ]
        }
      ]
    }
  ];

  const menuIcons = {
    Dashboard: dashboardIcon,
    Scheduler: schedulerIcon,
    Services: servicesIcon,
    Admin: adminIconGrey
  };
  const handleNavigate = (link, target) => {
    if (toggleSidebar) handleDrawerToggle();
    if (target === "_blank" || link.includes("http")) {
      window.open(link);
    } else {
      navigate(link);
    }
  };

  const drawer = () => {
    // console.log(usePermissionContext());
    // console.log(navigations, "Navigations");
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
          {dataMenu[0].menu.map((dt) => {
            return dt.submenu.length < 1 ? (
              <ListItem sx={{ p: 0 }}>
                <ListItemButton
                  onClick={() => handleNavigate(dt.route)}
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
                    onClick={() => setOpen(!open)}
                    sx={{
                      paddingTop: "26px",
                      paddingBottom: open ? "0" : "26px",
                      "&:hover, &:focus": { "& svg": { opacity: open ? 1 : 0 } }
                    }}
                  >
                    <ListItemText
                      primary={
                        <>
                          <img src={menuIcons[dt.name]} />
                        </>
                      }
                      primaryTypographyProps={{
                        fontSize: 15,
                        fontWeight: "medium",
                        lineHeight: "20px",
                        mb: "2px",
                        color: "#000",
                        textAlign: "center"
                      }}
                      // secondary="Authentication, Firestore Database, Realtime Database, Storage, Hosting, Functions, and Machine Learning"
                      // secondaryTypographyProps={{
                      //   noWrap: true,
                      //   fontSize: 12,
                      //   lineHeight: "16px",
                      //   color: open ? "rgba(0,0,0,0)" : "#737485"
                      // }}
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
                    dt.submenu.map((item) => (
                      <ListItemButton
                        key={item.id}
                        sx={{ py: 0, minHeight: 32, color: "#737485" }}
                        onClick={() => handleNavigate(item.route)}
                      >
                        <ListItemIcon sx={{ color: "inherit", minWidth: "32px" }}>{item.icon}</ListItemIcon>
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
          <ListItem sx={{ p: 0 }}>
            <ListItemButton sx={{ justifyContent: "center", paddingTop: "26px", paddingBottom: "26px" }}>
              <img src={dashboardIcon} alt="dashboard-icon" width="24" height="24" />
            </ListItemButton>
          </ListItem>
          <ListItem sx={{ p: 0 }}>
            <ListItemButton sx={{ justifyContent: "center", paddingTop: "26px", paddingBottom: "26px" }}>
              <img src={schedulerIcon} alt="scheduler-icon" width="24" height="24" />
            </ListItemButton>
          </ListItem>
          <ListItem sx={{ p: 0 }}>
            <ListItemButton sx={{ justifyContent: "center", paddingTop: "26px", paddingBottom: "26px" }}>
              <img src={servicesIcon} alt="services-icon" width="24" height="24" />
            </ListItemButton>
          </ListItem>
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
                onClick={() => setOpen(!open)}
                sx={{
                  paddingTop: "26px",
                  paddingBottom: open ? "0" : "26px",
                  "&:hover, &:focus": { "& svg": { opacity: open ? 1 : 0 } }
                }}
              >
                <ListItemText
                  primary={
                    <>
                      <img src={adminIconGrey} />
                    </>
                  }
                  primaryTypographyProps={{
                    fontSize: 15,
                    fontWeight: "medium",
                    lineHeight: "20px",
                    mb: "2px",
                    color: "#000",
                    textAlign: "center"
                  }}
                  // secondary="Authentication, Firestore Database, Realtime Database, Storage, Hosting, Functions, and Machine Learning"
                  // secondaryTypographyProps={{
                  //   noWrap: true,
                  //   fontSize: 12,
                  //   lineHeight: "16px",
                  //   color: open ? "rgba(0,0,0,0)" : "#737485"
                  // }}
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
                data.map((item) => (
                  <ListItemButton
                    key={item.label}
                    sx={{ py: 0, minHeight: 32, color: "#737485" }}
                    onClick={() => handleNavigate(item.route)}
                  >
                    <ListItemIcon sx={{ color: "inherit", minWidth: "32px" }}>{item.icon}</ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ fontSize: 14, fontWeight: "medium" }}
                    />
                  </ListItemButton>
                ))}
            </Box>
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

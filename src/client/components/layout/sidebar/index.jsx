// import packages
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Drawer,
  Typography,
  Box,
  Toolbar,
  Link,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon
} from "@mui/material";
import dashboardIcon from "@assets/images/svg/dashboard-icon-grey.svg";
import schedulerIcon from "@assets/images/svg/scheduler-icon-grey.svg";
import servicesIcon from "@assets/images/svg/services-icon-grey.svg";
import adminIconGrey from "@assets/images/svg/admin-icon-grey.svg";
import dashboardIconHover from "@assets/images/svg/dashboard-hover-icon.svg";
import schedulerIconHover from "@assets/images/svg/scheduler-hover-icon.svg";
import servicesIconHover from "@assets/images/svg/services-hover-icon.svg";
import adminIconHover from "@assets/images/svg/admin-hover-icon.svg";
import sidebarProfilePic from "@assets/images/svg/sidebar-profile-pic.svg";
import downArrow from "@assets/images/svg/down-arrow.svg";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import dtLogo from "@assets/images/dt-gradient-logo.png";
import { triggerLogout } from "@config/msal-auth";

// import css
import "./sidebar.scss";

const Sidebar = ({ toggleSidebar, handleDrawerToggle, drawerWidth, IsHidden }) => {
  // On mouse hover text
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseOver = () => {
    setIsHovering(true);
  };

  const handleMouseOut = () => {
    setIsHovering(false);
  };

  const [open, setOpen] = React.useState(false);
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
  const menuIconsHover = {
    Dashboard: dashboardIconHover,
    Scheduler: schedulerIconHover,
    Services: servicesIconHover,
    Admin: adminIconHover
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
  const getStyle = (name) => {
    return {
      backgroundImage: `url(${menuIcons[name]})`,
      backgroundRepeat: "no-repeat",
      backgroundSize: "23px",
      backgroundPosition: "center",
      height: "23px",
      width: "23px",
      ".hide": {
        display: "none",
        background: "linear-gradient(55deg, #24C6DC 0%, #7537C5 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        textFillColor: "transparent",
        fontWeight: "500",
        fontSize: "12px",
        marginTop: "62px"
      },
      "&:hover": {
        backgroundImage: `url(${menuIconsHover[name]})`,
        backgroundColor: "transparent",
        ".hide": {
          display: "block"
        }
      },
      justifyContent: "center",
      paddingTop: "26px",
      paddingBottom: "44px",
      "&.Mui-selected": {
        backgroundImage: `url(${menuIconsHover[name]})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "23px",
        backgroundPosition: "center top 18px",
        border: "10px solid",
        borderImageSlice: "1",
        borderWidth: "9px",
        borderRight: 0,
        borderTop: 0,
        borderBottom: 0,
        borderImageSource: "linear-gradient(55deg, #24C6DC 0%, #7537C5 100%)",
        backgroundColor: "#fff",
        "&:hover": {
          backgroundColor: "#fff",
          ".hide": {
            display: "none"
          }
        }
      }
    };
  };
  const getStyleAdmin = (name) => {
    return {
      backgroundImage: `url(${menuIcons[name]})`,
      backgroundRepeat: "no-repeat",
      backgroundSize: "23px",
      backgroundPosition: "center",
      height: "23px",
      "&:hover": {
        backgroundImage: `url(${menuIconsHover[name]})`,
        ".hide": {
          display: "block"
        }
      },
      justifyContent: "center",
      paddingTop: "26px",
      paddingBottom: "44px",
      "&.Mui-selected": {
        backgroundImage: `url(${menuIconsHover[name]})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "23px",
        backgroundPosition: "center top 18px",
        paddingTop: "12px",
        border: "10px solid",
        borderImageSlice: "1",
        borderWidth: "9px",
        borderRight: 0,
        borderTop: 0,
        borderBottom: 0,
        borderImageSource: "linear-gradient(55deg, #24C6DC 0%, #7537C5 100%)",
        backgroundColor: "#fff",
        "&:hover": { backgroundColor: "#fff" },
        ".hide": {
          display: "none"
        }
      }
    };
  };
  const logout = () => {
    triggerLogout();
  };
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
              fontSize: "15px",
              padding: "0 16px"
              // fontFamily: (theme) => theme.typography.fontFamilyInter
            }}
          >
            MENU
          </ListItem>
        </List>
        <List
          sx={{
            maxHeight: "745px",
            overflowY: "scroll",
            msOverflowStyle: "move",
            // "&::-webkit-scrollbar": {
            //   display: "none"
            // },
            scrollbarWidth: "4px",
            scrollbarHeight: "8px"
          }}
        >
          {navigations &&
            navigations?.menu?.map((dt) => {
              return dt?.submenu?.length === 0 ? (
                <ListItem
                  sx={{
                    p: 0
                  }}
                >
                  <ListItemButton
                    className="myDIV"
                    selected={activeMenu === dt.id}
                    onClick={() => handleNavigate(dt.route, null, dt.id, null)}
                    sx={getStyle(dt.name)}
                  >
                    <>
                      {activeMenu === dt.id && (
                        <Box sx={{ backgroundColor: "transparent", marginTop: "52px" }}>
                          <Typography
                            sx={{
                              background: "linear-gradient(55deg, #24C6DC 0%, #7537C5 100%)",
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              backgroundClip: "text",
                              textFillColor: "transparent",
                              fontWeight: "500",
                              fontSize: "12px"
                            }}
                          >
                            {dt.name}
                          </Typography>
                        </Box>
                      )}
                    </>
                    <Box className="hide">{dt.name}</Box>
                  </ListItemButton>
                </ListItem>
              ) : (
                <ListItem sx={{ p: 0 }}>
                  <Box
                    sx={{
                      justifyContent: "center",
                      width: "149px",
                      bgcolor: open ? "rgba(255, 255, 255, 1)" : null
                    }}
                  >
                    <ListItemButton
                      alignItems="flex-start"
                      onClick={() => {
                        setOpen(!open);
                      }}
                      sx={{
                        justifyContent: "space-evenly",
                        paddingRight: "3px",
                        "&:hover, &:focus": { "& svg": { opacity: open ? 1 : 0 }, backgroundColor: "transparent" },
                        "&.Mui-selected": {
                          border: "10px solid",
                          borderImageSlice: "1",
                          borderWidth: "9px",
                          borderRight: 0,
                          borderTop: 0,
                          borderBottom: 0,
                          borderImageSource: "linear-gradient(55deg, #24C6DC 0%, #7537C5 100%)",
                          backgroundColor: "#fff"
                        }
                      }}
                    >
                      <ListItemText
                        primary={<Box component="div" sx={getStyleAdmin(dt.name)}></Box>}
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
                          marginTop: "34px"
                        }}
                      />
                    </ListItemButton>
                    {open &&
                      dt?.submenu?.map((item) => (
                        <List
                          key={item.id}
                          selected={activeSubMenu === item.id}
                          onClick={() => handleNavigate(item.route, null, null, item.id)}
                          sx={{
                            listStyle: "none",
                            color: "#747474",
                            fontSize: "12px",
                            position: "relative",
                            "&::before": {
                              position: "absolute",
                              content: '""',
                              display: "block",
                              height: "22px",
                              width: "33px",
                              top: "6px",
                              left: "22px",
                              background: "radial-gradient(circle, #DCE5F6 20%, transparent 20%)",
                              backgroundSize: "25px 25px"
                            },
                            "&:after ": {
                              position: "absolute",
                              content: '""',
                              display: "block",
                              top: "0px",
                              left: "34px",
                              height: "45px",
                              width: "1px",
                              background: "#DCE5F6",
                              marginTop: "18px"
                            },
                            "&:last-child": {
                              "&:after": {
                                height: "0px",
                                marginTop: "0px",
                                width: "0px",
                                background: "#fff"
                              }
                            }
                          }}
                        >
                          <ListItem
                            sx={{
                              padding: "4px 12px"
                            }}
                          >
                            <Link
                              sx={{
                                fontSize: "12px",
                                color: "gray",
                                marginLeft: "38px",
                                textDecoration: "none",
                                cursor: "pointer",
                                fontWeight: "500"
                              }}
                            >
                              {item.name}
                            </Link>
                          </ListItem>
                        </List>
                      ))}
                  </Box>
                </ListItem>
              );
            })}
        </List>
        <List onClick={() => logout()}>
          <ListItem sx={{ justifyContent: "center", cursor: "pointer" }}>
            <img src={sidebarProfilePic} />
          </ListItem>
          <ListItem
            sx={{
              justifyContent: "center",
              color: "#E56D8D",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer"
            }}
          >
            Logout
          </ListItem>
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

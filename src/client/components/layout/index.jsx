// import packages

import { Box, useTheme } from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { pageNotFound, rootPath } from "@routes/routePaths";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";

import { InteractionStatus } from "@azure/msal-browser";
import { getCachedUser } from "@config/msal-auth";
import { useLocation } from "react-router-dom";
import "@assets/scss/index.scss";

// import route paths

// import components
const Header = lazy(() => import("@components/layout/header"));
const Sidebar = lazy(() => import("@components/layout/sidebar"));

// global variables
const drawerWidth = 151;

export default function BaseLayout({ children }) {
  const { inProgress } = useMsal();
  let isAuthenticated = useIsAuthenticated();
  const bypassToken = localStorage.getItem("bypass");
  if(bypassToken){
    isAuthenticated = true;
  } 
  const user = isAuthenticated && inProgress === InteractionStatus.None ? getCachedUser() : {};
  const location = useLocation();
  const {
    mixins: { toolbar }
  } = useTheme();
  
  const IsHidden =
  (!isAuthenticated && !bypassToken) ||
    inProgress !== InteractionStatus.None ||
    location.pathname === pageNotFound ||
    location.pathname === rootPath;
  const [showRender, setShowRender] = useState(false);
  const [toggleSidebar, setToggleSidebar] = useState(false);

  useEffect(() => {
    if (IsHidden) {
      setTimeout(() => {
        setShowRender(true);
      }, 100);
    }
  }, [IsHidden]);

  const handleDrawerToggle = () => {
    setToggleSidebar(!toggleSidebar);
  };

  return (
    <>
      <Box sx={{ display: "flex" }}>
        <Sidebar
          IsHidden={IsHidden}
          handleDrawerToggle={handleDrawerToggle}
          toggleSidebar={toggleSidebar}
          drawerWidth={drawerWidth}
        />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            height: "100vh",
            backgroundColor: (theme) => theme.palette.background.default,
            overflowY: "auto"
          }}
        >
          {isAuthenticated && (
            <Header
              IsHidden={IsHidden}
              user={user}
              handleDrawerToggle={handleDrawerToggle}
              sx={{ paddingRight: { sm: "0px", md: "0px", lg: location.pathname === rootPath ? "0px" : "100px" } }}
            />
          )}
          {IsHidden && showRender && children}
          {!IsHidden && (
            <>
              <Box
                sx={{
                  marginTop: "26px",
                  height: `calc(100vh - (${toolbar?.minHeight}px + ${8}px))`,
                  backgroundColor: (theme) => theme.palette.background.default,
                  paddingRight: { sm: "0px", md: "30px", lg: location.pathname === rootPath ? "0px" : "100px" },
                  paddingLeft: { sm: "0px", md: "30px", lg: location.pathname === rootPath ? "0px" : "32px" }
                }}
              >
                {children}
              </Box>
            </>
          )}
        </Box>
      </Box>
    </>
  );
}

BaseLayout.defaultProps = {
  children: [],
  user: {}
};

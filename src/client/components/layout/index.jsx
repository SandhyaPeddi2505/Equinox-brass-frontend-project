// import packages

import { Box, useTheme } from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { pageNotFound, rootPath } from "@routes/routePaths";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";

import { InteractionStatus } from "@azure/msal-browser";
import { getCachedUser } from "@config/msal-auth";
import { useLocation } from "react-router-dom";

// import route paths

// import components
const Header = lazy(() => import("@components/layout/header"));
const Sidebar = lazy(() => import("@components/layout/sidebar"));

// global variables
const drawerWidth = 151;

export default function BaseLayout({ children }) {
  const isAuthenticated = useIsAuthenticated();
  const { inProgress } = useMsal();
  const location = useLocation();
  const {
    mixins: { toolbar }
  } = useTheme();

  const user = isAuthenticated && inProgress === InteractionStatus.None ? getCachedUser() : {};
  const IsHidden =
    !isAuthenticated ||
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
            paddingRight: { sm: "12px", md: "12px", lg: location.pathname === rootPath ? "0px" : "100px" },
            paddingLeft: { sm: "12px", md: "12px", lg: location.pathname === rootPath ? "0px" : "24px" },
            paddingBottom: { sm: "12px", md: "12px", lg: location.pathname === rootPath ? "0px" : "24px" },
            overflowY: "auto"
          }}
        >
          <Header
            IsHidden={IsHidden}
            user={user}
            handleDrawerToggle={handleDrawerToggle}
            sx={{ paddingRight: { sm: "12px", md: "12px", lg: location.pathname === rootPath ? "0px" : "100px" } }}
          />
          {IsHidden && showRender && children}
          {!IsHidden && (
            <>
              <Box
                sx={{
                  marginTop: "26px",
                  p: 2,
                  height: `calc(100vh - (${toolbar?.minHeight}px + ${8}px))`,
                  backgroundColor: (theme) => theme.palette.background.default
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

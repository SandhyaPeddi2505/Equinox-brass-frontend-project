// import packages
import React, { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import PermissionProvider from "../context/navigationMenus";
// import route paths
import { rootPath } from "./routePaths";

// component
const ProtectedRoute = (props) => {
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();
  const { inProgress, accounts } = useMsal();

  useEffect(() => {
    if (inProgress === InteractionStatus.None && !isAuthenticated) {
      setTimeout(() => {
        if (accounts.length === 0) {
          return navigate(rootPath, { replace: true });
        }
      }, 500);
    }
  }, [isAuthenticated, navigate, inProgress, accounts]);

  return (
    <PermissionProvider>
      <Outlet />
    </PermissionProvider>
  );
};

export default ProtectedRoute;

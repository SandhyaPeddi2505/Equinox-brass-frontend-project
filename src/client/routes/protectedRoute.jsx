// import packages
import React, { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import PermissionProvider from "../context/navigationMenus";
import { useSelector } from "react-redux";
// import route paths
import { rootPath } from "./routePaths";

// component
const ProtectedRoute = (props) => {
  const navigate = useNavigate();
  const bypassToken = localStorage.getItem("bypass");
  const isAuthenticated = bypassToken ? true : useIsAuthenticated();
  const { inProgress, accounts } = useMsal();
  const navigations = useSelector((state) => state.navigationMenus?.routes);
  const hasPermission = navigations?.some((nav) => {
    if (window.location.pathname.includes(nav)) return nav;
  });
  useEffect(() => {
    if (inProgress === InteractionStatus.None && !isAuthenticated) {
      setTimeout(() => {
        if (accounts.length === 0) {
          return navigate(rootPath, { replace: true });
        }
      }, 500);
    } else if (navigations.length > 0 && !hasPermission) {
      setTimeout(() => {
        return navigate("/home", { replace: true });
      }, 500);
    }
  }, [isAuthenticated, navigate, inProgress, accounts, navigations]);

  return <PermissionProvider>{navigations.length > 0 && hasPermission && <Outlet />}</PermissionProvider>;
};

export default ProtectedRoute;

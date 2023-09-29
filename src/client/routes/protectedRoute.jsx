// import packages
import React, { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import PermissionProvider from "../context/navigationMenus";
import { useSelector } from "react-redux";
// import route paths
import { rootPath } from "./routePaths";
// import { getCookie } from "../utils/common"; //staged changes

// component
const ProtectedRoute = (props) => {
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();
  const { inProgress, accounts } = useMsal();
  const navigations = useSelector((state) => state.navigationMenus?.routes);
  const hasPermission = navigations?.some((nav) => {
    if (window.location.pathname.includes(nav)) return nav;
  });
  useEffect(() => {
    if (inProgress === InteractionStatus.None && !isAuthenticated) {
      // const token = getCookie("access_token");
      // console.log("cookie token PR ", token);
      // if (token !== null || token !== undefined || token !== "") {
      //   setTimeout(() => {
      //     if (accounts.length === 0) {
      //       return navigate("/home", { replace: true });
      //     }
      //   }, 500);
      // } else { //staged changes
      setTimeout(() => {
        if (accounts.length === 0) {
          return navigate(rootPath, { replace: true });
        }
      }, 500);
      // } //staged changes
    } else if (navigations.length > 0 && !hasPermission) {
      setTimeout(() => {
        return navigate("/home", { replace: true });
      }, 500);
    }
  }, [isAuthenticated, navigate, inProgress, accounts, navigations]);

  return <PermissionProvider>{navigations.length > 0 && hasPermission && <Outlet />}</PermissionProvider>;
};

export default ProtectedRoute;

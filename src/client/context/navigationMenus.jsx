import { fetchNavigationMenu, getUserData } from "@redux/slices/navigationMenuSlice";
import React, { createContext, useContext, useEffect } from "react";
import { getCachedUser } from "@config/msal-auth";
import { connect, useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { triggerLogout } from "@config/msal-auth";
const PermissionContext = createContext({});
export const usePermissionContext = () => useContext(PermissionContext);

const PermissionProvider = (props) => {
  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  console.log(navigations.data, "data");
  const { children, getPermissions, getMenu, getAllClubs, userDetails, permissions, accounts, ...rest } = props;

  useEffect(() => {
    if (!navigations?.data?.mail && navigations?.data?.mail !== getCachedUser().username) {
      dispatch(getUserData())
        .unwrap()
        .then((payload) => {
          if (
            (payload && payload.type === "userDetails/rejected") ||
            (payload && payload.type === "userDetails/pending")
          ) {
            dispatch(showSnackBar({ open: true, message: "No User Found", type: "warning" }));
            triggerLogout();
          } else {
            dispatch(fetchNavigationMenu(payload?.mail)).then((resp) => {
              if (
                (resp?.payload && resp?.payload?.menu?.length === 0) ||
                (resp && resp.type === "navigations/rejected") ||
                (resp && resp.type === "navigations/pending")
              ) {
                dispatch(showSnackBar({ open: true, message: "Navigations are not available", type: "warning" }));
                triggerLogout();
              }
            });
          }
          return payload;
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
          setTimeout(() => {
            triggerLogout();
          }, 1000);
        });
    }
  }, [fetchNavigationMenu, getUserData]);

  const contextValue = { ...rest, navigations };
  return <PermissionContext.Provider value={contextValue}>{children}</PermissionContext.Provider>;
};

export default PermissionProvider;

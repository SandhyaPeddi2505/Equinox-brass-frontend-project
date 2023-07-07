import { fetchNavigationMenu, getUserData } from "@redux/slices/navigationMenuSlice";
import React, { createContext, useContext, useEffect } from "react";
import { getCachedUser } from "@config/msal-auth";
import { connect, useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { triggerLogout } from "@config/msal-auth";
import { API_RESPONSE_TYPE } from "@config/app-config";
import { locales } from "@translations";
const PermissionContext = createContext({});
export const usePermissionContext = () => useContext(PermissionContext);

const PermissionProvider = (props) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const { children, getPermissions, getMenu, getAllClubs, userDetails, permissions, accounts, ...rest } = props;

  useEffect(() => {
    if (!navigations?.data?.mail && navigations?.data?.mail !== getCachedUser().username) {
      dispatch(getUserData())
        .unwrap()
        .then((payload) => {
          if (
            (payload && payload.type === API_RESPONSE_TYPE.USER_DETAILS_REJECTED) ||
            (payload && payload.type === API_RESPONSE_TYPE.USER_DETAILS_PENDING)
          ) {
            dispatch(showSnackBar({ open: true, message: locales[language].NO_USER_FOUND, type: "warning" }));
            triggerLogout();
          } else {
            dispatch(fetchNavigationMenu(payload?.mail)).then((resp) => {
              if (
                (resp?.payload && resp?.payload?.menu?.length === 0) ||
                (resp && resp.type === API_RESPONSE_TYPE.NAVIGATIONS_REJECTED) ||
                (resp && resp.type === API_RESPONSE_TYPE.NAVIGATIONS_PENDING)
              ) {
                dispatch(showSnackBar({ open: true, message: locales[language].NAVIGATIONS_NOT_FOUND, type: "warning" }));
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

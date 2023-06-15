import { fetchNavigationMenu, getUserData } from "@redux/slices/navigationMenuSlice";
import React, { createContext, useContext, useEffect } from "react";
import { connect, useDispatch, useSelector } from "react-redux";

const PermissionContext = createContext({});
export const usePermissionContext = () => useContext(PermissionContext);

const PermissionProvider = (props) => {
  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  const { children, getPermissions, getMenu, getAllClubs, userDetails, permissions, accounts, ...rest } = props;

  useEffect(() => {
    dispatch(getUserData())
      .then(({ payload }) => {
        dispatch(fetchNavigationMenu(70));
        return payload;
      })
      .catch(() => {
        dispatch(showSnackBar({ open: true, message: "No User Found", type: "warning" }));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getPermissions, userDetails]);

  const contextValue = { ...rest, navigations };
  return <PermissionContext.Provider value={contextValue}>{children}</PermissionContext.Provider>;
};

export default PermissionProvider;

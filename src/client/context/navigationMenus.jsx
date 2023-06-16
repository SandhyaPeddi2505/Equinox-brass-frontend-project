import { fetchNavigationMenu, getUserData } from "@redux/slices/navigationMenuSlice";
import React, { createContext, useContext, useEffect } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
const PermissionContext = createContext({});
export const usePermissionContext = () => useContext(PermissionContext);

const PermissionProvider = (props) => {
  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  const { children, getPermissions, getMenu, getAllClubs, userDetails, permissions, accounts, ...rest } = props;

  useEffect(() => {
    dispatch(getUserData())
      .then(({ payload }) => {
        dispatch(fetchNavigationMenu(payload?.employeeId));
        // commenting this line because this data is added only for ID 70
        // dispatch(fetchNavigationMenu(70));
        return payload;
      })
      .catch((res) => {
        dispatch(showSnackBar({ open: true, message: "No User Found", type: "warning" }));
      });
  }, [getPermissions, userDetails]);

  const contextValue = { ...rest, navigations };
  return <PermissionContext.Provider value={contextValue}>{children}</PermissionContext.Provider>;
};

export default PermissionProvider;

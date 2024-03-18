// import packages
import React, { useState, useEffect, useSyncExternalStore } from "react";
import { rootPath } from "@routes/routePaths";
import {
  AppBar,
  Autocomplete,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Select,
  Toolbar,
  Typography
} from "@mui/material";
import { darkModeAction, languageAction, showSnackBar, setLoader } from "@redux/slices/global";
import { getUserRoles } from "@redux/slices/usersRoles.slice.js";
import CommonStyleConstants from "../../CommonStyleConstants";
import HeaderStyleConstants from "./headerStyleConstant";
import LocationPin from "@assets/images/svg/location-pin.svg";
import TranslateIcon from "@mui/icons-material/Translate";
import dtResponsiveLogo from "@assets/images/equinoxlogo.svg";
import { emitter } from "@utils/emitter";
import { getGroupIconURL } from "@utils/appointment";
import searchIconBlue from "@assets/images/svg/search-icon-blue.svg";
import toolbarMenuIcon from "@assets/images/svg/toolbar-menu-icon.svg";
import { triggerLogout, getCachedUser } from "@config/msal-auth";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";
import { encryptJSONArrayToBase64, decryptBase64ToJSONArray } from "@utils/common.js";
import { getUserData } from "@redux/slices/navigationMenuSlice";
import { isEmpty, first as _first } from "lodash";
import { locales } from "@translations";

const Header = ({ user, handleDrawerToggle, IsHidden }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language, isLoading } = globalReducer;
  const theme = useTheme();
  const dispatch = useDispatch();

  const [anchorElUser, setAnchorElUser] = useState(null);
  const [languageMenu, setLanguageMenu] = useState(null);
  const [time, setTime] = useState(false);
  const [globalLocation, setGlobalLocation] = useState();
  const [userLocationRoles, setUserLocationRoles] = useState([]);
  const [username, setUsername] = useState("");
  const [headerDisplayName, setHeaderDisplayName] = useState("");
  let selectedSpaLocaion;
  const getUserName = async () => {
    const username = await getCachedUser()?.username?.toLowerCase();
    setUsername(username);
    return username;
  };
  useEffect(() => {
    dispatch(
      setLoader({
        isLoading: true
      })
    );
    if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
      selectedSpaLocaion = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation")) || [];
    } else {
      getUserName().then((res) => {
        dispatch(getUserRoles(res))
          .unwrap()
          .then((resp) => {
            setUserLocationRoles(resp?.locationRoles);
            localStorage.setItem("userLocationRoles", encryptJSONArrayToBase64(resp?.locationRoles));
            setSPALocation(resp?.locationRoles);
          })
          .catch((err) => {
            dispatch(
              showSnackBar({
                open: true,
                message: err.message,
                type: "error"
              })
            );
          });
      });
    }
    const bypassUserData = JSON.parse(localStorage.getItem("bypassUser"));
    dispatch(getUserData(bypassUserData?.name))
      .unwrap()
      .then((payload) => {
        setHeaderDisplayName(payload?.displayName || payload?.givenName || "");
        dispatch(
          setLoader({
            isLoading: false
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(
          setLoader({
            isLoading: false
          })
        );
      });
  }, []);

  let userLocations = [];
  const setSPALocation = async () => {
    if (!isEmpty(localStorage.getItem("userLocationRoles"))) {
      userLocations = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles"));
      selectedSpaLocaion = await userLocations?.filter((data) => {
        return data.isDefault;
      });
    } else {
      selectedSpaLocaion = await userLocationRoles?.filter((data) => {
        return data.isDefault;
      });
    }
    if (selectedSpaLocaion?.length > 0) {
      localStorage.setItem("selectedSpaLocation", encryptJSONArrayToBase64(Object.assign({}, ...selectedSpaLocaion)));
    } else {
      selectedSpaLocaion = _first(userLocations);
      localStorage.setItem("selectedSpaLocation", encryptJSONArrayToBase64(selectedSpaLocaion));
    }
  };

  if (!isEmpty(localStorage.getItem("userLocationRoles"))) {
    userLocations = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles")) || [];
  }

  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    selectedSpaLocaion = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation")) || [];
  }

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleOpenLanguageMenu = (event) => {
    setLanguageMenu(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCloseLanguageMenu = () => {
    setLanguageMenu(null);
  };

  const settings = [
    {
      name: `Light Theme`,
      action: () => dispatch(darkModeAction(theme("LIGHT")))
    },
    {
      name: `Dark Theme`,
      action: () => dispatch(darkModeAction(theme("EQUINOX")))
    },
    {
      name: "Logout",
      action: triggerLogout
    }
  ];

  const languages = [
    {
      name: `en-US`,
      action: () => {
        dispatch(languageAction("enUS"));
      }
    },
    {
      name: `fr-FR`,
      action: () => dispatch(languageAction("frFR"))
    }
  ];

  const searchTransition = () => {
    setTime(true);
  };

  const headerBtnAttr = useSyncExternalStore(emitter.subscribe, emitter.getSnapshot);

  if (IsHidden) {
    return null;
  }

  const handleLocation = (e) => {
    setGlobalLocation(e);
    if (userLocations) {
      const result = userLocations && userLocations?.find((item) => item.locationId === e);
      localStorage.setItem("selectedSpaLocation", encryptJSONArrayToBase64(result));
      if (window?.location?.pathname?.includes("details")) {
        window.location = "/home";
      } else {
        window.location.reload();
      }
    }
  };
  const renderSortedLocations = (userLocations) => {
    const sortedLocations = [...userLocations]?.sort((a, b) => a?.locationName?.localeCompare(b?.locationName));
    return sortedLocations;
  };
  return (
    <AppBar
      position="relative"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: (theme) => theme.palette.header.main,
        color: (theme) => theme.palette.header.contrastText,
        boxShadow: "none",
        paddingTop: "24px",
        paddingBottom: "12px",
        borderBottom: "1px solid #eee",
        paddingRight: { sm: "12px", md: "12px", lg: location.pathname === rootPath ? "0px" : "100px" },
        paddingLeft: { sm: "12px", md: "12px", lg: location.pathname === rootPath ? "0px" : "32px" }
      }}
    >
      <Toolbar disableGutters pr={0} sx={{ paddingRight: "0", justifyContent: "space-between" }}>
        <Box sx={{ display: { lg: "none", md: "flex", sm: "flex" } }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="end"
            onClick={handleDrawerToggle}
            sx={{ marginRight: "24px", marginLeft: "26px", verticalAlign: "top" }}
          >
            <img src={toolbarMenuIcon}></img>
          </IconButton>
          <Box sx={{ margin: "24px 26px 0 24px" }}>
            <img src={dtResponsiveLogo} />
          </Box>

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "18px",
              color: (theme) => theme.palette.header.contrastText
            }}
          >
            {headerBtnAttr?.pageHeader
              ? headerBtnAttr?.pageHeader
              : locales[language].WELCOME_BACK + ", " + headerDisplayName}
            <br></br>
            <Box sx={{ mt: 1 }}>
              <img
                src={LocationPin}
                style={{
                  height: "18px",
                  width: "14px",
                  marginRight: "8px",
                  verticalAlign: "middle"
                }}
              />
              {selectedSpaLocaion && (
                <Select
                  variant="standard"
                  disableUnderline
                  labelId="demo-select-small-label"
                  id="demo-select-small"
                  value={selectedSpaLocaion?.locationId}
                  onChange={(e) => handleLocation(e.target.value)}
                  size="small"
                  defaultValue={selectedSpaLocaion?.locationId}
                  sx={{ m: 1 }}
                >
                  {userLocations &&
                    renderSortedLocations(userLocations)?.map((item, key) => {
                      return (
                        <MenuItem key={key} value={item.locationId}>
                          {item.locationName}
                        </MenuItem>
                      );
                    })}
                </Select>
              )}
            </Box>
          </Typography>
        </Box>
        <Box sx={{ display: { lg: "block", md: "none", sm: "none" } }}>
          <Typography
            component="span"
            sx={{
              display: { xs: "block", md: "block" },
              fontWeight: 700,
              fontSize: "18px",
              color: (theme) => theme.palette.header.contrastText
            }}
          >
            {headerBtnAttr?.pageHeader
              ? headerBtnAttr?.pageHeader
              : locales[language].WELCOME_BACK + ", " + headerDisplayName}
            <br></br>

            <Box sx={{ mt: 1 }}>
              <img
                src={LocationPin}
                style={{
                  height: "18px",
                  width: "14px",
                  marginRight: "8px",
                  verticalAlign: "middle"
                }}
              />
              {selectedSpaLocaion && (
                <Select
                  variant="standard"
                  disableUnderline
                  labelId="demo-select-small-label"
                  id="demo-select-small"
                  value={selectedSpaLocaion?.locationId}
                  onChange={(e) => handleLocation(e.target.value)}
                  size="small"
                  defaultValue={selectedSpaLocaion?.locationId}
                  sx={{ m: 1 }}
                >
                  {userLocations &&
                    renderSortedLocations(userLocations)?.map((item, key) => {
                      return (
                        <MenuItem key={key} value={item?.locationId}>
                          {item?.locationName}
                        </MenuItem>
                      );
                    })}
                </Select>
              )}
            </Box>
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "end" }}>
          <Autocomplete
            freeSolo
            id="free-solo-2-demo"
            sx={time ? HeaderStyleConstants()?.onClickSearchBoxStyle : HeaderStyleConstants()?.defaultSearchBoxStyle}
            disableClearable
            options={[]}
            renderInput={(params) => (
              <TextField
                {...params}
                sx={{
                  ".MuiFormLabel-root": {
                    top: "-3px",
                    lineHeight: "0",
                    fontSize: "0"
                  }
                }}
                label={
                  <>
                    <img src={searchIconBlue} />
                  </>
                }
                InputProps={{
                  ...params.InputProps,
                  type: "search"
                }}
                onClick={searchTransition}
              />
            )}
          />
          <Box ml={"auto"} sx={{ display: theme.translationSupport ? "flex" : "none", alignItems: "left" }}>
            <TranslateIcon onClick={handleOpenLanguageMenu} sx={{ p: 0 }} />
            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={languageMenu}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right"
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right"
              }}
              open={Boolean(languageMenu)}
              onClose={handleCloseLanguageMenu}
            >
              {languages.map(({ name, action }) => (
                <MenuItem key={name} onClick={action}>
                  <Typography component="span" textAlign="center">
                    {name}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box>
            {headerBtnAttr && headerBtnAttr?.title && (
              <Button
                disableElevation
                type="submit"
                variant="contained"
                onClick={headerBtnAttr?.onClickMethod}
                id={headerBtnAttr?.id}
                aria-controls={headerBtnAttr?.ariaControls}
                aria-haspopup={headerBtnAttr?.ariaHaspopup}
                aria-expanded={headerBtnAttr?.ariaExpanded}
                sx={{ ...CommonStyleConstants().headerButton, display: headerBtnAttr?.isVisible ? "block" : "none" }}
              >
                + {headerBtnAttr?.title}
              </Button>
            )}
            {headerBtnAttr?.showMenu && (
              <Menu
                sx={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                id="basic-menu"
                anchorEl={headerBtnAttr.anchorEl}
                open={headerBtnAttr.open}
                onClose={headerBtnAttr.handleClose}
                MenuListProps={{
                  "aria-labelledby": "basic-button"
                }}
                PaperProps={CommonStyleConstants().dropdownBackground}
              >
                {headerBtnAttr?.options?.length
                  ? headerBtnAttr.options.map((option) => {
                      const IconURL = getGroupIconURL(option.iconURL ? option.iconURL : "");
                      return (
                        <MenuItem
                          disableRipple
                          key={option.id}
                          onClick={() => {
                            headerBtnAttr.menuItemClick(option);
                          }}
                          sx={CommonStyleConstants().headerMenuItem}
                        >
                          <img
                            src={IconURL}
                            alt="servicegroup"
                            style={{ marginRight: "10px" }}
                            width={20}
                            height={20}
                          />{" "}
                          {option.label}
                        </MenuItem>
                      );
                    })
                  : ""}
              </Menu>
            )}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
export default Header;

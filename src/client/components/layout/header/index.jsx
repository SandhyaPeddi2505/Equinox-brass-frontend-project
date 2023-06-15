// import packages
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { isUndefined } from "lodash";
import { pageNotFound, rootPath } from "@routes/routePaths";
import {
  Avatar,
  MenuItem,
  Container,
  Menu,
  Button,
  Typography,
  IconButton,
  Toolbar,
  Box,
  AppBar,
  Autocomplete,
  TextField
} from "@mui/material";
import { MenuRounded } from "@mui/icons-material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { useTheme } from "@mui/material/styles";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import LocationPin from "@assets/images/svg/location-pin.svg";
import TranslateIcon from "@mui/icons-material/Translate";
import Icons from "@assets/images/icons";
import { find as _find } from "lodash";
import { useSyncExternalStore } from "react";

import { emitter } from "@utils/emitter";

// import msal hook action
import { triggerLogout } from "@config/msal-auth";

// import redux actions
import { darkModeAction, languageAction } from "@redux/slices/global";

const Header = ({ user, handleDrawerToggle, IsHidden }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { name } = user;

  const [anchorElUser, setAnchorElUser] = useState(null);
  const [languageMenu, setLanguageMenu] = useState(null);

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

  const headerBtnAttr = useSyncExternalStore(emitter.subscribe, emitter.getSnapshot);

  const getGroupIconURL = (groupIconName = "na") => {
    const icn = _find(Icons, { name: groupIconName.toLowerCase() });
    return icn ? icn.url : "";
  };

  if (IsHidden) {
    return null;
  }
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
      <Toolbar disableGutters pr={0} sx={{ paddingRight: "0" }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 1, display: { md: "none" } }}
        >
          <MenuRounded />
        </IconButton>
        <Box ml={"16px"} sx={{ display: "flex", alignItems: "center" }}>
          <Typography
            mr={2}
            component="span"
            sx={{
              display: { xs: "none", md: "block" },
              fontWeight: 700,
              fontSize: "18px",
              color: (theme) => theme.palette.header.contrastText
            }}
          >
            {headerBtnAttr?.pageHeader ? headerBtnAttr?.pageHeader : "Welcome back, Jimmy Doe"}
            <br></br>

            <Box sx={{ mt: 1 }}>
              <img
                src={LocationPin}
                style={{ height: "18px", width: "14px", marginRight: "8px", verticalAlign: "middle" }}
              />
              <Typography
                variant="body2"
                sx={{ color: (theme) => theme.palette.secondary.main, fontWeight: "400", fontSize: "15px" }}
                component={"span"}
              >
                Dallas Market Place
              </Typography>
              <IconButton edge="start" sx={{ marginLeft: "4px", p: 0, color: "#ACACAC" }}>
                <KeyboardArrowDownOutlinedIcon />
              </IconButton>
            </Box>
          </Typography>
        </Box>
        <Autocomplete
          freeSolo
          id="free-solo-2-demo"
          sx={{ marginLeft: "auto", minWidth: { lg: "376px", md: "50px", sm: "50px" }, marginRight: "auto" }}
          disableClearable
          options={[]}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search here.."
              InputProps={{
                ...params.InputProps,
                type: "search"
              }}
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

        <Box component="div">
          {headerBtnAttr && (
            <>
              <Button
                disableElevation
                type="submit"
                variant="contained"
                size="large"
                onClick={headerBtnAttr?.onClickMethod}
                id={headerBtnAttr?.id}
                aria-controls={headerBtnAttr?.ariaControls}
                aria-haspopup={headerBtnAttr?.ariaHaspopup}
                aria-expanded={headerBtnAttr?.ariaExpanded}
                sx={{
                  padding: "8px 28px",
                  textTransform: "capitalize",
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  display: headerBtnAttr?.isVisible ? "block" : "none",
                  marginLeft: { lg: "16px", md: "4px", sm: "4px" },
                  marginRight: { lg: "0", md: "4px", sm: "4px" }
                }}
              >
                + {headerBtnAttr?.title}
              </Button>
              {headerBtnAttr.showMenu && (
                <Menu
                  id="basic-menu"
                  anchorEl={headerBtnAttr.anchorEl}
                  open={headerBtnAttr.open}
                  onClose={headerBtnAttr.handleClose}
                  MenuListProps={{
                    "aria-labelledby": "basic-button"
                  }}
                >
                  {headerBtnAttr.options?.map((option) => {
                    const IconURL = getGroupIconURL(option.iconURL ? option.iconURL : "");
                    return (
                      <MenuItem
                        key={option.id}
                        onClick={() => {
                          headerBtnAttr.menuItemClick(option);
                        }}
                      >
                        <img src={IconURL} aalt="servicegroup" style={{ marginRight: "10px" }} width={20} />{" "}
                        {option.label}
                      </MenuItem>
                    );
                  })}
                </Menu>
              )}
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
export default Header;

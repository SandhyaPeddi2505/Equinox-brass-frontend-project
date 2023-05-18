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
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";

import TranslateIcon from "@mui/icons-material/Translate";

import { useSyncExternalStore } from "react";

import { emitter } from "@utils/emitter";

// import msal hook action
import { triggerLogout } from "@config/msal-auth";

// import redux actions
import { darkModeAction, languageAction } from "@redux/slices/global";

// import images
import theme from "../../../theme.js";

const Header = ({ user, handleDrawerToggle, IsHidden }) => {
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
        paddingLeft: { sm: "12px", md: "12px", lg: location.pathname === rootPath ? "0px" : "24px" }
      }}
    >
      <Container maxWidth="false">
        <Toolbar disableGutters>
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
                display: { xs: "none", md: "block", fontWeight: 600 },
                color: (theme) => theme.palette.header.contrastText
              }}
            >
              {headerBtnAttr?.pageHeader ? headerBtnAttr?.pageHeader : "Welcome back, Jimmy Doe"}
              <br></br>
              <Typography
                mr={2}
                variant="body2"
                sx={{ color: (theme) => theme.palette.secondary.main }}
                component={"span"}
              >
                <IconButton p={0}>
                  <LocationOnOutlinedIcon sx={{ mr: 1 }} />
                </IconButton>
                Dallas Market Place
                <IconButton edge="start">
                  <KeyboardArrowDownOutlinedIcon sx={{ ml: 1 }} />
                </IconButton>
              </Typography>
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
          <Box ml={"auto"} sx={{ display: "flex", alignItems: "left" }}>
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
              <Button
                type="submit"
                variant="contained"
                size="large"
                onClick={headerBtnAttr?.onClickMethod}
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  display: headerBtnAttr?.isVisible ? "block" : "none",
                  marginLeft: { lg: "16px", md: "4px", sm: "4px" },
                  marginRight: { lg: "0", md: "4px", sm: "4px" }
                }}
              >
                + {headerBtnAttr?.title}
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
export default Header;

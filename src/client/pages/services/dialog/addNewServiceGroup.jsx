import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  MenuItem,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import { REGEX, errorMessage } from "@config/app-config";
import React, { useState } from "react";
import { createServiceGroup, getServiceGroups } from "@redux/slices/serviceGroup";
import { useDispatch, useSelector } from "react-redux";

import CloseIcon from "@mui/icons-material/Close";
import Icons from "@assets/images/icons";
import ServiceStyles from "../ServicesStyleConstants";
import TextFieldInput from "@components/textField";
import { getCachedUser } from "@config/msal-auth";
import { isUndefined } from "lodash";
import { locales } from "@translations";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";

export default function ServiceGroupDialog(props) {
  const dispatch = useDispatch();
  const { open, setopen, setRefreshServiceGroup } = props;

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      name: "",
      description: ""
    }
  });

  const [imgValue, setImgValue] = useState(undefined);
  const [iconName, setIconName] = useState(undefined);
  const [message, setMessage] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const selectIcon = (name, url) => {
    setImgValue(url);
    setIconName(name);
    setMessage(false);
  };

  const handleClose = () => {
    setopen(!open);
    reset();
    setImgValue(undefined);
    setIconName(undefined);
    setMessage(false);
  };

  const iconSelectMessage = () => {
    if (isUndefined(iconName)) {
      setMessage(true);
    }
  };
  const navigations = useSelector((state) => state.navigationMenus);

  const createdBy = navigations?.data?.userId;

  const onSubmit = (data) => {
    if (isUndefined(iconName)) {
      setMessage(true);
      return false;
    }
    setLoading(true);
    const createdOn = moment().format("YYYY-MM-DDTHH:mm:ss.sss[Z]");
    const serviceGroupData = {
      serviceGroupName: data.name,
      description: data.description,
      displayName: data.name,
      iconURL: iconName,
      createdOn,
      createdBy,
      isActive: true
    };
    dispatch(createServiceGroup(serviceGroupData))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_GROUP_CREATED,
            type: "success"
          })
        );
        dispatch(getServiceGroups());
        reset();
        setImgValue(undefined);
        setLoading(false);
        setRefreshServiceGroup((state) => !state);
        handleClose();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(getServiceGroups());
        setLoading(false);
      });
  };

  return (
    <>
      <Dialog
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth="md"
        sx={{ width: "650px", margin: "auto" }}
      >
        <Paper variant="outlined" sx={{ backgroundColor: "#fff" }}>
          <Box sx={{ border: "1px solid rgba(0, 0, 0, 0.04)", m: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <DialogTitle
                sx={{ fontWeight: "700", fontSize: "14px", color: "#44455D" }}
                id="customized-dialog-title"
                onClose={() => {
                  handleClose();
                }}
              >
                {locales[language].ADD_NEW_SERVICE_GROUP}
              </DialogTitle>
              <CloseIcon
                onClick={handleClose}
                sx={{ color: (theme) => theme.palette.secondary.main, margin: "16px 20px 16px 0", cursor: "pointer" }}
              ></CloseIcon>
            </Box>
            <Divider sx={{ borderBottomWidth: 1, marginLeft: "26px", marginRight: "26px" }} />
            <form onSubmit={handleSubmit(onSubmit)}>
              <DialogContent>
                <Box sx={{ marginBottom: "24px", marginTop: "8px" }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="name"
                    label={locales[language].SERVICE_GROUP_NAME}
                    variant="outlined"
                    fullWidth
                    sx={{ marginBottom: "12px" }}
                    pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
                  />
                </Box>
                <Box sx={{ marginBottom: "24px" }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="description"
                    label={locales[language].DESCRIPTION}
                    variant="outlined"
                    fullWidth
                    sx={{ marginBottom: "12px" }}
                    pattern={{ message: errorMessage.validText }}
                  />
                </Box>
                <TextField
                  sx={{ backgroundColor: "#fff" }}
                  id="iconUrl"
                  select
                  value={imgValue}
                  control={control}
                  defaultValue=""
                  fullWidth
                  label={locales[language].SELECT_GROUP_ICON}
                  InputProps={{
                    startAdornment: isUndefined(imgValue) ? (
                      ""
                    ) : (
                      <img src={imgValue} alt="bodywork-icon" width="auto" height="24" />
                    )
                  }}
                >
                  <Typography
                    sx={{
                      pt: 2,
                      pl: 4,
                      pr: 4,
                      backgroundColor: "#fff",
                      fontWeight: "400",
                      fontSize: "12px",
                      color: (theme) => theme.palette.header.groupText,
                      paddingBottom: "10px"
                    }}
                  >
                    {locales[language].ICONS_SELECT_MESSAGE}
                  </Typography>
                  <Divider sx={{ ml: 4, mr: 4 }} />
                  <MenuItem
                    disableRipple
                    sx={{
                      padding: "8px 26px",
                      backgroundColor: "#fff",
                      "&:hover": {
                        backgroundColor: "#fff",
                        cursor: "pointer"
                      },
                      "&.MuiMenuItem-root.Mui-selected": {
                        backgroundColor: "#fff",
                        "&:hover": {
                          backgroundColor: "#fff"
                        }
                      }
                    }}
                  >
                    <List
                      disableRipple
                      component="div"
                      sx={{
                        paddingTop: "0px",
                        paddingBottom: "0px",
                        bgcolor: "#fff",
                        "&:hover": {
                          bgcolor: "#fff",
                          cursor: "pointer"
                        }
                      }}
                    >
                      <ListItemButton
                        disableRipple
                        height="24"
                        sx={{
                          padding: "0",
                          "&:hover": {
                            bgcolor: "#fff",
                            cursor: "pointer"
                          }
                        }}
                      >
                        {Icons.map((item, index) => {
                          return (
                            <ListItemIcon
                              sx={{ paddingTop: "0px", paddingBottom: "0px" }}
                              disablePadding
                              height="24"
                              onClick={() => {
                                selectIcon(item.name, item.url);
                              }}
                              key={index}
                            >
                              <img
                                src={item.url}
                                alt="icons"
                                width="32"
                                height="32"
                                style={{
                                  border: "1px solid rgba(132, 133, 143, 1)",
                                  borderRadius: "2px",
                                  padding: "6px",
                                  marginLeft: "8px"
                                }}
                              />
                            </ListItemIcon>
                          );
                        })}
                      </ListItemButton>
                    </List>
                  </MenuItem>
                </TextField>
                {message === true ? (
                  <Typography
                    variant="body2"
                    sx={{
                      color: (theme) => theme.palette.error.main,
                      fontSize: "11px",
                      marginLeft: "11px",
                      marginTop: "5px"
                    }}
                  >
                    {" "}
                    {locales[language].ICON_SELECT}
                  </Typography>
                ) : (
                  ""
                )}
              </DialogContent>
              <DialogActions>
                {isLoading ? (
                  <Button autoFocus variant="contained" sx={ServiceStyles().serviceGroupDialogButton}>
                    <CircularProgress color="inherit" size={16} />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    onClick={iconSelectMessage}
                    autoFocus
                    variant="contained"
                    sx={ServiceStyles().serviceGroupDialogButton}
                  >
                    {locales[language].CREATE_GROUP}
                  </Button>
                )}
              </DialogActions>
            </form>
          </Box>
        </Paper>
      </Dialog>
    </>
  );
}

import "../index.scss";
import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  Typography,
  ListItemButton,
  ListItemIcon,
  Divider,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useForm } from "react-hook-form";
import TextFieldInput from "@components/textField";
import Icons from "@assets/images/icons";
import { useSelector, useDispatch } from "react-redux";
import { getServiceGroups, updateServiceGroup, deleteServiceGroup } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";
import DeleteAction from "@assets/images/svg/deleteAction.svg";
import ConfirmDialog from "@components/dialog/confirmDialog";

import ServiceStyles from "../ServicesStyleConstants";
import { isUndefined } from "lodash";
import { locales } from "@translations";
import { errorMessage, REGEX } from "@config/app-config";
import { getCachedUser } from "@config/msal-auth";
import moment from "moment";

export default function EditServiceGroupDialog(props) {
  const dispatch = useDispatch();
  const { open, seteditopen, editdata, setRefreshServiceGroup, setSelectedGroupId } = props;
  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      name: editdata?.serviceGroupName,
      description: editdata?.description
    }
  });
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [imgValue, setImgValue] = useState(undefined);
  const [iconName, setIconName] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [delID, setDelID] = useState();
  const [isLoading, setLoading] = useState(false);

  const handleDelete = (id) => {
    dispatch(deleteServiceGroup(id))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_GROUP_DELETED,
            type: "success"
          })
        );
        dispatch(getServiceGroups());
        setSelectedGroupId(0);
        setRefreshServiceGroup((state) => !state);
        handleClickClose();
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
        handleClickClose();
        handleClose();
      });
  };

  const handleClickClose = (row) => {
    setIsOpen(!isOpen);
  };

  const oepnDeleteDialog = () => {
    setIsOpen(true);
  };

  useEffect(() => {
    setValue("serviceGroupName", editdata.serviceGroupName);
    setValue("description", editdata.description);
    setValue("displayName", editdata.serviceGroupName);
    setDelID(editdata.serviceGroupId);
    setIconName(editdata.iconURL);
  }, [editdata]);

  const selectIcon = (name, url) => {
    setImgValue(url);
    setIconName(name);
  };

  const handleClose = () => {
    seteditopen(!open);
    reset();
    setImgValue(undefined);
  };
  const navigations = useSelector((state) => state.navigationMenus);

  const createdBy = navigations?.data?.userId;

  const onSubmit = (data) => {
    setLoading(true);
    const modifiedOn = moment().format("YYYY-MM-DDTHH:mm:ss.sss[Z]");
    const payload = {
      serviceGroupId: editdata.serviceGroupId,
      serviceGroupName: data.serviceGroupName,
      description: data.description,
      displayName: data.serviceGroupName,
      orgClientId: 0,
      modifiedOn,
      modifiedBy: createdBy,
      iconURL: iconName,
      isActive: true
    };
    dispatch(updateServiceGroup(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_GROUP_UPDATED,
            type: "success"
          })
        );
        dispatch(getServiceGroups());
        setRefreshServiceGroup((state) => !state);
        reset();
        setImgValue(undefined);
        handleClose();
        setLoading(false);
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
        sx={{ width: "700px", margin: "auto" }}
      >
        <Paper variant="outlined" sx={{ backgroundColor: "#fff" }}>
          <Box sx={{ border: "1px solid rgba(0, 0, 0, 0.04)", m: 2.4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
              <DialogTitle
                sx={{ fontWeight: "700", fontSize: "14px", color: "#44455D" }}
                id="customized-dialog-title"
                onClose={() => {
                  handleClose();
                }}
              >
                {locales[language].EDIT_SERVICE_GROUP}
              </DialogTitle>
              <CloseIcon
                onClick={handleClose}
                sx={{
                  color: (theme) => theme.palette.secondary.main,
                  margin: "11px 13px 16px 0",
                  cursor: "pointer",
                  fontSize: "27px"
                }}
              ></CloseIcon>
            </Box>
            <Divider sx={{ borderBottomWidth: 1, marginLeft: "26px", marginRight: "26px", marginBottom: "12px" }} />
            <form onSubmit={handleSubmit(onSubmit)}>
              <DialogContent>
                <Box sx={{ marginBottom: "27px" }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="serviceGroupName"
                    label={locales[language].SERVICE_GROUP_NAME}
                    variant="outlined"
                    fullWidth
                    pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
                  />
                </Box>
                <Box sx={{ marginBottom: "27px" }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="description"
                    label={locales[language].DESCRIPTION}
                    variant="outlined"
                    fullWidth
                    pattern={{ message: errorMessage.validText }}
                  />
                </Box>
                <TextField
                  id="iconUrl"
                  select
                  value={imgValue}
                  control={control}
                  defaultValue=""
                  fullWidth
                  label={locales[language].SELECT_GROUP_ICON}
                  InputProps={{
                    startAdornment: isUndefined(imgValue) ? (
                      Icons.map((item) => {
                        if (item.name === editdata.iconURL) {
                          return <img src={item.url} alt="bodywork-icon" width="auto" height="24" />;
                        }
                      })
                    ) : (
                      <img src={imgValue} alt="bodywork-icon" width="auto" height="24" />
                    )
                  }}
                >
                  <Typography
                    sx={{
                      pl: 4,
                      pr: 4,
                      pt: 2,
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
                      disablePadding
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
                        sx={{
                          padding: "0",
                          "&:hover": {
                            bgcolor: "transparent",
                            cursor: "pointer"
                          }
                        }}
                      >
                        {Icons.map((item, index) => {
                          return (
                            <ListItemIcon
                              sx={{ paddingTop: "0px", paddingBottom: "0px" }}
                              onClick={() => {
                                selectIcon(item.name, item.url);
                              }}
                              key={index}
                            >
                              <img
                                src={item.url}
                                alt="bodywork-icon"
                                width="32"
                                height="32"
                                style={{
                                  border: "1px solid #84858F",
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
              </DialogContent>
              <DialogActions>
                {isLoading ? (
                  <Button autoFocus variant="contained" sx={ServiceStyles().serviceGroupDialogButton}>
                    <CircularProgress color="inherit" size={16} />
                  </Button>
                ) : (
                  <Box sx={{ display: "flex", gap: "18px", marginRight: "19px" }}>
                    <Button
                      onClick={oepnDeleteDialog}
                      sx={{
                        color: (theme) => theme.palette.error.main,
                        backgroundColor: (theme) => theme.palette.button.contrastText,
                        border: 1,
                        borderColor: (theme) => theme.palette.error.main,
                        margin: "70px auto 25px auto",
                        textTransform: "capitalize",
                        padding: "8px 24px",
                        "&:hover": {
                          bgcolor: "transparent"
                        }
                      }}
                    >
                      {locales[language].DELETE_SERVICE_GROUP}
                    </Button>

                    <Button type="submit" autoFocus variant="contained" sx={ServiceStyles().serviceGroupDialogButton}>
                      {locales[language].SAVE}
                    </Button>
                  </Box>
                )}
              </DialogActions>
            </form>
          </Box>
        </Paper>
      </Dialog>

      <ConfirmDialog
        open={isOpen}
        onClose={handleClickClose}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        onSave={() => handleDelete(delID)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_THIS.concat(" ", locales[language].SERVICE_GROUP)}?
        </Box>
      </ConfirmDialog>
    </>
  );
}

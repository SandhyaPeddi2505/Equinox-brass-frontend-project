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
  Divider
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
import { errorMessage, successMessage, REGEX } from "@config/app-config";

export default function EditServiceGroupDialog(props) {
  const dispatch = useDispatch();
  const { open, seteditopen, editdata } = props;
  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      name: "",
      description: ""
    }
  });
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [imgValue, setImgValue] = useState(undefined);
  const [iconName, setIconName] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [delID, setDelID] = useState();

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
    setValue("name", editdata.name);
    setValue("description", editdata.description);
    setDelID(editdata.id);
    setIconName(editdata.iconUrl);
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

  const onSubmit = (data) => {
    const serviceGroupData = { ...editdata, ...data, iconUrl: iconName, isActive: true };
    dispatch(updateServiceGroup(serviceGroupData))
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
        reset();
        setImgValue(undefined);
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
      });
  };
  return (
    <>
      <Dialog aria-labelledby="customized-dialog-title" open={open} fullWidth maxWidth="md">
        <Paper variant="outlined" sx={{ backgroundColor: "#fff" }}>
          <Box sx={{ border: "1px solid rgba(0, 0, 0, 0.04)", m: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <DialogTitle
                id="customized-dialog-title"
                onClose={() => {
                  handleClose();
                }}
              >
                {locales[language].EDIT_SERVICE_GROUP}
                <img src={DeleteAction} onClick={oepnDeleteDialog} style={{ marginLeft: "12px" }} />
                {/* <DeleteIcon sx={{ height: "16px", width: "16px", marginTop: "4px", marginLeft: "4px" }}></DeleteIcon> */}
              </DialogTitle>
              <CloseIcon onClick={handleClose} sx={{ color: (theme) => theme.palette.secondary.main }}></CloseIcon>
            </Box>
            <Divider sx={{ borderBottomWidth: 1, width: "720px", margin: "auto" }} />
            <form onSubmit={handleSubmit(onSubmit)}>
              <DialogContent>
                <Box sx={{ marginBottom: "15px" }}>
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
                <Box sx={{ marginBottom: "15px" }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="description"
                    label={locales[language].DESCRIPTION}
                    variant="outlined"
                    fullWidth
                    sx={{ marginBottom: "12px" }}
                    pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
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
                        if (item.name === editdata.iconUrl) {
                          return <img src={item.url} alt="bodywork-icon" width="auto" height="24" />;
                        }
                      })
                    ) : (
                      <img src={imgValue} alt="bodywork-icon" width="auto" height="24" />
                    )
                  }}
                >
                  <Typography variant="body2" sx={{ padding: "0 26px" }}>
                    {locales[language].ICONS_SELECT_MESSAGE}
                  </Typography>
                  <MenuItem
                    sx={{
                      padding: "0 26px",
                      "&:hover": {
                        bgcolor: "transparent",
                        cursor: "pointer"
                      }
                    }}
                  >
                    <List component="div" disablePadding>
                      <ListItemButton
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
                <Button type="submit" autoFocus variant="contained" sx={ServiceStyles().serviceGroupDialogButton}>
                  Save
                </Button>
              </DialogActions>
            </form>
          </Box>
        </Paper>
      </Dialog>

      <ConfirmDialog open={isOpen} onClose={handleClickClose} onSave={() => handleDelete(delID)}>
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  );
}

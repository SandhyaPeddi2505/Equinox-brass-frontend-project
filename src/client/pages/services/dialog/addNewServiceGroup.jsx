import React, { useState } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import { Box, TextField, MenuItem } from "@mui/material";
import { useForm } from "react-hook-form";
import TextFieldInput from "@components/textField";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Icons from "@assets/images/icons";
import { useSelector, useDispatch } from "react-redux";
import { createServiceGroup, getServiceGroups } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  }
}));

function BootstrapDialogTitle(props) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired
};

export default function ServiceGroupDialog(props) {
  const dispatch = useDispatch();
  const { open, setopen } = props;

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      name: "",
      description: ""
    }
  });

  const [imgValue, setImgValue] = useState(undefined);
  const [iconName, setIconName] = useState("");

  const selectIcon = (name, url) => {
    setImgValue(url);
    setIconName(name);
  };

  const handleClose = () => {
    setopen(!open);
    reset();
    setImgValue(undefined);
  };

  const onSubmit = (data) => {
    const serviceGroupData = { ...data, iconUrl: iconName, isActive: true };
    dispatch(createServiceGroup(serviceGroupData))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: "Service Group Created Successfully",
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
      <Dialog
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth="md"
      >
         <Paper variant="outlined" sx={{ margin: "24px" }}>
          <Box sx={{display: "flex", justifyContent: "space-between"}}>
          <DialogTitle
            id="customized-dialog-title"
            onClose={() => {
              handleClose();
            }}
          >
            Add New Service Group
          </DialogTitle>
          <CloseIcon onClick={handleClose} sx={{ color: (theme) => theme.palette.secondary.main }}></CloseIcon>
          </Box>
          <hr></hr>
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogContent>
              <Box sx={{ marginBottom: "15px" }}>
                <TextFieldInput
                  isRequired
                  type={"text"}
                  control={control}
                  id="name"
                  label={"Service Group Name"}
                  variant="outlined"
                  fullWidth
                  sx={{ marginBottom: "12px" }}
                />
              </Box>
              <Box sx={{ marginBottom: "15px" }}>
                <TextFieldInput
                  isRequired
                  type={"text"}
                  control={control}
                  id="description"
                  label={"Description"}
                  variant="outlined"
                  fullWidth
                  sx={{ marginBottom: "12px" }}
                />
              </Box>
              <TextField
                id="iconUrl"
                select
                value={imgValue}
                control={control}
                defaultValue=""
                fullWidth
                label="Select Group Icon"
                InputProps={{
                  startAdornment:
                    imgValue === undefined ? "" : <img src={imgValue} alt="bodywork-icon" width="auto" height="24" />
                }}
              >
                <Typography variant="body2" sx={{ padding: "0 26px" }}>
                  Scroll through the available icons to find one that fits your needs.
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
                  <List component="div">
                    <ListItemButton
                      height="24"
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
              <Button type="submit" autoFocus variant="contained"  sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText, margin: "auto",
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  }
                }}>
                Create Group
              </Button>
            </DialogActions>
          </form>
         </Paper>
        
      </Dialog>
    </>
  );
}

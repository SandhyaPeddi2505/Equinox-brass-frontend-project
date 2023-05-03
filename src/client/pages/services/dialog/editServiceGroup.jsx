import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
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
import { updateServiceGroup } from "@redux/slices/serviceGroup";
import DeleteIcon from "@mui/icons-material/Delete";
import ConfirmDialog from "@components/dialog/confirmDialog";
import { deleteServiceGroup } from "../../../redux/slices/serviceGroup";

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

export default function EditServiceGroupDialog(props) {
  const dispatch = useDispatch();
  const { open, seteditopen, editdata } = props;
  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      name: "",
      description: ""
    }
  });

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
            message: "Service Group Deleted Successfully",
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
    console.log('✅ serviceGroupData    ', serviceGroupData)
    
    dispatch(updateServiceGroup(serviceGroupData))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: "Service Group Updated Successfully",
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
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth="md"
      >
        <Box sx={{ border: "1px solid black", margin: "10px", borderRadius: "5px" }}>
          <BootstrapDialogTitle
            id="customized-dialog-title"
            onClose={() => {
              handleClose();
            }}
          >
            Add New Service Group
          </BootstrapDialogTitle>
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
                label="Select group icon"
                InputProps={{
                  startAdornment:
                    imgValue === undefined ? (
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
                <MenuItem>
                  <List component="div" disablePadding>
                    <ListItemButton sx={{ pl: 4 }}>
                      {Icons.map((item, index) => {
                        return (
                          <ListItemIcon
                            onClick={() => {
                              selectIcon(item.name, item.url);
                            }}
                            key={index}
                          >
                            <img src={item.url} alt="bodywork-icon" width="24" height="24" />
                          </ListItemIcon>
                        );
                      })}
                    </ListItemButton>
                  </List>
                </MenuItem>
              </TextField>
            </DialogContent>
            <DeleteIcon onClick={oepnDeleteDialog}></DeleteIcon>
            <DialogActions>
              <Button type="submit" autoFocus variant="contained" sx={{ margin: "auto" }}>
                Create Group
              </Button>
            </DialogActions>
          </form>
        </Box>
      </BootstrapDialog>
      <ConfirmDialog open={isOpen} onClose={handleClickClose} onSave={() => handleDelete(delID)}>
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          Delete the Service Group
        </Box>
      </ConfirmDialog>
    </div>
  );
}


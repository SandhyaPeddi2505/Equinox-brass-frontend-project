import * as React from "react";

import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  Grid,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import DialogTitle from "@mui/material/DialogTitle";
import { createUserRolesData } from "@redux/slices/userRoleData";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useTheme } from "@mui/material/styles";

export default function AddNewRoleDialog(props) {
  const dispatch = useDispatch();
  const { permissions } = props;
  const theme = useTheme();
  const { handleSubmit, control, register } = useForm();
  const allPermissions = permissions?.map(() => false);

  const getPermission = (data, e) => {
    let index = data - 1;
    if (allPermissions[index] == false) {
      allPermissions[index] = true;
    } else {
      allPermissions[index] = false;
    }
  };

  const onSubmit = (data) => {
    const permissionPayload = [];
    allPermissions.map((item, index) => {
      if (item === true) {
        permissionPayload.push(permissions[index]);
      }
    });
    const rolesData = {
      ...data,
      accessIds: [...permissionPayload]
    };
    dispatch(createUserRolesData(rolesData))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].ADD_NEW_ROLE_SUCCESS_MESSAGE,
            type: "success"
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
      });
  };

  const handleDelete = () => {};

  const handleClose = () => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography variant="h6">Add New Role</Typography>
          </DialogTitle>
          <hr></hr>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <TextField id="outlined-basic" label="Role Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
            <TextField id="outlined-basic" label="Role Description" variant="outlined" fullWidth sx={{ mb: 2 }} />
            <Box>
              <Typography sx={{ fontWeight: "bold", marginBottom: "12px", marginTop: "24px" }}>
                Assign Permissions
              </Typography>
              <Typography variant="body2">To create a new role please select at least one permission</Typography>
            </Box>
            <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              <Grid item lg={2}>
                <Chip label="Permission A" />
              </Grid>
              <Grid item lg={2}>
                <Chip label="Permission B" />
              </Grid>
              <Grid item lg={2}>
                <Chip label="Permission C" />
              </Grid>
              <Grid item lg={2}>
                <Chip label="Permission D" />
              </Grid>
              <Grid item lg={2}>
                <Chip label="Permission E" />
              </Grid>
              <Grid item lg={2}>
                <Chip label="Permission F" />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
            <Button
              autoFocus
              onClick={handleClose}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main,
                border: 1
              }}
            >
              Cancel
            </Button>
            <Button
              autoFocus
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
            >
              Add Role
            </Button>
          </DialogActions>
        </Paper>
      </Dialog>
    </div>
  );
}

import * as React from "react";
import { isUndefined } from "lodash";
import { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  Box,
  Chip,
  DialogTitle,
  useTheme
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { createUserRolesData, getUserRolesData } from "@redux/slices/userRoleData";
import { showSnackBar } from "@redux/slices/global";
import TextFieldInput from "@components/textField";
import SelectUnselectChips from "@components/selectUnselectChips";

export default function AddNewRoleDialog(props) {
  const dispatch = useDispatch();
  // console.log(props, "................");
  const { permissions, open, closedialog } = props;
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      roleName: "",
      roleDescription: ""
    }
  });

  const onSubmit = (data) => {
    if (myData.length == 0) {
      dispatch(
        showSnackBar({
          open: true,
          message: "Select atleast One Permission",
          type: "error"
        })
      );
    } else {
      const rolesData = {
        ...data,
        accessIds: [...myData]
      };
      dispatch(createUserRolesData(rolesData))
        .unwrap()
        .then((resp) => {
          dispatch(
            showSnackBar({
              open: true,
              message: "Role Registered Successfully!",
              type: "success"
            })
          );
          dispatch(getUserRolesData());
          reset();
          closedialog();
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
          dispatch(getUserRolesData());
        });
    }
  };
  var myData = [];
  const handleSelectPermission1 = (obj) => {
    myData = obj;
  };

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={open} aria-labelledby="responsive-dialog-title">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography component="span">Add New Role</Typography>
          </DialogTitle>
          <hr></hr>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Box sx={{ marginBottom: "15px" }}>
              <TextFieldInput
                isRequired
                type={"text"}
                control={control}
                id="roleName"
                label="Role Name"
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
                id="roleDescription"
                label="Role Description"
                variant="outlined"
                fullWidth
                sx={{ marginTop: "12px" }}
              />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: "bold", marginBottom: "5px", marginTop: "24px" }}>
                Assign Permissions
              </Typography>
              <Typography variant="body2">To create a new role please select at least one permission</Typography>
            </Box>
            <SelectUnselectChips
              assignedText={"Assigned Permission"}
              selectText={null}
              assignedData={[]}
              selectData={props.permissions}
              // selectData={{}}
              addForm={false}
              formChipsState={true}
              // setSelectedData={{}}
              setSelectedData={handleSelectPermission1}
            />
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
            <Button
              autoFocus
              onClick={closedialog}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              autoFocus
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText
              }}
            >
              Add Role
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </div>
  );
}

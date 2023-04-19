import * as React from "react";
import { isUndefined } from "lodash";
import { useState, useEffect } from "react";
import { Button, Dialog, Grid, DialogActions, DialogContent, TextField, Typography, Box, Chip } from "@mui/material";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createUserRolesData } from "@redux/slices/userRoleData";
import { showSnackBar } from "@redux/slices/global";
import TextFieldInput from "@components/textField";
import { getUserRolesData } from "@redux/slices/userRoleData";
import SelectUnselectChips from "@pages/selectUnselectChips";

export default function AddNewRoleDialog(props) {
  console.log("🖖 ~ file: addNewRole.jsx:14 ~ AddNewRoleDialog ~ props:", props);
  const dispatch = useDispatch();
  // console.log(props, "................");
  const { permissions, open, closedialog } = props;
  const theme = useTheme();
  const { handleSubmit, control, register, reset } = useForm({
    defaultValues: {
      roleName: "",
      roleDescription: ""
    }
  });
  const allPermissions = permissions?.map(() => false);
  const [addedPerm, setAddedPerm] = useState([]);

  const getPermission = (data, e) => {
    let index = data - 1;
    if (allPermissions[index] == false) {
      allPermissions[index] = true;
    } else {
      allPermissions[index] = false;
    }
  };

  const onSubmit = (data) => {
    console.log(data, "onsubmit data", myData);
    const permissionPayload = [];
    // allPermissions.map((item, index) => {
    //   if (item === true) {
    //     permissionPayload.push(permissions[index]);
    //   }
    // });
    // console.log(permissionPayload, "permissionpayload");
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
      console.log("🖖 ~ file: addNewRole.jsx:59 ~ payload ~ rolesData:", rolesData);
      // }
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
    console.log("🖖 ~ file: index.jsx:115 ~ From Add Role ~ obj:", obj);
    myData = obj;
    console.log("🖖 ~ file: addNewRole.jsx:91 ~ handleSelectPermission1 ~ myData:", myData);
    // setAddedPerm([{ a: 1 }]);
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
            <Typography variant="h6">Add New Role</Typography>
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
              <Typography sx={{ fontWeight: "bold", marginBottom: "12px", marginTop: "24px" }}>
                Assign Permissions
              </Typography>
              <Typography variant="body2">To create a new role please select at least one permission</Typography>
            </Box>
            <SelectUnselectChips
              assignedText={"Assigned Permission"}
              selectText={"Select Permissions"}
              assignedData={[]}
              selectData={props.permissions}
              // selectData={{}}
              addForm={false}
              // setSelectedData={{}}
              setSelectedData={handleSelectPermission1}
            />
            {/* <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              {permissions?.map((item, index) => {
                return (
                  <Grid item lg={2} key={index}>
                    <Chip
                      onClick={(e) => {
                        getPermission(item.id, e);
                      }}
                      label={item.title}
                    />
                  </Grid>
                );
              })}
            </Grid> */}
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

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { isUndefined, uniqBy } from "lodash";
import { emitter } from "@utils/emitter";
import EditIcon from "@mui/icons-material/Edit";
import TextFieldInput from "@components/textField";
import {
  Grid,
  Container,
  Typography,
  TextField,
  Paper,
  Box,
  Link,
  List,
  ListItem,
  ListItemButton,
  Chip,
  IconButton,
  Button,
  Toolbar
} from "@mui/material";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
// import { getUserRoles, deleteUserRole } from "@redux/slices/userRole";
import { getUserRolesData, deleteUserRole, updateUserRolesData } from "@redux/slices/userRoleData";
import { getUserPermissions } from "@redux/slices/userPermissions";
import { useSelector, useDispatch } from "react-redux";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import { showSnackBar } from "@redux/slices/global";
import ConfirmDialog from "@components/dialog/confirmDialog";
// import { set } from "lodash";

import SelectUnselectChips from "@components/selectUnselectChips";

const Roles = () => {
  const dispatch = useDispatch();
  const rolesData = useSelector((state) => state.userRoleData.data);
  console.log("🖖 ~ file: index.jsx:41 ~ Roles ~ rolesData:", rolesData);
  const userPermissions = useSelector((state) => state.userPermissions.data);

  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      roleName: "",
      roleDescription: ""
    },
    values: {
      roleName: rolesData?.[0]?.roleName,
      roleDescription: rolesData?.[0]?.roleDescription
    }
  });

  const [open, setOpen] = useState(false);

  // *** STATE TO HIDE/SHOW FORM WHEN CLICKED ON PENCIL
  const [formInputState, setFormInputState] = useState(false);
  const [formChipsState, setFormChipsState] = useState(false);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const count = rolesData?.length;

  //  DELETE DIALOGUE
  const [isOpen, setIsOpen] = useState(false);
  const [delID, setDelID] = useState(0);

  useEffect(() => {
    return () => {
      // dispatch(getUserRoles());
      dispatch(getUserPermissions());
      dispatch(getUserRolesData());
    };
  }, []);

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    const onClickMethod = openDialog;

    const btnAttr = { title: "Add New Role", onClickMethod, isVisible: true };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);

  const [selectRole, setRole] = useState();
  // console.log("🖖 ~ file: index.jsx:41 ~ Roles ~ rolesData:", rolesData, selectRole);

  useEffect(() => {
    console.log("selectRole updated", selectRole);
  }, [selectRole]);

  const [value, setValueN] = useState("");
  const searchValue = (event) => {
    setValueN(event.target.value);
    const val = event.target.value;
    if (val.length > 1) {
      dispatch(getUserRolesData(event.target.value));
    } else {
      dispatch(getUserRolesData());
    }
  };

  // // UPDATES CHIPS EDIT STATE FROM FORM
  // const handleSetFormState = (inputState, chipState) => {
  //   setFormState({ inputEdit: inputState || formState.inputEdit, chipsEdit: chipState || formState.chipsEdit });
  // };

  const getRole = (e) => {
    rolesData.map((item, index) => {
      console.log("🖖 ~ file: index", typeof item.roleName, typeof e.target.outerText);
      console.log(
        "🖖 ~ file: index.jsx:108 ~ rolesData.map ~ item:",
        item.roleName,
        e.target.outerText,
        item.roleName === e.target.outerText ? "true" : "fasle"
      );
      if (e.target.outerText == item.roleName) {
        console.log("🖖 ~ file: index.jsx:102 ~ getRole ~ getRole:", e.target.outerText, rolesData, item);
        setRole(item);
        setValue("roleName", item.roleName);
        setValue("roleDescription", item.roleDescription);
      }
    });
    // dispatch(getUserRolesData(e.target.outerText));
  };

  const handleClickClose = (row) => {
    setIsOpen(!isOpen);
  };

  const handleDelete = (id) => {
    dispatch(deleteUserRole(id))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,

            message: "Role Delete Successfully!",

            type: "success"
          })
        );

        dispatch(getUserRolesData());

        handleClickClose();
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

        handleClickClose();
      });
  };

  const openConfirmDialog = (id) => {
    setDelID(id);

    setIsOpen(!isOpen);
  };

  const openDialog = () => {
    setOpen(true);
  };
  const closeDialog = () => {
    setOpen(false);
  };

  const handleSelectPermission = (obj) => {
    setSelectedPermissions((prevSelectedPermissions) => {
      return [...obj];
    });
  };

  useEffect(() => {
    console.log("selectedPermissions", selectedPermissions);
  }, [selectedPermissions]);

  const onSubmit = (data) => {
    const selRoleID = isUndefined(selectRole) ? rolesData?.[0]?.id : selectRole.id;

    setRole({ roleName: data.roleName, roleDescription: data.roleDescription });

    const payload = {
      id: selRoleID,
      roleName: data.roleName,
      roleDescription: data.roleDescription,
      accessIds: [...selectedPermissions]
    };

    dispatch(updateUserRolesData(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: "Role Permission Data Updated Successfully!",
            type: "success"
          })
        );
        dispatch(getUserPermissions());
        dispatch(getUserRolesData());
        setFormInputState(false);
        setFormChipsState(false);
      });
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper
            variant="outlined"
            sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, height: "100%" }}
          >
            <List>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                  paddingBottom: "12px"
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: (theme) => theme.palette.header.contrastText,

                    fontWeight: "bold",
                    paddingLeft: "24px"
                  }}
                >
                  Roles
                </Typography>
                <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main, marginRight: "8px" }}>
                  {count} Roles
                </Link>
              </Box>
              <TextField
                label="Search"
                onChange={searchValue}
                value={value}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <AttachMoneyIcon />
                    </InputAdornment>
                  )
                }}
                fullWidth
                id="free-solo-2-demo"
                sx={{
                  marginLeft: "15px",
                  maxWidth: { lg: "314px", md: "50px", sm: "50px" },
                  marginRight: "auto",
                  marginTop: "12px"
                }}
              />
            </List>
            {rolesData.length == 0 ? (
              <Typography sx={{ fontWeight: "bold", ml: "15px", p: 2, textAlign: "center" }}>No Data</Typography>
            ) : (
              rolesData.length &&
              rolesData?.map((role, index) => {
                return (
                  <List
                    key={index}
                    sx={{
                      display: "flex",
                      justifyContent: "space-around"
                    }}
                  >
                    <ListItem
                      sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", paddingLeft: "0", paddingRight: "0" }}
                    >
                      <ListItemButton onClick={getRole} p={0}>
                        {role.roleName}
                      </ListItemButton>
                    </ListItem>
                    <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", justifyContent: "end" }}>
                      <IconButton onClick={() => openConfirmDialog(role.id)}>
                        <DeleteOutlinedIcon></DeleteOutlinedIcon>
                      </IconButton>
                    </ListItem>
                  </List>
                );
              })
            )}
          </Paper>
        </Grid>
        <Grid item lg={8}>
          <Paper
            variant="outlined"
            sx={{ padding: "24px", height: "100%", backgroundColor: (theme) => theme.palette.primary.contrastText }}
          >
            {rolesData.length > 0 && (
              <Box sx={{ marginBottom: "48px", display: formInputState ? "none" : "block" }}>
                <Typography sx={{ fontWeight: "bold" }}>
                  {selectRole === undefined ? rolesData?.[0]?.roleName : selectRole.roleName}
                  <IconButton sx={{ ml: 4 }} onClick={() => setFormInputState(true)}>
                    <EditIcon />
                  </IconButton>
                </Typography>
                <Typography>
                  {selectRole === undefined ? rolesData?.[0]?.roleDescription : selectRole.roleDescription}
                </Typography>
              </Box>
            )}

            <Box component="div" sx={{ mt: 2, textAlign: "center", display: formInputState ? "block" : "none" }}>
              <form onSubmit={handleSubmit(onSubmit)}>
                {/* <Container> */}
                <Grid container spacing={3}>
                  <Grid item xs={6} md={4}>
                    <TextFieldInput type={"text"} isRequired id={"roleName"} label={"Role Name"} control={control} />
                  </Grid>
                  <Grid item xs={6} md={8}>
                    <TextFieldInput
                      type={"text"}
                      isRequired
                      id={"roleDescription"}
                      label={"Role Description"}
                      control={control}
                    />
                  </Grid>
                </Grid>
                {/* </Container> */}
              </form>
            </Box>

            <SelectUnselectChips
              assignedText={"Assigned Permission"}
              selectText={"Select Permissions"}
              assignedData={isUndefined(selectRole) ? rolesData?.[0]?.accessIds : selectRole.accessIds}
              // selectData={userPermissions}
              selectData={userPermissions}
              addForm={true}
              setSelectedData={handleSelectPermission}
              setFormChipsState={setFormChipsState}
              formChipsState={formChipsState}
              // setSelectedData={set`SelectedPermissions}
            />

            {(formInputState || formChipsState) && (
              <Toolbar sx={{ justifyContent: "flex-end", mt: 5 }}>
                <Button
                  color="info"
                  type="button"
                  onClick={() => {
                    setFormInputState(false);
                    setFormChipsState(false);
                    console.log("Clicked cancel");
                  }}
                >
                  Cancel
                </Button>
                <Button
                  color="info"
                  variant="outlined"
                  onClick={handleSubmit(onSubmit)}
                  sx={{
                    ml: 2
                  }}
                >
                  Save Changes
                </Button>
              </Toolbar>
            )}
          </Paper>
        </Grid>
      </Grid>
      <AddNewRoleDialog
        permissions={userPermissions}
        open={open}
        closedialog={closeDialog}
        assignedText={"Assigned Permission"}
        // assignedText={undefined}
        selectText={"Select Permissions"}
        assignedData={isUndefined(selectRole) ? rolesData?.[0]?.accessIds : selectRole.accessIds}
        formChipsState={formChipsState}
        // selectData={userPermissions}
        selectData={userPermissions}
      />
      <ConfirmDialog open={isOpen} onClose={handleClickClose} btnTxt="Yes" onSave={() => handleDelete(delID)}>
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          Do you want to Delete this record?
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default Roles;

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

import SelectUnselectChips from "@pages/selectUnselectChips";

const Roles = () => {
  const dispatch = useDispatch();
  const rolesData = useSelector((state) => state.userRoleData.data);
  const userPermissions = useSelector((state) => state.userPermissions.data);
  console.log("🖖 ~ file: index.jsx:36 ~ Roles ~ userPermissions:", rolesData);

  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      roleName: rolesData?.[0]?.roleName,
      roleDescription: rolesData?.[0]?.roleDescription
    },
    values: {
      roleName: rolesData?.[0]?.roleName,
      roleDescription: rolesData?.[0]?.roleDescription
    }
  });

  const [open, setOpen] = useState(false);

  // *** STATE TO HIDE/SHOW FORM WHEN CLICKED ON PENCIL
  const [formState, setFormState] = useState(false);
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

  const getRole = (e) => {
    rolesData.map((item, index) => {
      if (e.target.outerText === item.roleName) {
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
    console.log("🖖 ~ file: index.jsx:115 ~ handleSelectPermission ~ obj:", obj);
    setSelectedPermissions((prevSelectedPermissions) => {
      // console.log(
      //   "🖖 ~ file: index.jsx:116 ~ setSelectedPermissions ~ prevSelectedPermission:",
      //   prevSelectedPermissions,
      //   obj
      // );
      // if (prevSelectedPermissions.includes(obj)) {
      //   console.log("in if")
      //   return prevSelectedPermissions.filter((chip) => chip !== obj);
      // } else {
      //   console.log("in if else")
      //   return [...prevSelectedPermissions, obj];
      // }
      return [...obj];
    });
  };

  // const handleSelectPermission = (obj) => {
  //   console.log("🖖 ~ file: index.jsx:115 ~ handleSelectPermission ~ obj:", obj);
  //   // setSelectedPermissions((selectedPermissions) => [...selectedPermissions, obj]);

  //   // const exists = selectedPermissions.some((item) => item.key === obj.key && item.value === obj.value);
  //   // console.log("🖖 ~ file: index.jsx:119 ~ handleSelectPermission ~ exists:", exists);

  //   // If the object does not exist in the array, update the state
  //   // if (!exists) {
  //   //   setSelectedPermissions((prevArray) => [...prevArray, obj]);
  //   // }

  //   const index = selectedPermissions.findIndex((item) => item.key === obj.key && item.value === obj.value);
  //   console.log("🖖 ~ file: index.jsx:127 ~ handleSelectPermission ~ index:", index);

  //   if (index !== -1) {
  //     // If the object exists, remove it from the state array
  //     const newArray = selectedPermissions.filter((item) => item.key !== obj.key || item.value !== obj.value);
  //     console.log("🖖 ~ file: index.jsx:132 ~ handleSelectPermission ~ newArray:", newArray);
  //     setSelectedPermissions(newArray);
  //   }

  //   // Add the new object to the state array
  //   setSelectedPermissions((prevArray) => [...prevArray, obj]);
  // };

  useEffect(() => {
    console.log("selectedPermissions", selectedPermissions);
  }, [selectedPermissions]);

  const onSubmit = (data) => {
    // var accessIDs = isUndefined(selectRole) ? rolesData?.[0]?.accessIds : selectRole.accessIds;
    var selRoleID = isUndefined(selectRole) ? rolesData?.[0]?.id : selectRole.id;

    // console.log("🖖 ~ file: index.jsx:116 ~ onSubmit ~ accessIDs:", accessIDs);
    // // if (isUndefined(selectedPermissions)) {
    // accessIDs = accessIDs.map((x) => [...x, selectedPermissions]);
    // // }
    // console.log(selectedPermissions, accessIDs, data);
    console.log(data, "data from form", selRoleID);
    // console.log(accessIDs, "accesssids");
    console.log(selectedPermissions, "selected permissions");

    const payload = {
      id: selRoleID,
      roleName: data.roleName,
      roleDescription: data.roleDescription,
      // ids: [...accessIDs, ...selectedPermissions]
      accessIds: [...selectedPermissions]
    };
    console.log(payload, "?????????????????");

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
        setFormState(false);
        dispatch(getUserPermissions());
        dispatch(getUserRolesData());
      });
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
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
                      <ListItemButton onClick={getRole} disablePadding>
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
          {/* <Button variant="outlined" onClick={openDialog}>
            Primary
          </Button> */}
          <Paper
            variant="outlined"
            sx={{ padding: "24px", height: "100%", backgroundColor: (theme) => theme.palette.primary.contrastText }}
          >
            <Box sx={{ marginBottom: "48px", display: formState ? "none" : "block" }}>
              <Typography sx={{ fontWeight: "bold" }}>
                {selectRole === undefined ? rolesData?.[0]?.roleName : selectRole.roleName}
                <IconButton sx={{ ml: 4 }} onClick={() => setFormState(!formState)}>
                  <EditIcon />
                </IconButton>
              </Typography>
              <Typography>
                {selectRole === undefined ? rolesData?.[0]?.roleDescription : selectRole.roleDescription}
              </Typography>
            </Box>

            <Box component="div" sx={{ mt: 2, textAlign: "center", display: formState ? "block" : "none" }}>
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
              // setSelectedData={set`SelectedPermissions}
            />

            {formState && (
              <Toolbar sx={{ justifyContent: "flex-end", mt: 5 }}>
                <Button color="info" variant="outlined" onClick={handleSubmit(onSubmit)}>
                  Save Changes
                </Button>
                <Button
                  color="info"
                  type="button"
                  sx={{
                    ml: 2
                  }}
                  onClick={() => setFormState(false)}
                >
                  Cancel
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

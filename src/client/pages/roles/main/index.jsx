import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { isUndefined } from "lodash";
import { emitter } from "@utils/emitter";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import AttachMoneyIcon from "@mui/icons-material/Search";

import TextFieldInput from "@components/textField";
import {
  Grid,
  Typography,
  TextField,
  Paper,
  Box,
  Link,
  List,
  ListItem,
  ListItemButton,
  IconButton,
  Button,
  Toolbar
} from "@mui/material";

import { getUserRolesData, deleteUserRole, updateUserRolesData } from "@redux/slices/userRoleData";
import { getUserPermissions } from "@redux/slices/userPermissions";
import { useSelector, useDispatch } from "react-redux";
import InputAdornment from "@mui/material/InputAdornment";
import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import { showSnackBar } from "@redux/slices/global";
import ConfirmDialog from "@components/dialog/confirmDialog";

import SelectUnselectChips from "@components/selectUnselectChips";

import { locales } from "@translations";

const Roles = () => {
  const dispatch = useDispatch();
  const rolesData = useSelector((state) => state.userRoleData.data);
  const userPermissions = useSelector((state) => state.userPermissions.data);

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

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
      dispatch(getUserPermissions());
      dispatch(getUserRolesData());
    };
  }, []);

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({ title: locales[language].ADD_NEW_ROLE, onClickMethod: openDialog, isVisible: true });
  }, [language]);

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
        setRole(item);
        setValue("roleName", item.roleName);
        setValue("roleDescription", item.roleDescription);
      }
    });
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
            message: locales[language].ROLE.concat(" ", locales[language].DELETED, " ", locales[language].SUCCESSFULLY),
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

  const onSubmit = (data) => {
    // const selRoleID = rolesData?.[0]?.id;
    const selRoleID = selectRole ? selectRole.id : rolesData?.[0]?.id;

    setRole({ roleName: data.roleName, roleDescription: data.roleDescription, accessIds: [...selectedPermissions] });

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
            message: locales[language].ROLE.concat(" ", locales[language].UPDATED, " ", locales[language].SUCCESSFULLY),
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
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              height: "100%",
              maxHeight: "500px",
              overflowY: "auto"
            }}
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
                  {locales[language].ROLES}
                </Typography>
                <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main, marginRight: "8px" }}>
                  {count} {locales[language].ROLES}
                </Link>
              </Box>
              <TextField
                label={locales[language].SEARCH}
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
            {rolesData.length === 0 ? (
              <Typography sx={{ fontWeight: "bold", ml: "15px", p: 2, textAlign: "center" }}>{locales[language].NO_DATA}</Typography>
            ) : (
              rolesData.length &&
              rolesData?.map((role, index) => {
                return (
                  <List
                    key={index}
                    sx={{
                      display: "flex",
                      justifyContent: "space-around",
                      bgcolor: (theme) => theme.palette.background.paper,
                      borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
                    }}
                  >
                    <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                      <ListItemButton
                        onClick={getRole}
                        disablePadding
                        disableRipple
                        disableFocusRipple
                        sx={{
                          "&:hover": {
                            bgcolor: "transparent",
                            cursor: "pointer"
                          }
                        }}
                      >
                        {role.roleName}
                      </ListItemButton>
                    </ListItem>
                    <ListItem sx={{ justifyContent: "end" }}>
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
            sx={{
              padding: "24px",
              height: "100%",
              maxHeight: "500px",
              overflowY: "auto",
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            {rolesData.length > 0 && (
              <Box sx={{ marginBottom: "48px", display: formInputState ? "none" : "block" }}>
                <Typography sx={{ fontWeight: "bold" }}>
                  {isUndefined(selectRole) ? rolesData?.[0]?.roleName : selectRole.roleName}
                  <IconButton sx={{ ml: 4 }} onClick={() => setFormInputState(true)}>
                    <EditIcon />
                  </IconButton>
                </Typography>
                <Typography>
                  {isUndefined(selectRole) ? rolesData?.[0]?.roleDescription : selectRole.roleDescription}
                </Typography>
              </Box>
            )}

            <Box component="div" sx={{ mt: 2, textAlign: "center", display: formInputState ? "block" : "none" }}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={3}>
                  <Grid item xs={6} md={4}>
                    <TextFieldInput
                      type={"text"}
                      isRequired
                      id={"roleName"}
                      label={locales[language].ROLE.concat(" ", locales[language].NAME)}
                      control={control}
                    />
                  </Grid>
                  <Grid item xs={6} md={8}>
                    <TextFieldInput
                      type={"text"}
                      isRequired
                      id={"roleDescription"}
                      label={locales[language].ROLE.concat(" ", locales[language].DESCRIPTION)}
                      control={control}
                    />
                  </Grid>
                </Grid>
              </form>
            </Box>

            <SelectUnselectChips
              assignedText={locales[language].ASSIGN_PERMISSIONS}
              selectText={locales[language].SELECT_PERMISSIONS}
              assignedData={isUndefined(selectRole) ? rolesData?.[0]?.accessIds : selectRole?.accessIds}
              selectData={userPermissions}
              addForm={true}
              setSelectedData={handleSelectPermission}
              setFormChipsState={setFormChipsState}
              formChipsState={formChipsState}
            />

            {(formInputState || formChipsState) && (
              <Toolbar sx={{ justifyContent: "flex-end", mt: 5 }}>
                <Button
                  color="info"
                  type="button"
                  onClick={() => {
                    setFormInputState(false);
                    setFormChipsState(false);
                  }}
                >
                  {locales[language].CANCEL}
                </Button>
                <Button
                  color="info"
                  variant="outlined"
                  onClick={handleSubmit(onSubmit)}
                  sx={{
                    ml: 2
                  }}
                >
                  {locales[language].SAVE_CHANGES}
                </Button>
              </Toolbar>
            )}
          </Paper>
        </Grid>
      </Grid>
      <AddNewRoleDialog permissions={userPermissions} open={open} closedialog={closeDialog} />
      <ConfirmDialog
        open={isOpen}
        onClose={handleClickClose}
        btnTxt={locales[language].YES}
        onSave={() => handleDelete(delID)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default Roles;

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { isUndefined, has } from "lodash";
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
import RolesStyles from "./rolesStyleConstants";
import { errorMessage, successMessage, REGEX } from "@config/app-config";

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

  useEffect(() => {
    console.log("USe Effect", selectRole);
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
        setRole();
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

  useEffect(() => {
    console.log("selectedPermissions", selectedPermissions);
  }, [selectedPermissions]);

  const handleSelectPermission = (obj) => {
    console.log("🖖 ~ file: index.jsx:146 ~ handleSelectPermission ~ obj:", obj);

    setSelectedPermissions((prevSelectedPermissions) => {
      return [...obj];
    });
  };

  const onSubmit = (data) => {
    const selRoleID = has(selectRole, "id") ? selectRole.id : rolesData[0].id;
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
          <Paper variant="outlined" sx={RolesStyles().rolesPaper}>
            <List>
              <Box sx={RolesStyles().rolesBox}>
                <Typography variant="h6" sx={RolesStyles().rolesTypography}>
                  {locales[language].ROLES}
                </Typography>
                <Typography
                  variant="body1"
                  href="#"
                  underline="none"
                  sx={{
                    color: (theme) => theme.palette.button.main,
                    marginRight: "8px",
                    fontWeight: "400",
                    fontSize: "12px",
                    color: "#84858F"
                  }}
                >
                  {count}
                </Typography>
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
                sx={RolesStyles().rolesTextField}
              />
            </List>
            {rolesData.length === 0 ? (
              <Typography sx={{ fontWeight: "bold", ml: "15px", p: 2, textAlign: "center" }}>
                {locales[language].NO_DATA}
              </Typography>
            ) : (
              rolesData.length &&
              rolesData?.map((role, index) => {
                return (
                  <List key={index} sx={RolesStyles().rolesList}>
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
          <Paper variant="outlined" sx={RolesStyles().rolesPaperGrid}>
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
                      pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
                    />
                  </Grid>
                  <Grid item xs={6} md={8}>
                    <TextFieldInput
                      type={"text"}
                      isRequired
                      id={"roleDescription"}
                      label={locales[language].ROLE.concat(" ", locales[language].DESCRIPTION)}
                      control={control}
                      pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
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
                  type="button"
                  variant="outlined"
                  onClick={() => {
                    setFormInputState(false);
                    setFormChipsState(false);
                  }}
                  sx={{
                    color: (theme) => theme.palette.button.main,
                    borderColor: (theme) => theme.palette.button.main,
                    "&:hover": {
                      borderColor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].CANCEL}
                </Button>
                <Button
                  onClick={handleSubmit(onSubmit)}
                  sx={{
                    ml: 2,
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].SAVE_CHANGES}
                </Button>
              </Toolbar>
            )}
          </Paper>
        </Grid>
      </Grid>
      <AddNewRoleDialog permissions={userPermissions} open={open} setopen={setOpen} />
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

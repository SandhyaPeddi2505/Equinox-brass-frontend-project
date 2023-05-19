import {
  Box,
  Button,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  Paper,
  TextField,
  Toolbar,
  Typography
} from "@mui/material";
import { REGEX, errorMessage } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { deleteUserRole, getUserRolesData, updateUserRolesData } from "@redux/slices/userRoleData";
import { has, isUndefined } from "lodash";
import { useDispatch, useSelector } from "react-redux";

import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import AttachMoneyIcon from "@mui/icons-material/Search";
import ConfirmDialog from "@components/dialog/confirmDialog";
import DeleteIcon from "@assets/images/svg/deleteIcon.svg";
import EditFormIcon from "@assets/images/svg/editAction.svg";
import InputAdornment from "@mui/material/InputAdornment";
import RolesStyles from "./rolesStyleConstants";
import SelectUnselectChips from "@components/selectUnselectChips";
import TextFieldInput from "@components/textField";
import { emitter } from "@utils/emitter";
import { getUserPermissions } from "@redux/slices/userPermissions";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";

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

  useEffect(() => {
    setRole(rolesData[0]);
  }, [rolesData]);

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({
      title: locales[language].ADD_NEW_ROLE,
      onClickMethod: openDialog,
      isVisible: true,
      pageHeader: "Roles"
    });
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

  const handleSelectPermission = (obj) => {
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
      <Grid container spacing={4}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={RolesStyles().rolesPaper}>
            <List>
              <Box sx={RolesStyles().rolesBox}>
                <Typography sx={RolesStyles().rolesTypography}>{locales[language].ROLES}</Typography>
                <Typography href="#" underline="none" sx={RolesStyles().badgeStyle}>
                  {count}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginLeft: "24px",
                  marginRight: "24px"
                }}
              >
                <TextField
                  label={locales[language].SEARCH_ROLES}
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
                  size="small"
                  id="free-solo-2-demo"
                  // sx={RolesStyles().rolesTextField}
                />
              </Box>
            </List>
            {rolesData.length === 0 ? (
              <Typography sx={RolesStyles().listNoData}>{locales[language].NO_DATA}</Typography>
            ) : (
              rolesData.length &&
              rolesData?.map((role, index) => {
                return (
                  <List
                    key={index}
                    sx={{
                      bgcolor: (theme) => theme.palette.background.default,
                      paddingTop: "0px",
                      paddingBottom: "0px"
                    }}
                  >
                    <ListItem
                      // sx={{
                      //   backgroundColor:
                      //     role?.id === selectRole?.id ? (theme) => theme.palette.primary.lightPurple : "null"
                      // }}
                      sx={
                        role?.id === selectRole?.id
                          ? { backgroundColor: "#f7f5fd", fontWeight: 600 }
                          : {
                              borderColor: (theme) => theme.palette.button.main,
                              backgroundColor: (theme) => theme.palette.button.contrastText,
                              "&::after": {
                                content: '""',
                                position: "absolute",
                                left: 0,
                                right: 0,
                                bottom: 0,
                                height: "1px",
                                width: "90%",
                                borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                                margin: "auto"
                              }
                            }
                      }
                    >
                      <ListItemButton
                        onClick={getRole}
                        disablePadding
                        disableRipple
                        disableFocusRipple
                        sx={RolesStyles().listButtonStyle}
                      >
                        {role.roleName}
                      </ListItemButton>
                      <IconButton onClick={() => openConfirmDialog(role.id)} sx={RolesStyles().deleteLocationIcon}>
                        <img src={DeleteIcon} />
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
              <Box
                sx={{
                  marginBottom: "48px",
                  display: formInputState ? "none" : "block"
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography sx={RolesStyles().subTitle}>
                    {isUndefined(selectRole) ? rolesData?.[0]?.roleName : selectRole.roleName}
                  </Typography>
                  <img src={EditFormIcon} onClick={() => setFormInputState(true)} />
                </Box>
                <Typography sx={RolesStyles().subTitleDesc}>
                  {isUndefined(selectRole) ? rolesData?.[0]?.roleDescription : selectRole.roleDescription}
                </Typography>
              </Box>
            )}

            <Box component="div" sx={{ mt: 1, textAlign: "center", display: formInputState ? "block" : "none" }}>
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
                      size="small"
                      fullWidth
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
              assignButtonText="Assign Permission"
            />

            {(formInputState || formChipsState) && (
              <Toolbar sx={{ justifyContent: "flex-end", mt: 16 }}>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={() => {
                    setFormInputState(false);
                    setFormChipsState(false);
                  }}
                  sx={RolesStyles().cancelButton}
                >
                  {locales[language].CANCEL}
                </Button>
                <Button onClick={handleSubmit(onSubmit)} sx={RolesStyles().saveButton}>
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

import {
  Box,
  Button,
  CircularProgress,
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
import { has, isUndefined, first as _first } from "lodash";
import { useDispatch, useSelector } from "react-redux";
import { encryptJSONArrayToBase64, decryptBase64ToJSONArray } from "@utils/common.js";
import { triggerLogout, getCachedUser } from "@config/msal-auth";
import { getUserRoles } from "@redux/slices/usersRoles.slice.js";
import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import AttachMoneyIcon from "@mui/icons-material/Search";
import Backdrop from "@components/loader";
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
  const [selectRole, setRole] = useState();

  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      roleName: "",
      roleDescription: ""
    },
    values: {
      roleName: selectRole ? selectRole.roleName : _first(rolesData)?.roleName,
      roleDescription: selectRole ? selectRole?.roleDescription : _first(rolesData)?.roleDescription
    }
  });
  const getUserName = async () => {
    const username = await getCachedUser()?.username?.toLowerCase();
    return username;
  };
  const [open, setOpen] = useState(false);
  const [rolesCompleteList, setRolesCompleteList] = useState(rolesData);
  // *** STATE TO HIDE/SHOW FORM WHEN CLICKED ON PENCIL
  const [formInputState, setFormInputState] = useState(false);
  const [formChipsState, setFormChipsState] = useState(false);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [isDataLoading, setIsLoading] = useState(false);
  const [count, setCount] = useState(0);
  //  DELETE DIALOGUE
  const [isOpen, setIsOpen] = useState(false);
  const [delID, setDelID] = useState(0);
  const [newRole, setNewRole] = useState();
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  useEffect(() => {
    setIsLoading(true);
    dispatch(getUserPermissions());
    dispatch(getUserRolesData())
      .unwrap()
      .then((response) => {
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    setRolesCompleteList(rolesData);
    if (newRole) {
      setRole(newRole?.role);
    } else {
      setRole(_first(rolesData));
    }
    setCount(rolesData.length);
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


  const getRole = (e) => {
    rolesData?.map((item, index) => {
      if (e.target.outerText === item.roleName) {
        setRole(item);
        setNewRole(item);
        setValue("roleName", item.roleName);
        setValue("roleDescription", item.roleDescription);
      }
    });
  };

  const handleClickClose = (row) => {
    setIsOpen(!isOpen);
  };

  const handleDelete = (id) => {
    setIsLoading(true);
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
        setIsLoading(false);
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
        setIsLoading(false);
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
  const locationDropUpdate=(res)=>{
    dispatch(getUserRoles(res))
    .unwrap()
    .then((resp) => {
        resp && localStorage.setItem("userLocationRoles", encryptJSONArrayToBase64(resp?.locationRoles));
       const selectedSpaLocaion = _first(resp?.locationRoles);
        localStorage.setItem("selectedSpaLocation", encryptJSONArrayToBase64(selectedSpaLocaion));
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
}
  const onSubmit = (data) => {
    const selRoleID = has(selectRole, "roleId") ? selectRole.roleId : _first(rolesData)?.roleId;
    setLoading(true);
    if (selectedPermissions.length === 0) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].TO_CREATE_ATLEAST_ONE_PERMISSION,
          type: "error"
        })
      );
      setLoading(false);
      return;
    }

    const accessIds = selectedPermissions.map(({ key: accessId, value: accessName }) => ({
      accessId,
      accessName,
      accessDescription: "",
      applicationId: 1,
      active: true
    }));

    setRole({
      role: {
        roleName: data.roleName,
        roleDescription: data.roleDescription,
        accessDetails: [...accessIds],
        applicationId: 1
      },
      createdBy: {
        userId: createdBy,
        role: data.roleName
      },
      asyncRequest: true
    });

    const payload = {
      role: {
        roleId: selRoleID,
        roleName: data.roleName,
        roleDescription: data.roleDescription,
        accessDetails: [...accessIds],
        applicationId: 1
      },
      createdBy: {
        userId: createdBy,
        role: data.roleName
      },
      asyncRequest: true
    };

    setNewRole({
      role: {
        roleId: selRoleID,
        roleName: data.roleName,
        roleDescription: data.roleDescription,
        accessDetails: selectedPermissions,
        applicationId: 1
      },
      createdBy: {
        userId: createdBy,
        role: data.roleName
      },
      asyncRequest: true
    });
    setIsLoading(true);
    dispatch(updateUserRolesData(payload))
      .unwrap()
      .then((resp) => {
        localStorage.removeItem("selectedSpaLocation");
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
        setIsLoading(false);
        getUserName().then((res) => {
          locationDropUpdate(res); 
         });
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });     
  };

  const handleChange = (prop) => (event) => {
    const filteredRolesData = rolesData?.filter(({ roleName }) => {
      return roleName?.toLowerCase()?.includes(event?.target?.value?.toLowerCase());
    });
    setCount((filteredRolesData || rolesData)?.length || 0);
    setRolesCompleteList(filteredRolesData || rolesData);
  };

  return !isDataLoading ? (
    <>
      <Grid container spacing={4}>
        <Grid item lg={4} md={4}>
          <Paper variant="outlined" sx={RolesStyles().rolesPaper}>
            <List>
              <Box sx={RolesStyles().rolesBox}>
                <Typography sx={RolesStyles().rolesTypography}>{locales[language].ROLES}</Typography>
                <Typography href="#" underline="none" sx={RolesStyles().badgeStyle}>
                  {count}
                </Typography>
              </Box>
              <Box sx={RolesStyles().rolesTextFieldBox}>
                <TextField
                  label={locales[language].SEARCH_ROLES}
                  onChange={handleChange()}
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
                />
              </Box>
            </List>
            {(rolesCompleteList || rolesData)?.length === 0 ? (
              <Typography sx={RolesStyles().listNoData}>{locales[language].NO_DATA}</Typography>
            ) : (
              (rolesCompleteList || rolesData)?.length &&
              (rolesCompleteList || rolesData)?.map((role, index) => {
                return (
                  <List key={index} sx={RolesStyles().listStyle}>
                    <ListItem
                      sx={
                        role?.roleId === selectRole?.roleId
                          ? { backgroundColor: "#f7f5fd", fontWeight: 600, borderBottom: "none" }
                          : {
                              borderColor: (theme) => theme.palette.button.main,
                              backgroundColor: (theme) => theme.palette.button.contrastText,
                              color: (theme) => theme.palette.info.greyText,
                              opacity: "40",
                              fontWeight: 600,
                              fontSize: "14px",
                              "&::after": {
                                content: '""',
                                position: "absolute",
                                left: 0,
                                right: 0,
                                bottom: 0,
                                height: "1px",
                                width: "90%",
                                borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                                marginLeft: "24px"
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
                      <IconButton onClick={() => openConfirmDialog(role.roleId)} sx={RolesStyles().deleteLocationIcon}>
                        <img src={DeleteIcon} />
                      </IconButton>
                    </ListItem>
                  </List>
                );
              })
            )}
          </Paper>
        </Grid>
        <Grid item lg={8} md={8}>
          <Paper variant="outlined" sx={RolesStyles().rolesPaperGrid}>
            {rolesData?.length > 0 && (
              <Box
                sx={{
                  marginBottom: "48px",
                  display: formInputState ? "none" : "block"
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography sx={RolesStyles().subTitle}>
                    {isUndefined(selectRole) ? _first(rolesData)?.roleName : selectRole.roleName}
                  </Typography>
                  <img src={EditFormIcon} onClick={() => setFormInputState(true)} />
                </Box>
                <Typography sx={RolesStyles().subTitleDesc}>
                  {isUndefined(selectRole) ? _first(rolesData)?.roleDescription : selectRole.roleDescription}
                </Typography>
              </Box>
            )}

            <Box component="div" sx={{ mt: 1, textAlign: "center", display: formInputState ? "block" : "none" }}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={3}>
                  <Grid item xs={6} md={4}>
                    <TextFieldInput
                      size="small"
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
                      fullWidth
                      isRequired
                      id={"roleDescription"}
                      label={locales[language].ROLE.concat(" ", locales[language].DESCRIPTION)}
                      control={control}
                      pattern={[
                        { value: REGEX.ALPHABATES, message: errorMessage.validText },
                        { value: REGEX.NUMERIC, message: errorMessage.validText }
                      ]}
                    />
                  </Grid>
                </Grid>
              </form>
            </Box>

            <SelectUnselectChips
              assignedText={locales[language].ASSIGNED_PERMISSIONS}
              selectText={locales[language].SELECT_PERMISSIONS}
              assignedData={isUndefined(selectRole) ? rolesData?.[0]?.accessDetails : selectRole?.accessDetails}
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
      <AddNewRoleDialog permissions={userPermissions} open={open} setopen={setOpen} setIsLoading={setIsLoading} />
      <ConfirmDialog
        open={isOpen}
        onClose={handleClickClose}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        onSave={() => handleDelete(delID)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  ) : (
    <Backdrop open={isDataLoading} />
  );
};

export default Roles;

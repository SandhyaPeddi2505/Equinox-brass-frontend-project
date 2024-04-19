import "./detailsDialog.scss";

import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  DialogContent,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { uniqBy as _uniqBy, isEmpty } from "lodash";
import { createUser, deleteUser, getUsers, updateUser } from "@redux/slices/users";
import { useDispatch, useSelector } from "react-redux";
import { encryptJSONArrayToBase64, decryptBase64ToJSONArray } from "@utils/common.js";
import DeleteBlueAction from "@assets/images/svg/delete-icon-user.svg";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import HomeBlue from "@assets/images/svg/home-icon-user.svg";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import SelectUnselectChips from "../commonComponents/selectUnselectChips";
import UserStyles from "./userStyleConstants";
import { getUserRolesData } from "@redux/slices/userRoleData";
import { locales } from "@translations";
import { locationsList } from "@redux/slices/locations.slice";
import { showSnackBar } from "@redux/slices/global";
import { successMessage, constants, RoleDetails, AllLocations } from "@config/app-config";
import { triggerLogout, getCachedUser } from "@config/msal-auth";
import { getUserRoles } from "@redux/slices/usersRoles.slice.js";

const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation))?.locationId;

const filterRoles = (assignedRoles, allRoles) => {
  const filteredList = [];
  if (allRoles.length > 0) {
    allRoles.map((role) => {
      if (!assignedRoles?.find((asrol) => asrol.key === role.key)) {
        filteredList.push(role);
      }
    });
  }
  return filteredList;
};

const userLocations2 = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [roles, setRoles] = useState([]);
  const [phoneNo, setPhoneNo] = useState(props?.phoneNo);
  const [email, setEmail] = useState(props?.email);
  const [active, setActive] = useState(props?.activeSwitch);
  let selectedSpaLocaion = {};
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    selectedSpaLocaion = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }
  const getUserName = async () => {
    const username = await getCachedUser()?.username?.toLowerCase();
    return username;
  };
  const [assignedLoc, setAssignedLoc] = useState(() => {
    const initialState = [];
    props?.assignedLocations?.userLocationRoles?.map((d) => {
      const location = {};
      location.id = d.locationId;
      location.name = d.locationName;
      location.address = d?.address;
      location.isDefault = d?.isDefault;
      const roles = [];
      d?.roles?.map((r) => {
        const rol = {};
        rol.id = r.roleId;
        rol.name = r.roleName;
        roles.push(rol);
      });

      initialState.push({ ...location, roles });
    });
    return initialState;
  });

  const [locations, setLocation] = useState([]);
  const [isSetupNewLocation, setupNewLocation] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [allRoles, setAllRoles] = useState([]);
  const [allExistingRolls, setAllExisitingRoles] = useState([]);
  const [formChipsState, setFormChipsState] = useState(false);
  const [newlySelctedLocation, setNewLocation] = useState(null);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteID, setDeleteID] = useState(false);
  const [showSaveCancel, setShowSaveCancel] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [deletedLoc, setDeletedLoc] = useState([]);
  const [isDelete, setIsDelete] = useState(false);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const newLocation = {
    label: "All Locations",
    id: -99
  };
  useEffect(() => {
    if (props?.userChange) {
      setShowSaveCancel(props?.userChange);
    }
  }, [props.userChange]);
  useEffect(() => {
    dispatch(getUserRolesData())
      .unwrap()
      .then((resp) => {
        const rolesArray = [];
        if (resp && resp.length > 0) {
          resp.map((res) => {
            const role = {};
            role.key = res.roleId;
            role.value = res.roleName;
            rolesArray.push(role);
          });
        }
        setAllExisitingRoles(rolesArray);
        setAllRoles(rolesArray);
      });
  }, []);

  useEffect(() => {
    const filteredManagerAdminData = allRoles?.filter((item) => {
      const upperCaseValue = item.value.replace(/\s/g, "").toUpperCase();
      return upperCaseValue === RoleDetails.ADMIN || upperCaseValue === RoleDetails.MANAGER;
    });
    if ((newlySelctedLocation?.id || selectedLocationId) === AllLocations.ALLLOCATION_ID) {
      setAllRoles(filteredManagerAdminData);
    } else {
      setAllRoles(allExistingRolls);
    }
  }, [allExistingRolls, allRoles, newlySelctedLocation, selectedLocationId]);

  useEffect(() => {
    dispatch(locationsList())
      .unwrap()
      .then((resp) => {
        const filteredLocationListData = resp?.data?.filter((location) => {
          return !assignedLoc.some((allocated) => allocated?.id === location?.id);
        });
        const locationsArray = [];
        if (resp && resp?.data?.length > 0) {
          filteredLocationListData?.map((loc) => {
            const location = {};
            location.id = loc?.id;
            location.name = loc?.name;
            location.address = `${loc.addressLine1}${loc.addressLine2 ? `, ${loc.addressLine2}` : ""}`;
            location.isDefault = loc.isDefault;
            locationsArray.push(location);
          });
        }

        locationsArray.unshift({
          id: newLocation?.id,
          name: newLocation?.label,
          address: "All Locations",
          isDefault: false
        });
        setLocation(locationsArray);
        const modifiedAssignedLoc = [];
        assignedLoc.length > 0 &&
          assignedLoc.map((asLoc) => {
            const locDetails = locationsArray.find((loc) => loc.id === asLoc.id);
            asLoc.roles = asssignedRolesArray(asLoc);
            asLoc.address = asLoc?.address;
            modifiedAssignedLoc.push(asLoc);
          });
        if (assignedLoc.length > 0) {
          const rolesArray = asssignedRolesArray(modifiedAssignedLoc[0]);
          setRoles(rolesArray);
          setCurrentLocation({ ...modifiedAssignedLoc[0], roles: rolesArray });
          setAssignedLoc(modifiedAssignedLoc);
        } else {
          const defaultLoc = locationsArray.find((loc) => loc.id === selectedSpaLocaion.locationId);
          defaultLoc.isDefault = true;
          setAssignedLoc([defaultLoc]);
          const rolesArray = asssignedRolesArray(defaultLoc);
          setRoles(rolesArray);
          setCurrentLocation({ ...defaultLoc, roles: rolesArray });
        }
      });
  }, []);
  const selectCurrentLocation = (obj) => {
    const filteredManagerAdminData = allRoles?.filter((item) => {
      const upperCaseValue = item.value.replace(/\s/g, "").toUpperCase();
      return upperCaseValue === RoleDetails.ADMIN || upperCaseValue === RoleDetails.MANAGER;
    });
    if ((currentLocation?.id || selectedLocationId) === AllLocations.ALLLOCATION_ID) {
      setAllRoles(filteredManagerAdminData);
    } else {
      setAllRoles(allExistingRolls);
    }
    const rolesModified = [];
    obj?.roles?.map((r) => {
      const role = { key: r.id || r.key, value: r.name || r.value };
      rolesModified.push(role);
    });
    const currentLoc = {
      id: obj.id,
      name: obj.name,
      isDefault: obj.isDefault,
      address: obj?.address,
      roles: rolesModified
    };
    setCurrentLocation(currentLoc);
    if (isSetupNewLocation === true) setupNewLocation(!isSetupNewLocation);
  };

  const handleLocationChange = (e, newValue) => {
    setSelectedLocationId(newValue?.id);
    const selctedLoc =
      locations &&
      locations.filter((loc) => {
        if (loc.id === newValue.id || loc.name === newValue.label) return loc;
      });
    const asLoc =
      assignedLoc &&
      assignedLoc.filter((as) => {
        if (allRoles.id === selctedLoc) return as;
      });
    const loc = { ...selctedLoc[0], roles: asLoc[0]?.roles || {} };
    setSelectedRoles([]);
    setNewLocation(selctedLoc[0]);
  };
  const renameKeys = (obj, newKeys) => {
    const keyValues = Object.keys(obj).map((key) => {
      const newKey = newKeys[key] || key;
      return { [newKey]: obj[key] };
    });
    return Object.assign({}, ...keyValues);
  };
  const homeAndDeleteIcon = (id) => {
    return (
      <>
        <img
          style={{}}
          src={DeleteBlueAction}
          onClick={() => {
            setIsDeleteOpen(true);
            setDeleteID(id);
            setIsDelete(true);
          }}
        />
      </>
    );
  };

  const handleAlertDeleteOpen = () => {
    setIsDeleteOpen(!isDeleteOpen);
  };

  const handleDeleteLocation = (id) => {
    const deletedObjects = assignedLoc?.find((obj) => obj?.id === id);
    const defaultLocation = assignedLoc?.find((obj) => obj?.isDefault === true);
    const deletedItems = [...deletedLoc];
    deletedItems.push(defaultLocation, { ...deletedObjects, isDelete: true });
    const uniqueValues = deletedItems && [...new Set(deletedItems)];
    setDeletedLoc(uniqueValues);

    const isAssignedLoc = assignedLoc.find((assLoc) => assLoc.id === id);
    if (isAssignedLoc) {
      const index = assignedLoc.indexOf(isAssignedLoc);
      assignedLoc.splice(index, 1);
    }
    const current = assignedLoc.length > 0 ? assignedLoc[0] : null;
    setCurrentLocation(current);
    setAssignedLoc(assignedLoc);
    setIsDeleteOpen(false);
    setDeleteID(0);
    setShowSaveCancel(true);
  };
  const rolesArray = (data) => {
    const newRole = [];
    data?.map((d) => {
      const newKeys = { id: "key", name: "value" };
      const renamedObj = renameKeys(d, newKeys);
      newRole.push(renamedObj);
    });
    return newRole;
  };
  const asssignedRolesArray = (loc) => {
    const newRole = [];
    loc?.roles?.map((d) => {
      const newKeys = { id: "key", name: "value" };
      const renamedObj = renameKeys(d, newKeys);
      newRole.push(renamedObj);
    });
    return newRole;
  };
  const handleSelectRoles = (obj) => {
    const ad = _uniqBy(obj, "key");
    setSelectedRoles((ob) => [...ad]);
  };
  const filterLocations = () => {
    const filteredList = [];
    locations.map((loc) => {
      if (!assignedLoc.find((assLoc) => assLoc.id === loc.id)) {
        filteredList.push(loc);
      }
    });

    setLocation(filteredList);
  };
  const navigations = useSelector((state) => state.navigationMenus);

  const createdBy = navigations?.data?.userId;
  const saveChanges = () => {
    setShowSaveCancel(true);
    const payload = {};
    const newRole = [];
    selectedRoles?.map((d) => {
      const newKeys = { key: "id", value: "name" };
      const renamedObj = renameKeys(d, newKeys);
      newRole.push(renamedObj);
    });
    const rolesArray = newRole;
    setRoles(selectedRoles);
    payload.roles = rolesArray;
    payload.id = newlySelctedLocation?.id || currentLocation?.id;
    payload.address = newlySelctedLocation?.address || currentLocation?.address;
    payload.name = newlySelctedLocation?.name || currentLocation?.name;
    payload.isDefault = newlySelctedLocation?.isDefault || false;
    payload.isUpdated = true;
    if (currentLocation && !newlySelctedLocation) {
      payload.isDefault = currentLocation?.isDefault;
    }
    const currentLoc = payload;
    currentLoc.roles = selectedRoles;
    setCurrentLocation(currentLoc);
    filterLocations();
    const isAssignedLoc = assignedLoc?.find((assLoc) => assLoc?.id === payload?.id);
    if (isAssignedLoc) {
      isAssignedLoc.isUpdated = true;
    }
    const allLocations = assignedLoc;
    if (isAssignedLoc) {
      const index = assignedLoc.indexOf(isAssignedLoc);
      allLocations.splice(index, 1, payload);
      setAssignedLoc(allLocations);
    } else {
      allLocations.push(payload);
      setAssignedLoc(allLocations);
    }
    if (newlySelctedLocation) {
      setupNewLocation(!isSetupNewLocation);
      setNewLocation(null);
    }
    if (formChipsState) setFormChipsState(false);
  };
  const locationDropUpdate = (res) => {
    dispatch(getUserRoles(res))
      .unwrap()
      .then((resp) => {
        resp && localStorage.setItem("userLocationRoles", encryptJSONArrayToBase64(resp?.locationRoles));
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

  function processData(data) {
    const temp = [];
    data?.forEach((x) => {
      if (x.isDelete) {
        temp.push(x);
      }
      if (x.isUpdated) {
        temp.push(x);
      }
      if (x.isDefault) {
        temp.push(x);
      }
    });
    return [...new Set(temp)];
  }
  const saveUser = () => {
    const { userData, getUsersList, userVals } = props;
    const userRolesLocations = [];

    if (props.validPhone) {
      setIsLoading(false);
      return;
    }

    if (props.validEmail) {
      setIsLoading(false);
      return;
    }

    if(props.notValidMosoExternalId){
      setIsLoading(false);
      return;
    }

    if(props.notValidUkgId){
      setIsLoading(false);
      return;
    }

    const locationArrayValue = [...deletedLoc, ...assignedLoc]; // deleted location
    const uniqueData = [...new Set(locationArrayValue)];

    uniqueData?.map((loc) => {
      const userLoc = {};
      userLoc.locationId = loc?.id;
      userLoc.isDefault = loc?.isDefault;
      userLoc.address = loc?.address;
      userLoc.isDelete = loc?.isDelete || false;
      userLoc.isUpdated = loc?.isUpdated || false;
      userLoc.locationName = loc?.name;
      const userRoles = [];
      loc?.roles?.map((ro) => {
        const rolesPayload = {
          roleId: ro.key || ro.id,
          roleName: ro.value || ro.name,
          roleDescription: "string",
          isDelete: ro.isDelete || false,
          isUpdated: ro.isUpdated || false,
          accessDetails: [],
          applicationId: 1
        };
        userRoles.push(rolesPayload);
      });
      userLoc.roles = props.module === "editUser" || props.module === "details" ? processData(userRoles) : userRoles;
      // userLoc.roles = userRoles;
      userRolesLocations.push(userLoc);
    });

    const payload = {
      validationOnly: true,
      ignoreWarnings: true,
      user: {
        isActive: true,
        externalId: userData?.externalId || userData?.employeeId || 0,
        firstName: userData?.firstName || "",
        lastName: userData?.lastName || "",
        applicationId: 1,
        email: props?.email ? props?.email : userData?.email || "",
        phoneNumber: props?.phoneNo ? props?.phoneNo : userData?.mobileNo,
        userLocationRoles: userRolesLocations?.length ? processData(userRolesLocations) : [],
        accessLocked: props?.activeSwitch || false,
        ukgId: props?.ukgIdParam ? props?.ukgIdParam : userData?.ukgId,
        employeeMosoId: props?.mosoExternalIdParam ? props?.mosoExternalIdParam : userData?.employeeMosoId 
      },
      asyncRequest: true
    };

    let count = 0;
    payload?.user?.userLocationRoles?.map((obj) => {
      if (obj?.roles?.length === 0) {
        count = count + 1;
      }
      if (isDelete && props.module !== "addUser") {
        count = 0;
      }
      if (obj.isDefault && props.module !== "addUser") {
        count = 0;
      }
    });
    if (count !== 0) {
      dispatch(
        showSnackBar({
          open: true,
          message: successMessage.roleAssignMessage,
          type: "error"
        })
      );
      return;
    }
    if (props.module === "addUser") {
      if (
        selectedRoles.find((role) => role.value === "Practitioner") &&
        (!userData?.ukgId || !userData?.employeeMosoId)
      ) {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].PRACTITIONER_CREATION_RULE,
            type: "error"
          })
        );
        setIsLoading(false);
        return;
      }
    }

    setIsLoading(true);
    if (props.module === "editUser" || props.module === "details") {
      payload.user.userId = userVals.userId;
      payload.user.accessLocked = props?.activeSwitch || false;
      payload.modifiedBy = {
        userId: createdBy,
        role: "MEMBER"
      };
    }
    if (props.module === "addUser") {
      payload.createdBy = {
        userId: createdBy,
        role: "MEMBER"
      };
    }
    const isDefaultSelected = userRolesLocations?.some((loc) => {
      if (loc.isDefault) return loc;
    });
    if (!isDefaultSelected) {
      dispatch(
        showSnackBar({
          open: true,
          message: successMessage.defaultLocation,
          type: "error"
        })
      );
      setIsLoading(false);
    } else {
      if (props.module === "addUser") {
        dispatch(createUser(payload))
          .unwrap()
          .then((response) => {
            localStorage.removeItem("userLocationRoles");
            setIsLoading(false);
            getUserName().then((res) => {
              response && locationDropUpdate(res);
            });
            props.handleClose();
            dispatch(getUsers(selectedSpaLocation));
            getUsersList(true);
            dispatch(
              showSnackBar({
                open: true,
                message: successMessage.userCreated,
                type: "success"
              })
            );
          })
          .catch((err) => {
            setIsLoading(false);
            props.handleClose();
            dispatch(getUsers(selectedSpaLocation));
            getUsersList(true);
            dispatch(
              showSnackBar({
                open: true,
                message: err.message,
                type: "error"
              })
            );
          });
      }
      if (props.module === "editUser" || props.module === "details") {
        dispatch(updateUser(payload))
          .unwrap()
          .then((response) => {
            getUserName().then((res) => {
              response && locationDropUpdate(res);
            });
            setIsLoading(false);
            props.handleClose();
            getUsersList(true);
            dispatch(getUsers(selectedSpaLocation));
            dispatch(
              showSnackBar({
                open: true,
                message: successMessage.userUpdated,
                type: "success"
              })
            );
            setShowSaveCancel(false);
          })
          .catch((err) => {
            setIsLoading(false);
            props.handleClose();
            dispatch(getUsers(selectedSpaLocation));
            getUsersList(true);
            dispatch(
              showSnackBar({
                open: true,
                message: err.message,
                type: "error"
              })
            );
            setShowSaveCancel(false);
          });
      }
    }
  };
  const handleChange = (event) => {
    setShowSaveCancel(true);
    let index;
    let asLoc;
    assignedLoc &&
      assignedLoc.map((al, id) => {
        if (al.isDefault) {
          assignedLoc[id].isDefault = false;
        }
        if (al.id.toString() === event.target.id.toString()) {
          index = id;
          asLoc = al;
        }
      });
    asLoc.isDefault = event.target.checked;
    assignedLoc[index] = asLoc;
    asLoc.roles = asssignedRolesArray(asLoc);
    setAssignedLoc(assignedLoc);
    setCurrentLocation(asLoc);
  };
  const pets = [
    { label: "The Godfather", id: 1 },
    { label: "Pulp Fiction", id: 2 }
  ];
  const getLocationsObj = () => {
    const locs = [];
    locations.map((loc) => {
      locs.push({ label: loc?.name, id: loc?.id });
    });
    return locs;
  };

  const locationsListData = getLocationsObj();
  return (
    <DialogContent sx={UserStyles().backGroundColorTheme}>
      <Grid container spacing={3}>
        <Grid item lg={4} md={4}>
          <Paper variant="outlined" sx={UserStyles().locationListPaper}>
            <Box>
              <List>
                <Typography sx={UserStyles().locationHeader}>{locales[language].LOCATIONS} </Typography>
              </List>
              {[...assignedLoc]?.sort((a, b) => a?.name.localeCompare(b?.name))?.map((obj) => {
                return (
                  <List key={obj?.id} sx={UserStyles().userLocationList}>
                    <ListItem
                      sx={{ padding: "0px" }}
                      onClick={() => {
                        selectCurrentLocation(obj);
                      }}
                    >
                      <ListItemButton
                        selected={obj?.id === currentLocation?.id}
                        disablePadding
                        sx={UserStyles().locationListButton}
                      >
                        <Typography sx={{ color: "#44455D", fontSize: "12px", fontWeight: "700" }}>
                          {obj?.name}
                          {obj?.isDefault && (
                            <>
                              <img
                                src={HomeBlue}
                                style={{
                                  justifyContent: "flex-start",
                                  marginLeft: "4px",
                                  alignSelf: "center",
                                  marginBottom: "-3px"
                                }}
                              />
                            </>
                          )}
                        </Typography>
                        <ListItemIcon sx={{ justifyContent: "end" }}>{homeAndDeleteIcon(obj.id)}</ListItemIcon>
                      </ListItemButton>
                    </ListItem>
                  </List>
                );
              })}
            </Box>
            <Box>
              {
                <List>
                  <ListItem>
                    <Button
                      type="button"
                      onClick={() => setupNewLocation(!isSetupNewLocation)}
                      disabled={isSetupNewLocation}
                      sx={UserStyles().addNewButton}
                    >
                      {locales[language].ADD_NEW_LOCATION}
                    </Button>
                  </ListItem>
                </List>
              }
            </Box>
          </Paper>
        </Grid>
        <Grid item lg={8} md={8}>
          <Paper variant="outlined" sx={UserStyles().userDialogPaper}>
            {isSetupNewLocation && (
              <FormControl style={{ minWidth: 300 }}>
                <Box>
                  <Typography sx={UserStyles().addNewLocationText}>{locales[language].ADD_NEW_LOCATION}</Typography>
                  <Autocomplete
                    onChange={(event, newValue) => {
                      handleLocationChange(event, newValue);
                    }}
                    renderOption={(props, option) => (
                      <ListItem sx={UserStyles().selectionLocationItem} {...props}>
                        {option.label}
                      </ListItem>
                    )}
                    options={locationsListData}
                    renderInput={(params) => <TextField label={locales[language].SELECT_LOCATION} {...params} />}
                  />

                  {newlySelctedLocation && (
                    <>
                      <Box sx={{ display: "flex" }}>
                        <Typography sx={{ marginTop: "28px", marginRight: "8px" }}>
                          {locales[language].LOCATION_NAME}{" "}
                        </Typography>
                        <Typography sx={UserStyles().locationHeaderAdd}>{newlySelctedLocation.name} </Typography>
                      </Box>
                      <Box sx={{ display: "flex" }}>
                        <Typography sx={{ marginTop: "28px", marginRight: "8px" }}>
                          {locales[language].ADDRESS}
                        </Typography>
                        <Typography sx={UserStyles().locationHeaderAdd}>{newlySelctedLocation.address} </Typography>
                      </Box>
                    </>
                  )}
                  <SelectUnselectChips
                    selectText={locales[language].SELECTED_ROLES}
                    assignedData={[]}
                    selectData={allRoles}
                    addForm={true}
                    setSelectedData={handleSelectRoles}
                    setFormChipsState={setFormChipsState}
                    formChipsState={formChipsState}
                    assignButtonText={locales[language].ASSIGN_ROLES}
                    showSave={showSave}
                    setShowSave={setShowSave}
                    currentLocation={currentLocation}
                    selectedLocationId={selectedLocationId}
                    onSave={saveChanges}
                  />
                </Box>
              </FormControl>
            )}
            {!isSetupNewLocation && (
              <>
                {currentLocation && assignedLoc.length > 0 && (
                  <>
                    <Box sx={{ display: "flex", marginBottom: "12px", justifyContent: "space-between" }}>
                      <Box sx={{ display: "flex" }}>
                        <Typography sx={UserStyles().locationDetailTitle}>
                          {locales[language].LOCATION_NAME}{" "}
                        </Typography>
                        <Typography sx={UserStyles().locationDetailData}>{currentLocation?.name}</Typography>
                      </Box>

                      {currentLocation?.isDefault && (
                        <FormControlLabel
                          control={
                            <Checkbox
                              sx={UserStyles().checkBoxStyleLocation}
                              id={currentLocation?.id}
                              onChange={handleChange}
                              defaultChecked={currentLocation?.isDefault}
                            />
                          }
                          label={locales[language].ADD_AS_HOME_LOCATION}
                          sx={{
                            ".MuiFormControlLabel-label": {
                              color: "#D0D1D6",
                              fontWeight: "400",
                              fontSize: "14px",
                              marginBottom: "8px"
                            }
                          }}
                        />
                      )}
                      {!currentLocation?.isDefault && (
                        <FormControlLabel
                          control={
                            <Checkbox
                              id={currentLocation?.id}
                              onChange={handleChange}
                              sx={UserStyles().checkBoxStyleLocation}
                            />
                          }
                          label={locales[language].ADD_AS_HOME_LOCATION}
                          sx={{
                            ".MuiFormControlLabel-label": {
                              color: "#D0D1D6",
                              fontWeight: "400",
                              fontSize: "14px",
                              marginBottom: "8px"
                            }
                          }}
                        />
                      )}
                    </Box>
                    <Box sx={UserStyles().locationsMetaData}>
                      <Typography sx={UserStyles().locationDetailTitle}>{locales[language].ADDRESS}</Typography>
                      <Typography sx={UserStyles().userAddress}>
                        {currentLocation?.address ? currentLocation?.address : "--"}
                      </Typography>
                    </Box>
                    <SelectUnselectChips
                      assignedText={locales[language].ASSIGNED_ROLES}
                      selectText={locales[language].SELECTED_ROLES}
                      assignedData={currentLocation.roles}
                      selectData={filterRoles(currentLocation?.roles, allRoles)}
                      addForm={true}
                      setSelectedData={handleSelectRoles}
                      setFormChipsState={setFormChipsState}
                      formChipsState={formChipsState}
                      assignButtonText="Assign roles"
                      showSave={showSave}
                      setShowSave={setShowSave}
                      currentLocation={currentLocation}
                    />
                  </>
                )}
              </>
            )}
            {(formChipsState || showSave) && (
              <Box sx={{ textAlign: "end", marginBottom: "24px", marginTop: "50px" }}>
                <Button type="submit" onClick={() => saveChanges()} sx={UserStyles().proceedButton}>
                  {locales[language].ADD}
                </Button>
              </Box>
            )}
          </Paper>
          <Box sx={UserStyles().dialogActions}>
            {props.module !== "details" ? (
              <>
                <Button autoFocus disabled={isLoading} onClick={props.back} sx={UserStyles().cancelButton}>
                  {locales[language].BACK}
                </Button>
                <Button autoFocus disabled={isLoading} sx={UserStyles().proceedButton} onClick={saveUser}>
                  {locales[language].SAVE}
                </Button>
              </>
            ) : (
              showSaveCancel && (
                <>
                  <Button autoFocus disabled={isLoading} onClick={props.handleClose} sx={UserStyles().cancelButton}>
                    {locales[language].CANCEL}
                  </Button>
                  <Button autoFocus disabled={isLoading} sx={UserStyles().proceedButton} onClick={saveUser}>
                    Save
                  </Button>
                </>
              )
            )}
          </Box>
        </Grid>
      </Grid>
      <ConfirmDialog
        open={isDeleteOpen}
        onClose={handleAlertDeleteOpen}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        onSave={() => handleDeleteLocation(deleteID)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </DialogContent>
  );
};

export default userLocations2;

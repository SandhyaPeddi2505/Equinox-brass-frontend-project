import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  DialogContent,
  Grid,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  Paper,
  TextField,
  Typography,
  Chip,
  Fade,
  Checkbox
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import FormControlLabel from "@mui/material/FormControlLabel";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import UserStyles from "./userStyleConstants";
import "./detailsDialog.scss";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useDispatch, useSelector } from "react-redux";
import { getRoles } from "@redux/slices/usersRoles.slice";
import { setRoles } from "@redux/slices/usersRoles.slice";
import { getRolesLocation } from "@redux/slices/users.slice";
import { setLocation } from "@redux/slices/users.slice";
import SelectUnselectChips from "@components/selectUnselectChips";
import { locales } from "@translations";
import { createUser, updateUser } from "@redux/slices/users";
const userLocations2 = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [roles, setRoles] = useState([]);
  const [assignedLoc, setAssignedLoc] = useState(() => {
    const initialState = props?.assignedLocations?.locations || [];
    return initialState;
  });
  const [locations, setLocation] = useState([]);
  const [isSetupNewLocation, setupNewLocation] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [allRoles, setAllRoles] = useState([]);
  // const [assignedRoles, setAssignedLocations] = useState([]);
  const [formChipsState, setFormChipsState] = useState(false);
  const [newlySelctedLocation, setNewLocation] = useState({});
  const [selectedRoles, setSelectedRoles] = useState([]);
  useEffect(() => {
    dispatch(getRoles())
      .unwrap()
      .then((resp) => {
        setRoles(resp.userLocationRoles);
        const allroles = rolesArray(resp?.userLocationRoles);
        setAllRoles(allroles);
      });
  }, []);

  useEffect(() => {
    dispatch(getRolesLocation())
      .unwrap()
      .then((resp) => {
        setLocation(resp?.userLocation);
        if (assignedLoc.length > 0) setCurrentLocation(assignedLoc[0]);
        else {
          setAssignedLoc([resp?.userLocation[0]]);
          setCurrentLocation(resp?.userLocation[0]);
        }
      });
  }, []);
  const selectCurrentLocation = (obj) => {
    setCurrentLocation(obj);
  };

  const handleLocationChange = (e) => {
    const selctedLoc =
      locations &&
      locations.filter((loc) => {
        if (loc.id === e.target.value) return loc;
      });
    setNewLocation(selctedLoc[0]);
  };

  const renameKeys = (obj, newKeys) => {
    const keyValues = Object.keys(obj).map((key) => {
      const newKey = newKeys[key] || key;
      return { [newKey]: obj[key] };
    });
    return Object.assign({}, ...keyValues);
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
  const asssignedRolesArray = () => {
    const newRole = [];
    currentLocation?.roles?.map((d) => {
      const newKeys = { id: "key", name: "value" };
      const renamedObj = renameKeys(d, newKeys);
      newRole.push(renamedObj);
    });
    return newRole;
  };
  const handleSelectRoles = (obj) => {
    console.log(obj);
    let renamedObj = [];
    obj.map((d) => {
      const newKeys = { key: "id", value: "name" };
      renamedObj.push(renameKeys(d, newKeys));
    });
    setSelectedRoles((ob) => [...renamedObj]);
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
  const saveChanges = () => {
    console.log(selectedRoles);
    const payload = {};
    payload.roles = selectedRoles;
    payload.id = newlySelctedLocation.id || currentLocation.id;
    payload.address = newlySelctedLocation.address || currentLocation.address;
    payload.name = newlySelctedLocation.name || currentLocation.name;
    payload.isDefault = newlySelctedLocation.isDefault || false;
    filterLocations();
    const isAssignedLoc = assignedLoc.find((assLoc) => assLoc.id === payload.id);

    if (isAssignedLoc) {
      const index = assignedLoc.indexOf(isAssignedLoc);
      const allLocations = assignedLoc;
      allLocations.splice(index, 1, payload);
      setAssignedLoc(allLocations);
    } else {
      allLocations.push(payload);
      setAssignedLoc(allLocations);
    }
    if (newlySelctedLocation) setCurrentLocation(newlySelctedLocation);
    setupNewLocation(!isSetupNewLocation);
  };
  const assignedRoles = asssignedRolesArray();
  const saveUser = () => {
    const { userData, getUsersList } = props;
    const payload = {
      applicationId: 1,
      email: userData?.email,
      firstName: userData?.firstName,
      middleName: userData?.middleName,
      lastName: userData?.lastName,
      mobileNo: userData?.mobileNo,
      gender: userData?.gender,
      locations: assignedLoc // Need data.location data here
    };
    if (props.module === "addUser") payload.userId = Math.floor(Math.random() * (9999 - 0 + 1)) + 0;
    else payload.userId = userData;
    payload.id = payload.userId;
    if (props.module === "addUser") {
      dispatch(createUser(payload))
        .unwrap()
        .then((response) => {
          getUsersList();
        });
    }
    if (props.module === "editUser") {
      dispatch(updateUser(payload))
        .unwrap()
        .then((response) => {
          getUsersList();
        });
    }
  };
  return (
    <DialogContent sx={UserStyles().backGroundColorTheme}>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={UserStyles().locationListPaper}>
            <List>
              <Typography sx={UserStyles().locationHeader}>Locations </Typography>
            </List>
            {assignedLoc?.map((obj) => {
              return (
                <List>
                  <ListItem
                    onClick={() => {
                      selectCurrentLocation(obj);
                    }}
                    // className={obj?.id === currentLocation?.id && "selectedLocation"}
                  >
                    <ListItemButton
                      selected={obj?.id === currentLocation?.id}
                      disablePadding
                      sx={UserStyles().borderBottomStyle07Solid}
                    >
                      {obj.name}
                      <Delete sx={UserStyles().flexEnd} />
                    </ListItemButton>
                  </ListItem>
                </List>
              );
            })}
            {
              <List>
                <ListItem>
                  <ListItemButton disablePadding sx={UserStyles().borderBottomStyle07Solid}>
                    <Button
                      type="button"
                      onClick={() => setupNewLocation(!isSetupNewLocation)}
                      disabled={isSetupNewLocation}
                      sx={UserStyles().addNewButton}
                    >
                      {locales[language].ADD_NEW_LOCATION}
                    </Button>
                  </ListItemButton>
                </ListItem>
              </List>
            }
          </Paper>
        </Grid>
        <Grid item lg={8}>
          <Paper variant="outlined" sx={UserStyles().userDialogPaper}>
            {isSetupNewLocation && (
              <FormControl style={{ minWidth: 300 }}>
                <InputLabel htmlFor="location">Select location</InputLabel>
                <Select
                  inputProps={{
                    name: "location",
                    id: "location",
                    "data-testid": "select-input"
                  }}
                  onChange={handleLocationChange}
                >
                  {locations?.map((data) => {
                    return <MenuItem value={data.id}>{data.name}</MenuItem>;
                  })}
                </Select>

                <SelectUnselectChips
                  selectText={locales[language].SELECTED_ROLES}
                  assignedData={[]}
                  selectData={allRoles}
                  addForm={true}
                  setSelectedData={handleSelectRoles}
                  setFormChipsState={setFormChipsState}
                  formChipsState={formChipsState}
                  assignButtonText="Assign roles"
                />
              </FormControl>
            )}
            {!isSetupNewLocation && (
              <>
                {currentLocation && (
                  <>
                    <Box sx={UserStyles().locationsMetaData}>
                      <Typography sx={UserStyles().locationDetailTitle}>Location Name</Typography>
                      <Typography sx={UserStyles().locationDetailData}>{currentLocation?.name}</Typography>
                      {currentLocation?.isDefault && (
                        <FormControlLabel
                          control={<Checkbox defaultChecked={currentLocation?.isDefault || false} />}
                          label="Select as Home Location"
                        />
                      )}
                      {!currentLocation?.isDefault && (
                        <FormControlLabel control={<Checkbox />} label="Select as Home Location" />
                      )}
                    </Box>
                    <Box sx={UserStyles().locationsMetaData}>
                      <Typography sx={UserStyles().locationDetailTitle}>Address</Typography>
                      <Typography>{currentLocation?.address}</Typography>
                    </Box>
                    <SelectUnselectChips
                      assignedText={locales[language].ASSIGNED_ROLES}
                      selectText={locales[language].SELECTED_ROLES}
                      assignedData={assignedRoles}
                      selectData={allRoles}
                      addForm={true}
                      setSelectedData={(obj) => handleSelectRoles(obj)}
                      setFormChipsState={setFormChipsState}
                      formChipsState={formChipsState}
                      assignButtonText="Assign roles"
                    />
                  </>
                )}
              </>
            )}
            {/* {!addNewUser && ( */}
            <>
              <Box>
                <Button onClick={() => setupNewLocation(!isSetupNewLocation)}>Cancel</Button>
                <Button type="submit" onClick={saveChanges}>
                  Save Changes
                </Button>
              </Box>
            </>
            {/* )} */}
          </Paper>
          <Box>
            <Button type="submit" onClick={saveUser}>
              Save
            </Button>
          </Box>
        </Grid>
      </Grid>
    </DialogContent>
  );
};

export default userLocations2;

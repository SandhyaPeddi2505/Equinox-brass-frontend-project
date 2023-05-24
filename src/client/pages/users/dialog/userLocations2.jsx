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
  Fade
} from "@mui/material";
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
const userLocations2 = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [roles, setRoles] = useState([]);
  const [locations, setLocation] = useState([]);
  const [isSetupNewLocation, setupNewLocation] = useState(false);
  const [currentLocation, setCurrentLocation] = useState();
  const [allRoles, setAllRoles] = useState([]);
  const [formChipsState, setFormChipsState] = useState(false);
  const [newlySelctedLocation, setNewLocation] = useState({});
  const [selectedRoles, setSelectedRoles] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getRoles())
      .unwrap()
      .then((resp) => {
        setRoles(resp.userLocationRoles);
        setAllRoles();
        console.log(resp);
      });
  }, []);

  useEffect(() => {
    dispatch(getRolesLocation())
      .unwrap()
      .then((resp) => {
        setLocation(resp?.userLocation);
        if (assignedLocations) setCurrentLocation(assignedLocations[0]);
        console.log(resp);
      });
  }, []);
  const assignedLocations = [
    {
      id: 1,
      name: "dallas",
      isDefault: true,
      address: "xyz",
      roles: [
        {
          id: 1,
          name: "role1"
        },
        {
          id: 2,
          name: "role2"
        }
      ]
    },
    {
      id: 2,
      name: "Austin",
      address: "abc",
      roles: [
        {
          id: 3,
          name: "role3"
        },
        {
          id: 2,
          name: "role2"
        }
      ]
    }
  ];
  // const assignedLocations = [];
  const selectCurrentLocation = (obj) => {
    setCurrentLocation(obj);
  };

  const handleLocationChange = (e) => {
    console.log("selectedLoc", e.target.value);
    const selctedLoc =
      locations &&
      locations.filter((loc) => {
        console.log(loc);
        if (loc.id === e.target.value) return loc;
      });
    setNewLocation(selctedLoc[0]);
    console.log(selctedLoc[0]);
  };

  const renameKeys = (obj, newKeys) => {
    const keyValues = Object.keys(obj).map((key) => {
      const newKey = newKeys[key] || key;
      return { [newKey]: obj[key] };
    });
    return Object.assign({}, ...keyValues);
  };

  const rolesArray = () => {
    const newRole = [];
    roles?.map((d) => {
      const newKeys = { id: "key", name: "value" };
      const renamedObj = renameKeys(d, newKeys);
      newRole.push(renamedObj);
    });
    console.log(newRole);
    return newRole;
  };
  const asssignedRolesArray = () => {
    const newRole = [];
    currentLocation?.roles?.map((d) => {
      const newKeys = { id: "key", name: "value" };
      const renamedObj = renameKeys(d, newKeys);
      newRole.push(renamedObj);
    });
    console.log(newRole);
    return newRole;
  };
  // let selectedRoless = [];
  const handleSelectRoles = (obj) => {
    console.log(obj);
    // selectedRoless = obj;
    let renamedObj = [];
    obj.map((d) => {
      const newKeys = { key: "id", value: "name" };
      renamedObj.push(renameKeys(d, newKeys));
    });
    console.log(renamedObj);
    // setSelectedRoles(renamedObj)
    setSelectedRoles((ob) => [...obj]);
    // const payload = {};
    // payload.roles = obj;
    // payload.id = newlySelctedLocation.id || currentLocation.id;
    // payload.address = newlySelctedLocation.address || currentLocation.address;
    // payload.name = newlySelctedLocation.name || currentLocation.name;
    // payload.isDefault = newlySelctedLocation.isDefault || false;

    // console.log(payload);
  };
  // console.log(selectedRoless);
  console.log(roles);
  const saveChanges = () => {
    console.log(selectedRoles);
    const payload = {};
    payload.roles = selectedRoles;
    payload.id = newlySelctedLocation.id || currentLocation.id;
    payload.address = newlySelctedLocation.address || currentLocation.address;
    payload.name = newlySelctedLocation.name || currentLocation.name;
    payload.isDefault = newlySelctedLocation.isDefault || false;
    // // assignedLocations.push(payload);
    console.log(payload);
  };
  return (
    <DialogContent sx={UserStyles().backGroundColorTheme}>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={UserStyles().locationListPaper}>
            <List>
              <Typography sx={UserStyles().locationHeader}>Locations </Typography>
            </List>
            {assignedLocations?.map((obj) => {
              return (
                <List>
                  <ListItem
                    onClick={() => {
                      selectCurrentLocation(obj);
                    }}
                    // className={obj?.id === currentLocation?.id && "selectedLocation"}
                  >
                    <ListItemButton disablePadding sx={UserStyles().borderBottomStyle07Solid}>
                      {obj.name}
                      {obj?.isDefault && <HomeOutlinedIcon sx={UserStyles().flexEnd} />}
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
                      onClick={() => setupNewLocation(true)}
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
                  selectData={rolesArray()}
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
                <Box sx={UserStyles().locationsMetaData}>
                  <Typography sx={UserStyles().locationDetailTitle}>Location Name</Typography>
                  <Typography sx={UserStyles().locationDetailData}>{currentLocation?.name}</Typography>
                </Box>
                <Box sx={UserStyles().locationsMetaData}>
                  <Typography sx={UserStyles().locationDetailTitle}>Address</Typography>
                  <Typography>{currentLocation?.address}</Typography>
                </Box>
                <SelectUnselectChips
                  assignedText={locales[language].ASSIGNED_ROLES}
                  selectText={locales[language].SELECTED_ROLES}
                  assignedData={asssignedRolesArray() || []}
                  selectData={rolesArray()}
                  addForm={true}
                  setSelectedData={handleSelectRoles}
                  setFormChipsState={setFormChipsState}
                  formChipsState={formChipsState}
                  assignButtonText="Assign roles"
                />
              </>
            )}
            {/* {!addNewUser && ( */}
            <>
              <Box>
                <Button onClick={() => setupNewLocation(false)}>Cancel</Button>
                <Button type="submit" onClick={saveChanges}>
                  Save Changes
                </Button>
              </Box>
            </>
            {/* )} */}
          </Paper>
        </Grid>
      </Grid>
    </DialogContent>
  );
};

export default userLocations2;

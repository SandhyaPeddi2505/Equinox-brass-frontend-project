import {
  Box,
  Button,
  DialogContent,
  Grid,
  List,
  ListItem,
  ListItemButton,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Controller } from "react-hook-form";
import Autocomplete from "@mui/material/Autocomplete";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import { REDUX_KEYS } from "@config/app-config";
import { updateUser, userList } from "@redux/slices/users.slice";
import { locationsList } from "@redux/slices/locations.slice";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
// import SelectUnselectText from "../../../components/selectUnselectChips";
import SelectUnselectChips from "@components/selectUnselectChips";
import UserStyles from "./userStyleConstants";
import "./detailsDialog.scss";
import { getRoles } from "@redux/slices/usersRoles.slice";
import { setRoles } from "@redux/slices/usersRoles.slice";
import { getRolesLocation } from "@redux/slices/users.slice";
import { setLocation } from "@redux/slices/users.slice";

const UserLocations = ({ control, setValue, locations, userInfo, setLoading, onClose, addNewUser }) => {
  const [currentLocation, setCurrentLocation] = useState({});
  console.log("✅ currentLocation    ", currentLocation);

  const [formChipsState, setFormChipsState] = useState(false);
  const [selectedData, setSelectedData] = useState();
  const [isSetupNewLocation, setupNewLocation] = useState(false);
  const [newSelectedLocationId, setNewSelectedLocationId] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState({});
  const [selectedLocationRoles, setSelectedLocationRoles] = useState([]);
  const [selectLocationDetails, setLocationDetails] = useState({});
  const [allLocationList, setAllLocationList] = useState([]);

  console.log("✅ allLocationList    ", allLocationList);

  const globalReducer = useSelector((state) => state.globalReducer);
  const locationStore = useSelector((state) => state[REDUX_KEYS.USERS]);

  const rolesStore = useSelector((state) => state[REDUX_KEYS.USERS_ROLES]).setRole;
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [allRoles, setAllRoles] = useState([]);

  useEffect(() => {
    const defaultLocation =
      addNewUser &&
      locations &&
      locations?.locations?.length &&
      locations?.locations?.filter((location) => location.isDefault);
    addNewUser &&
      defaultLocation &&
      setCurrentLocation(defaultLocation && defaultLocation?.length && defaultLocation[0]);
  }, [locations?.length]);

  useEffect(() => {}, [currentLocation]);

  useEffect(() => {}, [selectedData?.length]);

  useEffect(() => {
    if (!rolesStore?.data?.length) {
      dispatch(getRoles())
        .unwrap()
        .then((resp) => {
          setRoles(resp);
        });
    }
  }, []);

  useEffect(() => {
    if (!locationStore?.setData?.data?.length) {
      dispatch(getRolesLocation())
        .unwrap()
        .then((resp) => {
          setLocation(resp);
        });
    }
  }, []);

  useEffect(() => {
    const newRole = [];
    rolesStore.data?.map((d) => {
      const newKeys = { id: "key", name: "value" };
      const renamedObj = renameKeys(d, newKeys);
      newRole.push(renamedObj);
    });
    setAllRoles(newRole);
  }, []);

  useEffect(() => {
    setAllLocationList([locationStore.setData.data[0]]);
    setCurrentLocation(locationStore.setData.data[0]);
  }, []);

  console.log("✅ allLocationList    ", allLocationList);

  function renameKeys(obj, newKeys) {
    const keyValues = Object.keys(obj).map((key) => {
      const newKey = newKeys[key] || key;
      return { [newKey]: obj[key] };
    });
    return Object.assign({}, ...keyValues);
  }

  const handleLocationChange = (e) => {
    // e.preventDefault();
    // setNewSelectedLocationId(e.target.value);
    console.log("✅ element    ", e.target.value);
    let newRole = [];
    locationStore?.setData?.data?.map((data) => {
      if (data.id === e.target.value) {
        setLocationDetails(data);
        data.roles.map((d) => {
          const newKeys = { id: "key", name: "value" };
          const renamedObj = renameKeys(d, newKeys);
          newRole.push(renamedObj);
        });
      }
    });
    // setSelectedLocationRoles(newRole);
    // const selectedLocation =
    //   locations &&
    //   locations?.locations?.length &&
    //   locations?.locations?.filter((location) => location.id === e.target.value);
    // setSelectedLocation(selectedLocation);
  };
  const handleSelectRoles = (obj) => {
    console.log("✅ obj    ", obj);
    let renamedObj = [];
    obj.map((d) => {
      const newKeys = { key: "id", value: "name" };
      renamedObj.push(renameKeys(d, newKeys));
    });
    // setAllLocationList((pre) => ({ ...pre, roles: [renamedObj] }));
    setCurrentLocation((pre) => ({ ...pre, roles: renamedObj }));
    setSelectedLocation((prevSelectedRole) => {
      return [...obj];
    });
  };

  let list = [];
  const demo = () => {
    const newKeys = { key: "id", value: "name" };
    const e = [];
    selectedLocation.map((obj) => {
      const renamedObj = renameKeys(obj, newKeys);
      e.push(renamedObj);
    });

    list.push();
    setAllLocationList((pre) => [...pre, { location: { ...selectLocationDetails, roles: selectedLocation } }]);
  };

  const selectCurrentLocation = (obj) => {
    setCurrentLocation(obj);
  };

  console.log("✅ locationStore.setData.data    ", locationStore);

  return (
    <DialogContent sx={UserStyles().backGroundColorTheme}>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={UserStyles().backGroundColorTheme}>
            <List>
              <Typography sx={UserStyles().locationHeader}>Locations </Typography>
            </List>
            {/* {!addNewUser ? (
                locations?.map((location) => {
                  return (
                    <ListItem
                      sx={UserStyles().userLocationListItems}
                      onClick={() => {
                        setCurrentLocation(location);
                      }}
                      className={location?.id === currentLocation?.id && "selectedLocation"}
                    >
                      <ListItemButton disablePadding sx={UserStyles().borderBottomStyle07Solid}>
                        {location.name}
                        {location?.isDefault && <HomeOutlinedIcon sx={UserStyles().flexEnd} />}
                      </ListItemButton>
                    </ListItem>
                  );
                })
              ) : (
                <ListItem
                  sx={UserStyles().userLocationListItems}
                  className={"selectedLocation"}
                  onClick={() => setupNewLocation(false)}
                >
                  <ListItemButton disablePadding sx={UserStyles().borderBottomStyle07Solid}>
                    {currentLocation.name}
                    {currentLocation?.isDefault && <HomeOutlinedIcon sx={UserStyles().flexEnd} />}
                  </ListItemButton>
                </ListItem>
              )} */}
            {allLocationList?.map((obj) => {
              return (
                <List>
                  <ListItem
                    sx={UserStyles().userLocationListItems}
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
            {isSetupNewLocation ? (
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
                  {locationStore.setData.data?.map((data) => {
                    return <MenuItem value={data.id}>{data.name}</MenuItem>;
                  })}
                </Select>
                <SelectUnselectChips
                  assignedText={locales[language].ASSIGNED_ROLES}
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
            ) : (
              <>
                <Box sx={UserStyles().locationsMetaData}>
                  <Typography sx={UserStyles().locationDetailTitle}>Location Name</Typography>
                  <Typography sx={UserStyles().locationDetailData}>{currentLocation.name}</Typography>
                </Box>
                <Box sx={UserStyles().locationsMetaData}>
                  <Typography sx={UserStyles().locationDetailTitle}>Address</Typography>
                  <Typography>{currentLocation.address}</Typography>
                </Box>
                <Box>
                  <Typography>{locales[language].ASSIGNED_ROLES}</Typography>
                </Box>
                <SelectUnselectChips
                  assignedText={locales[language].ASSIGNED_ROLES}
                  selectText={locales[language].SELECTED_ROLES}
                  assignedData={currentLocation?.location?.roles || []}
                  selectData={allRoles}
                  addForm={true}
                  setSelectedData={handleSelectRoles}
                  setFormChipsState={setFormChipsState}
                  formChipsState={formChipsState}
                  assignButtonText="Assign roles"
                />
              </>
            )}
            {!addNewUser && (
              <>
                <Box>
                  <Button onClick={() => setupNewLocation(false)}>Cancel</Button>
                  <Button type="submit" onClick={demo}>
                    Save Changes
                  </Button>
                </Box>
              </>
            )}
          </Paper>
        </Grid>
      </Grid>
    </DialogContent>
  );
};

export default UserLocations;

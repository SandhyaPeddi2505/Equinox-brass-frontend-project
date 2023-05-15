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
import SelectUnselectText from "../../../components/selectUnselectChips";
import UserStyles from "./userStyleConstants";
import "./detailsDialog.scss";

const UserLocations = ({ control, setValue, locations, userInfo, setLoading, onClose, addNewUser }) => {
  const [currentLocation, setCurrentLocation] = useState({});
  const [formChipsState, setFormChipsState] = useState(false);
  const [selectedData, setSelectedData] = useState();
  const [isSetupNewLocation, setupNewLocation] = useState(false);
  const [newSelectedLocationId, setNewSelectedLocationId] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState({});
  const [selectedLocationRoles, setSelectedLocationRoles] = useState([]);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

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

  const handleLocationChange = (e) => {
    e.preventDefault();
    setNewSelectedLocationId(e.target.value);
    const selectedLocation =
      locations &&
      locations?.locations?.length &&
      locations?.locations?.filter((location) => location.id === e.target.value);
    setSelectedLocation(selectedLocation);
  };

  useEffect(() => {
    setSelectedLocationRoles(selectedLocation && selectedLocation?.length && selectedLocation[0].roles);
  }, [selectedLocation]);

  return (
    <DialogContent sx={UserStyles().backGroundColorTheme}>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={UserStyles().backGroundColorTheme}>
            <List>
              <Typography sx={UserStyles().locationHeader}>Locations </Typography>
            </List>
            <List>
              {!addNewUser ? (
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
              )}
            </List>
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
                  {locations &&
                    locations?.locations &&
                    locations?.locations?.length &&
                    locations?.locations?.map((location) => {
                      if (currentLocation.id !== location.id)
                        return <MenuItem value={location.id}>{location.name}</MenuItem>;
                    })}
                </Select>
              </FormControl>
            ) : (
              <>
                <Box sx={UserStyles().locationsMetaData}>
                  <Typography sx={UserStyles().locationDetailTitle}>Location Name</Typography>
                  <Typography sx={UserStyles().locationDetailData}>{currentLocation?.name}</Typography>
                </Box>
                <Box sx={UserStyles().locationsMetaData}>
                  <Typography sx={UserStyles().locationDetailTitle}>Address</Typography>
                  <Typography>{currentLocation?.address}</Typography>
                </Box>
              </>
            )}
            <SelectUnselectText
              addForm={true}
              assignedText={locales[language].ASSIGNED_ROLES}
              selectText={locales[language].SELECTED_ROLES}
              assignedData={selectedData}
              selectData={selectedLocationRoles || currentLocation?.roles}
              formChipsState={formChipsState}
              setSelectedData={setSelectedData}
              setFormChipsState={setFormChipsState}
              setValue={setValue}
              selectedLocation={currentLocation}
            />
            {!addNewUser && (
              <>
                <Box>
                  <Button onClick={() => setupNewLocation(false)}>Cancel</Button>
                  <Button type="submit">Save Changes</Button>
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

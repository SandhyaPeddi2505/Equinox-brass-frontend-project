import "./detailsDialog.scss";

import * as Roles from "./data.json";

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
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Autocomplete from "@mui/material/Autocomplete";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import { REDUX_KEYS } from "@config/app-config";
import { Search } from "@mui/icons-material";
import SelectUnselectText from "../../../components/selectUnselectChips";
import UserStyles from "./userStyleConstants";
import { locationsList } from "@redux/slices/locations.slice";

const UserLocations = ({ locations }) => {
  const [currentLocation, setCurrentLocation] = useState({});
  const [formChipsState, setFormChipsState] = useState(false);
  const [selectedData, setSelectedData] = useState(Roles?.allRoles);
  const [isSetupNewLocation, setupNewLocation] = useState(false);

  useEffect(() => {
    setCurrentLocation(locations?.length && locations[0]);
  }, [locations?.length]);

  const dispatch = useDispatch();
  const locationListData = useSelector((store) => {
    return store[REDUX_KEYS.LOCATIONS];
  });
  useEffect(() => {
    return () => {
      dispatch(locationsList());
    };
  }, []);

  return (
    <DialogContent sx={UserStyles().backGroundColorTheme}>
      <Grid container spacing={4} sx={{ p: 0.7 }}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={UserStyles().backGroundColorTheme}>
            <List>
              <Typography sx={UserStyles().locationHeader}>Locations </Typography>
            </List>
            <List sx={UserStyles().locationList}>
              {locations?.map((location) => {
                return (
                  <ListItem
                    onClick={() => {
                      setCurrentLocation(location);
                    }}
                    sx={
                      location?.id === currentLocation?.id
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
                              marginLeft: "24px"
                            }
                          }
                    }
                  >
                    <ListItemButton disableRipple disablePadding sx={UserStyles().listItemButton}>
                      {location.name}
                      {location?.isDefault && <HomeOutlinedIcon sx={UserStyles().flexEnd} />}
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
            {
              <List>
                <ListItem>
                  <ListItemButton disableRipple disablePadding sx={UserStyles().addLocationButton}>
                    <Button
                      type="button"
                      onClick={() => setupNewLocation(true)}
                      disabled={isSetupNewLocation}
                      sx={UserStyles().addNewButton}
                    >
                      Add new location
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
              <>
                <Typography sx={UserStyles().addLocationTitle}>Add New Location</Typography>

                <TextField
                  size="small"
                  label="Search Location"
                  sx={UserStyles().addLocationTextfield}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Search />
                      </InputAdornment>
                    )
                  }}
                />
                <Box>
                  <Button onClick={() => setupNewLocation(false)}>Cancel</Button>
                  <Button>Save</Button>
                </Box>
              </>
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
              assignedText="Assigned Roles"
              selectText="Select Roles"
              assignedData={isSetupNewLocation ? [] : currentLocation?.roles}
              selectData={selectedData}
              formChipsState={formChipsState}
              setSelectedData={setSelectedData}
              setFormChipsState={setFormChipsState}
            />
            <Box sx={{ display: "flex", justifyContent: "end" }}>
              <Button
                autoFocus
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1,
                  mr: 1,
                  padding: "8px 28px",
                  textTransform: "capitalize"
                }}
              >
                Cancel
              </Button>
              <Button
                autoFocus
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  },
                  padding: "8px 28px",
                  textTransform: "capitalize"
                }}
              >
                Save Changes
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </DialogContent>
  );
};

export default UserLocations;

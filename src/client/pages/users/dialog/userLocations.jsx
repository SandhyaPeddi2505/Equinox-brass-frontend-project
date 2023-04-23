import React, {useState, useEffect} from "react";
import {
  Button,
  Grid,
  List,
  ListItem,
  DialogContent,
  Paper,
  Typography,
  ListItemButton,
  Box,
  TextField
} from "@mui/material";
import { REDUX_KEYS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import Autocomplete from '@mui/material/Autocomplete';
import { locationsList } from "@redux/slices/locations.slice";
import SelectUnselectText from "../../../components/selectUnselectChips";
import UserStyles from "./userStyleConstants";
import "./detailsDialog.scss"
import * as Roles from "./data.json"

const UserLocations = ({ locations }) => {
    console.log(Roles);
    const [currentLocation, setCurrentLocation] = useState({})
    const [formChipsState, setFormChipsState] = useState(false);
    const [selectedData, setSelectedData] = useState(Roles?.allRoles)
    const [isSetupNewLocation, setupNewLocation] = useState(false)
    
    useEffect(()=>{
        setCurrentLocation(locations?.length && locations[0])
    }, [locations?.length]);

    const dispatch = useDispatch();
    const locationListData = useSelector((store) => {
      return store[REDUX_KEYS.LOCATIONS]
    });
    useEffect(() => {
      return () => {
        dispatch(locationsList());
      };
    }, []);

    return <DialogContent sx={UserStyles().backGroundColorTheme}>
            <Grid container spacing={2}>
                <Grid item lg={4}>
                    <Paper variant="outlined" sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                    <List>
                        <Typography
                        variant="h6"
                        sx={UserStyles().locationHeader}>
                        Locations{" "}
                        </Typography>
                    </List>
                    <List>
                        {locations?.map((location) => {
                        return <ListItem 
                            sx={UserStyles().userLocationListItems}
                            onClick={() => {setCurrentLocation(location)}} 
                            className={location?.id === currentLocation?.id && "selectedLocation"}>
                            <ListItemButton disablePadding sx={UserStyles().borderBottomStyle07Solid}>
                            {location.name}
                            {location?.isDefault && <HomeOutlinedIcon sx={UserStyles().flexEnd}/>}
                            </ListItemButton>
                        </ListItem>
                        })}
                    </List>
                    {
                        <List>
                        <ListItem>
                        <ListItemButton disablePadding sx={UserStyles().borderBottomStyle07Solid}>
                            <Button
                            type="button"
                            onClick={() => setupNewLocation(true)}
                            disabled={isSetupNewLocation}
                            sx={UserStyles().addNewButton}>
                            Add new location
                            </Button>
                        </ListItemButton>
                        </ListItem>
                    </List>}
                    </Paper>
                </Grid>
                <Grid item lg={8}>
                    <Paper variant="outlined" sx={UserStyles().userDialogPaper}>
                    {isSetupNewLocation ? <>
                    <Autocomplete
                        id="search"
                        options={locationListData?.data?.map((option) => option.locationName)}
                        renderInput={(params) => (
                            <TextField
                            {...params}
                            label="Search input"
                            InputProps={{
                                ...params.InputProps,
                                type: 'search',
                            }}
                            />
                        )}
                        />
                        <Box>
                        <Button onClick={() => setupNewLocation(false)}>Cancel</Button>
                        <Button>Save</Button>
                        </Box>
                    </> : <>
                    <Box sx={UserStyles().locationsMetaData}>
                        <Typography sx={UserStyles().paddingRight8Px}>Location Name</Typography>
                        <Typography sx={UserStyles().fontBold}>{currentLocation?.name}</Typography>
                    </Box>
                    <Box sx={UserStyles().locationsMetaData}>
                        <Typography sx={UserStyles().paddingRight8Px}>Address</Typography>
                        <Typography>{currentLocation?.address}</Typography>
                    </Box>
                    </>
                    }
                    <SelectUnselectText 
                        addForm={true}
                        assignedText="Assigned Roles" 
                        selectText="Select Roles" 
                        assignedData={isSetupNewLocation ? []:currentLocation?.roles} 
                        selectData={selectedData} 
                        formChipsState={formChipsState}
                        setSelectedData={setSelectedData}
                        setFormChipsState={setFormChipsState}
                        />  
                    </Paper>
                </Grid>
            </Grid>
        </DialogContent>
}

export default UserLocations;
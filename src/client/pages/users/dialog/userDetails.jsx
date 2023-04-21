import React, {useState, useEffect} from "react";
import {
  Button,
  Dialog,
  Grid,
  List,
  ListItem,
  DialogActions,
  DialogContent,
  Paper,
  Typography,
  ListItemButton,
  Box,
  TextField
} from "@mui/material";
import { REDUX_KEYS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { errorMessage } from "@config/app-config";
import DialogTitle from "@mui/material/DialogTitle";
import dialogUserImg from "@assets/images/user-img.png";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import Autocomplete from '@mui/material/Autocomplete';
import { locationsList } from "@redux/slices/locations.slice";
import SelectUnselectText from "../../../components/selectUnselectChips";
import UserHeaderInfo from "./userHeaderInfo";
import "./detailsDialog.scss"

const allRoles = [
  {
    "key": 1,
    "value": "Admin"
  },
  {
    "key": 2,
    "value": "Spa Manager"
  },
  {
    "key": 3,
    "value": "Practitioner"
  },
  {
    "key": 4,
    "value": "Assign Role"
  },
  {
    "key": 5,
    "value": "Super Admin"
  },
  {
    "key": 6,
    "value": "Super Spa Manager"
  },
  {
    "key": 7,
    "value": "Super Practitioner"
  },
  {
    "key": 8,
    "value": "Super Assign Role"
  }
];

export default function UserEditDialog(props) {
  const { data, userList } = props;
  const getUser = () => {
    return userList.filter((user) => user.userId === data?.userId);
  };

  const dispatch = useDispatch();
  const locationListData = useSelector((store) => {
    return store[REDUX_KEYS.LOCATIONS]
  });
  useEffect(() => {
    return () => {
      dispatch(locationsList());
    };
  }, []);
  //console.log("locationListData", locationListData);
  const user = getUser();
  const [currentLocation, setCurrentLocation] = useState({})
  const [formChipsState, setFormChipsState] = useState(false);
  const [selectedData, setSelectedData] = useState([])
  const [isSetupNewLocation, setupNewLocation] = useState(false)
  const [userInfo, setUserInfo]=useState(()=>{
    const initialState=props.data
    return initialState;
  });

  React.useEffect(()=>{
    setUserInfo(props.data)
  })

  React.useEffect(()=>{
    setCurrentLocation(userInfo?.locations?.length && userInfo?.locations[0])
  }, [userInfo])
  
  const handleDelete = (id) => {
    console.info("You clicked the delete icon.");
  };

  const handleClose = () => {
    const { onClose } = props;
    onClose();
  };

  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <UserHeaderInfo data={props?.data}></UserHeaderInfo>
        <hr></hr>
        <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Grid container spacing={2}>
            <Grid item lg={4}>
              <Paper variant="outlined" sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                <List>
                  <Typography
                    variant="h6"
                    sx={{
                      color: (theme) => theme.palette.header.contrastText,
                      borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                      fontWeight: "bold",
                      paddingLeft: "24px"
                    }}
                  >
                    Locations{" "}
                  </Typography>
                </List>
                <List>
                  {userInfo?.locations?.map((location) => {
                    return <ListItem 
                      sx={{                          
                        borderColor: (theme) => theme.palette.button.main,
                        bgcolor: (theme) => theme.palette.button.contrastText,
                        color: (theme) => theme.palette.button.main
                      }}
                      onClick={() => {setCurrentLocation(location)}} 
                      className={location?.id === currentLocation?.id && "selectedLocation"}>
                      <ListItemButton disablePadding sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"}}>
                        {location.name}
                        {location?.isDefault && <HomeOutlinedIcon sx={{ alignContent: "flex-end" }}/>}
                      </ListItemButton>
                    </ListItem>
                    })}
                </List>
                {
                  <List>
                  <ListItem>
                    <ListItemButton disablePadding sx={{}}>
                      <Button
                        type="button"
                        onClick={() => setupNewLocation(true)}
                        disabled={isSetupNewLocation}
                        sx={{
                          borderColor: (theme) => theme.palette.button.main,
                          borderRadius: "4px",
                          bgcolor: (theme) => theme.palette.button.contrastText,
                          color: (theme) => theme.palette.button.main,
                          borderWidth: "1px",
                          width: "100%"
                        }}
                      >
                        Add new location
                      </Button>
                    </ListItemButton>
                  </ListItem>
                </List>}
              </Paper>
            </Grid>
            <Grid item lg={8}>
               <Paper variant="outlined" sx={{ padding: "24px", height: "100%", backgroundColor: (theme) => theme.palette.primary.contrastText }}>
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
                  <SelectUnselectText 
                  addForm={true}
                  assignedText="Assigned Roles" 
                  selectText="Select Roles" 
                  assignedData={currentLocation?.roles} 
                  selectData={allRoles} 
                  formChipsState={formChipsState}
                  setSelectedData={setSelectedData}
                  setFormChipsState={setFormChipsState}
                  />  
                  <Box>
                    <Button onClick={() => setupNewLocation(false)}>Cancel</Button>
                    <Button>Save</Button>
                  </Box>
              </> : <>
                <Box sx={{ display: "flex", marginBottom: "12px" }}>
                  <Typography sx={{ paddingRight: "8px" }}>Location Name</Typography>
                  <Typography sx={{ fontWeight: "bold" }}>{currentLocation?.name}</Typography>
                </Box>
                <Box sx={{ display: "flex", marginBottom: "12px" }}>
                  <Typography sx={{ paddingRight: "8px" }}>Address</Typography>
                  <Typography>{currentLocation?.address}</Typography>
                </Box>
                <SelectUnselectText 
                  addForm={true}
                  assignedText="Assigned Roles" 
                  selectText="Select Roles" 
                  assignedData={currentLocation?.roles} 
                  selectData={allRoles} 
                  formChipsState={formChipsState}
                  setSelectedData={setSelectedData}
                  setFormChipsState={setFormChipsState}
                  />  
              </>
              }
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

import React, {useState} from "react";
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
import { errorMessage } from "@config/app-config";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import dialogUserImg from "@assets/images/user-img.png";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import Autocomplete from '@mui/material/Autocomplete';
import SelectUnselectText from "../../../components/selectUnselectChips"
import "./detailsDialog.scss"

export default function UserEditDialog(props) {
  const { data, userList } = props;
  const getUser = () => {
    return userList.filter((user) => user.userId === data?.userId);
  };
  const user = getUser();
  const theme = useTheme();
  const allLocations = [
    {
      "locationId": 0,
      "locationName": "Select All Location",
    },
    {
      "locationId": 1,
      "locationName": "California",
      "roles": [
        {
          "roleId": 1,
          "roleName": "Provider",
          "roleDescription": "Trainer Role",
          "accessIds": [
            12,
            13,
            14,
            15,
            17,
            18,
            19,
            20
          ],
          "applicationId": 1
        },
        {
          "roleId": 1,
          "roleName": "Provider",
          "roleDescription": "Trainer Role",
          "accessIds": [
            12,
            13,
            14,
            15,
            17,
            18,
            19,
            20
          ],
          "applicationId": 1
        }
      ]
    }
  ];
  const [currentLocation, setCurrentLocation] = useState({})
  const [showNewRoles, setShowNewRoles] = useState(false)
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
        <DialogTitle
          id="responsive-dialog-title"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: (theme) => theme.palette.primary.contrastText
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <img src={dialogUserImg} alt="logo-icon" style={{ width: "55px", marginRight: "12px" }} />
            <Typography variant="h6">
              {`${props?.data?.firstName || ""} ${props?.data?.lastName || ""}`} <br />
              <Typography>
                Employee ID <span>{`${props?.data?.userId}`}</span>
              </Typography>
            </Typography>
          </Box>
          <Typography>{`Phone ${user[0]?.mobileNumber || errorMessage.notAvailable}`}</Typography>
          <Typography>{`Email: ${props?.data?.email || errorMessage.notAvailable}`}</Typography>
          <Typography>{`Address ${user[0]?.address || errorMessage.notAvailable}`}</Typography>
        </DialogTitle>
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
            {!isSetupNewLocation && <Paper
                variant="outlined"
                sx={{ padding: "24px", height: "100%", backgroundColor: (theme) => theme.palette.primary.contrastText }}
              >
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
                  selectData={selectedData} 
                  setSelectedData={setSelectedData}
                  />
              </Paper>}
              {isSetupNewLocation && <Paper variant="outlined" sx={{ padding: "24px", height: "100%", backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                <Autocomplete
                    id="search"
                    options={allLocations.map((option) => option.locationName)}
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
              </Paper>}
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

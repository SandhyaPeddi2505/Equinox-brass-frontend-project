import {
  Avatar,
  Box,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Paper,
  Switch,
  Button,
  Tab,
  Tabs,
  TextField,
  Typography
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { ArrowForwardIosOutlined } from "@mui/icons-material";
import PractitionerServices from "./services";
import PropTypes from "prop-types";
import React, { useEffect, lazy, useState } from "react";
import { getTechnicianDetails } from "@redux/slices/technicianSlice";

import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { getDataBasedOnLocations, searchLocation } from "./../utility";
import { locales } from "@translations";

import StandardAvaliablity from "./avaliablity/standard/calendar/standardAvaliablity";
import CustomAvaliablity from "./avaliablity/custom/customAvaliablity";
import CreateCustomAvaliablity from "./avaliablity/custom/createCustomAvaliablity";
import UpdateCustomAvaliablity from "./avaliablity/custom/updateCustomAvaliablity";
const ProfileDetails = lazy(() => import("./profileDetails"));
const TabPanel = (props) => {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
};
TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`
  };
}

const PractitionerEdit = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [tab, setTab] = React.useState(0);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [employeeDetails, setEmployeeDetails] = useState(false);
  const dispatch = useDispatch();
  const [technicianDetails, setTechnicianDetails] = useState({});
  const [searchedValue, setSearchedValue] = useState("");
  const [filteredList, setFilteredList] = useState(technicianDetails?.locations);
  const [isCustomCreateView, setCustomCreateView] = useState(() => false);
  const [customUpdateView, setCustomUpdateView] = useState({ viewState: false, data: {} });
  const { employeeId } = useParams();
  useEffect(() => {
    dispatch(getTechnicianDetails(employeeId))
      .unwrap()
      .then((response) => {
        setTechnicianDetails(response);
        setSelectedLocation(response?.locations[0]?.id);
      });
  }, []);

  const handleChange = (event, newValue) => {
    setTab(newValue);
  };
  function renderOperationalView() {
    if (isCustomCreateView) {
      return (
        <CreateCustomAvaliablity
          setCustomCreateView={setCustomCreateView}
          locationId={selectedLocation}
          employeeId={employeeId}
        />
      );
    } else if (customUpdateView.viewState) {
      return (
        <UpdateCustomAvaliablity
          setCustomUpdateView={setCustomUpdateView}
          customUpdateView={customUpdateView}
          locationId={selectedLocation}
          employeeId={employeeId}
        />
      );
    } else {
      return (
        <>
          <Box display="flex" sx={{ justifyContent: "end" }}>
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={() => setCustomCreateView(!isCustomCreateView)}
            >
              {locales[language].ADD_NEW}
            </Button>
          </Box>
          <CustomAvaliablity
            setCustomUpdateView={setCustomUpdateView}
            locationId={selectedLocation}
            employeeId={employeeId}
          />
          ;
        </>
      );
    }
  }

  const getLocation = (e) => {
    setSelectedLocation(e.target.id);
  };
  const openEmployeeDetails = () => {
    setEmployeeDetails(!employeeDetails);
  };
  const searchValue = (event) => {
    searchLocation(event, technicianDetails, setSearchedValue, setFilteredList);
  };
  const locationsList = () => {
    if (filteredList?.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList?.length < 1) {
      return [];
    } else return technicianDetails?.locations || [];
  };
  const locations = locationsList() || [];
  const locationData = getDataBasedOnLocations(technicianDetails, selectedLocation);
  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Box
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              boxSizing: "border-box",
              height: "103px",
              border: "1px solid",
              borderRadius: "8px",
              marginBottom: "15px"
            }}
          >
            <Box sx={{ display: "flex", gap: "0.5rem", marginLeft: "20px", marginBottom: "10px" }}>
              <List>
                <ListItem onClick={openEmployeeDetails}>
                  <ListItemAvatar>
                    {!technicianDetails.profileImage ? (
                      <Avatar></Avatar>
                    ) : (
                      <Avatar>
                        <img src={technicianDetails.profileImage} alt="dashboard-icon" height="154" />
                      </Avatar>
                    )}
                  </ListItemAvatar>
                  <ListItemText
                    primary={`${technicianDetails.technicianName || "--"} ${
                      technicianDetails.technicianLastName || "--"
                    }`}
                    secondary={`Employee ID - ${technicianDetails.employeeId}`}
                  />
                  <ArrowForwardIosOutlined sx={{ margin: "30px" }} />
                </ListItem>
              </List>
            </Box>
          </Box>

          <Paper
            variant="outlined"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              height: "100%",
              maxHeight: "639px",
              overflowY: "auto"
            }}
          >
            <List>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  marginTop: "15px",
                  marginRight: "20px",
                  marginLeft: "20px"
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: (theme) => theme.palette.header.contrastText,
                    fontWeight: "bold",
                    paddingLeft: "12px"
                  }}
                >
                  {locales[language].LOCATIONS}
                </Typography>
                <Typography sx={{ marginRight: "12px" }}>{technicianDetails?.locations?.length || 0}</Typography>
              </Box>
              <TextField
                size="small"
                sx={{ mb: 2, mt: 4, ml: 1, width: "299px" }}
                label="Search Locations"
                onChange={searchValue}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <AttachMoneyIcon />
                    </InputAdornment>
                  )
                }}
              />
            </List>
            <List sx={{ marginLeft: "20px", borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", width: "300px" }}>
              {locations?.map((loc) => {
                return (
                  <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                    <ListItemButton
                      onClick={getLocation}
                      disablePadding
                      disableRipple
                      disableFocusRipple
                      selected={String(selectedLocation) === String(loc.id)}
                      id={loc.id}
                      sx={{
                        "&:hover": {
                          bgcolor: (theme) => theme.palette.background.paper,
                          cursor: "pointer"
                        }
                      }}
                    >
                      {loc.locationName}
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Paper>
        </Grid>
        <Grid item lg={8}>
          {!employeeDetails ? (
            <Paper
              variant="outlined"
              sx={{
                padding: "24px",
                height: "100%",
                overflowY: "scroll",
                backgroundColor: (theme) => theme.palette.primary.contrastText
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontWeight: "bold" }}>{locationData?.locationName}</Typography>
              </Box>
              <Box>
                <Box sx={{ width: "100%" }}>
                  <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                    <Tabs value={tab} onChange={handleChange} aria-label="basic tabs example">
                      <Tab label="Services" {...a11yProps(0)} />
                      <Tab label="Standard Availability" {...a11yProps(1)} />
                      <Tab label="Custom Availability" {...a11yProps(2)} />
                    </Tabs>
                  </Box>
                  <TabPanel value={tab} index={0}>
                    <PractitionerServices />
                  </TabPanel>
                  <TabPanel value={tab} index={1}>
                    <StandardAvaliablity />
                  </TabPanel>
                  <TabPanel value={tab} index={2}>
                    {renderOperationalView()}
                  </TabPanel>
                </Box>
              </Box>
            </Paper>
          ) : (
            <ProfileDetails technicianDetails={technicianDetails} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default PractitionerEdit;

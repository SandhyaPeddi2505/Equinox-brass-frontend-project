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
import { styleData } from "../practitionerStyles";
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
const PractitionerServices = lazy(() => import("./services"));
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
  const getTechniciansData = () => {
    dispatch(getTechnicianDetails(employeeId))
      .unwrap()
      .then((response) => {
        setTechnicianDetails(response);
        setSelectedLocation(response?.locations[0]?.id);
      });
  };
  useEffect(() => {
    getTechniciansData();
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
    if (employeeDetails === true) {
      setEmployeeDetails(!employeeDetails);
    }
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
              borderColor: (theme) => theme.palette.secondary.lightGrey,
              borderRadius: "8px",
              marginBottom: "15px"

              // Background color for active profile tab
              // backgroundColor: (theme) => theme.palette.primary.lightPurple
            }}
          >
            <Box sx={{ display: "flex", gap: "0.5rem", marginLeft: "20px", marginBottom: "5px", marginTop: "7px" }}>
              <List>
                <ListItem onClick={openEmployeeDetails}>
                  <ListItemAvatar>
                    {!technicianDetails.profileImage ? (
                      <Avatar sx={styleData.avatarStyle}></Avatar>
                    ) : (
                      <Avatar sx={styleData.avatarStyle}>
                        <img src={technicianDetails.profileImage} alt="dashboard-icon" height="154" />
                      </Avatar>
                    )}
                  </ListItemAvatar>
                  <Box sx={{ marginLeft: "5px" }}>
                    <Typography sx={{ fontWeight: "700", marginBottom: "7px" }}>{`${
                      technicianDetails.technicianName || "--"
                    } ${technicianDetails.technicianLastName || "--"}`}</Typography>

                    <Typography
                      sx={{ fontWeight: "400" }}
                    >{`Employee ID - ${technicianDetails.employeeId}`}</Typography>
                  </Box>
                </ListItem>
              </List>
              <ArrowForwardIosOutlined
                sx={{
                  marginLeft: "30px",
                  marginTop: "30px",
                  color: (theme) => theme.palette.button.main
                }}
              />{" "}
            </Box>
          </Box>

          <Paper
            variant="outlined"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              height: "100%",
              maxHeight: "639px",
              overflowY: "auto",
              border: 1,
              borderColor: (theme) => theme.palette.secondary.lightGrey,
              borderRadius: "8px"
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
                sx={{ mt: 1, ml: 4, width: "280px" }}
                label={locales[language].SEARCH_LOCATIONS}
                onChange={searchValue}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ size: "2px" }}>
                      <AttachMoneyIcon />
                    </InputAdornment>
                  )
                }}
              />
            </List>
            <List sx={{ marginLeft: "20px", width: "300px" }}>
              {locations?.map((loc) => {
                return (
                  <ListItem
                    sx={{ paddingLeft: "0", paddingRight: "0", borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}
                  >
                    <ListItemButton
                      onClick={getLocation}
                      disablePadding
                      disableRipple
                      disableFocusRipple
                      selected={String(selectedLocation) === String(loc.id)}
                      id={loc.id}
                      sx={{
                        height: "38px",

                        fontWeight: "600",
                        color: (theme) => theme.palette.secondary.main,
                        "&:hover": {
                          bgcolor: (theme) => theme.palette.background.paper,
                          cursor: "pointer",
                          color: (theme) => theme.palette.dark.main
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
                backgroundColor: (theme) => theme.palette.primary.contrastText,
                border: "1px solid",
                borderColor: (theme) => theme.palette.secondary.lightGrey,
                borderRadius: "8px"
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontWeight: "bold" }}>{locationData?.locationName}</Typography>
              </Box>
              <Box>
                <Box sx={{ width: "100%" }}>
                  <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                    <Tabs value={tab} onChange={handleChange} aria-label="basic tabs example">
                      <Tab label="Services" {...a11yProps(0)} sx={{ paddingLeft: "0", alignItems: "start" }} />
                      <Tab
                        label="Standard Availability"
                        {...a11yProps(1)}
                        sx={{ paddingLeft: "0", alignItems: "start" }}
                      />
                      <Tab
                        label="Custom Availability"
                        {...a11yProps(2)}
                        sx={{ paddingLeft: "0", alignItems: "start" }}
                      />
                    </Tabs>
                  </Box>
                  <TabPanel value={tab} index={0}>
                    <PractitionerServices technicianDetails={technicianDetails} selectedLocation={selectedLocation} />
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
            <ProfileDetails technicianDetails={technicianDetails} getData={getTechniciansData} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default PractitionerEdit;

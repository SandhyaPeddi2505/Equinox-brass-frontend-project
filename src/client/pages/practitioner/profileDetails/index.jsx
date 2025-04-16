import "../../practitioner/index.scss";

import {
  Avatar,
  Box,
  Button,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography
} from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { getDataBasedOnLocations, searchLocation } from "./../utility";
import { getServicesByLocationId, getTechnicianDetails } from "@redux/slices/technicianSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import { ArrowForwardIosOutlined } from "@mui/icons-material";
import AttachMoneyIcon from "@mui/icons-material/Search";
import Backdrop from "@components/loader";
import CreateCustomAvaliablity from "./avaliablity/custom/createCustomAvaliablity";
import CustomAvaliablity from "./avaliablity/custom/customAvaliablity";
import InputAdornment from "@mui/material/InputAdornment";
import PropTypes from "prop-types";
import StandardAvaliablity from "./avaliablity/standard/calendar/standardAvaliablity";
import UpdateCustomAvaliablity from "./avaliablity/custom/updateCustomAvaliablity";
import { emitter } from "@utils/emitter";
import leftBackArrow from "@assets/images/svg/left-back-arrow.svg";
import { locales } from "@translations";
import { practitioner } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../practitionerStyles";
import { first as _first } from "lodash";

const ProfileDetails = lazy(() => import("./profileDetails"));
const PractitionerServices = lazy(() => import("./services"));
const PractitionerAddons = lazy(() => import("./addons"));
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

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({
      onClickMethod: null,
      isVisible: true,
      pageHeader: locales[language].PRACTITIONER
    });
  }, [language]);

  const [tab, setTab] = React.useState(0);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedLocationTZ, setSelectedLocationTZ] = useState(null);
  const [employeeDetails, setEmployeeDetails] = useState(false);
  const dispatch = useDispatch();
  const [technicianDetails, setTechnicianDetails] = useState({});
  const [searchedValue, setSearchedValue] = useState("");
  const [filteredList, setFilteredList] = useState(technicianDetails?.locations);
  const [isCustomCreateView, setIsCustomCreateView] = useState(() => false);
  const [customUpdateView, setCustomUpdateView] = useState({ viewState: false, data: {} });
  const { employeeId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [searchInputValue, setSearchInputValue] = useState("");

  const getTechniciansData = (loading) => {
    if (!loading) setIsLoading(true);
    dispatch(getTechnicianDetails(employeeId))
      .unwrap()
      .then((response) => {
        setTechnicianDetails(response.data);
        setSelectedLocation(selectedLocation || _first(response?.data?.locations)?.id);
        setSelectedLocationTZ(response?.data?.locations[0]?.timezone);
        dispatch(getServicesByLocationId(selectedLocation || _first(response?.data?.locations)?.id))
          .unwrap()
          .then((resp) => {
            setData(resp);
            if (!loading) setIsLoading(false);
          })
          .catch(() => {
            if (!loading) setIsLoading(false);
          });
      })
      .catch(() => {
        if (!loading) setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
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
          setCustomCreateView={setIsCustomCreateView}
          locationId={selectedLocation}
          employeeId={employeeId}
          timezone={selectedLocationTZ}
        />
      );
    } else if (customUpdateView.viewState) {
      return (
        <UpdateCustomAvaliablity
          setCustomUpdateView={setCustomUpdateView}
          customUpdateView={customUpdateView}
          locationId={selectedLocation}
          employeeId={employeeId}
          timezone={selectedLocationTZ}
        />
      );
    } else {
      return (
        <>
          <Box display="flex" sx={{ justifyContent: "space-between" }}>
            <Typography sx={{ color: "#737485", fontSize: "12px", fontWeight: "500", marginTop: "12px" }}>
              {" "}
              {locales[language].ADD_CUSTOM_AVAILABILITY}
            </Typography>
            <Button
              sx={{
                textTransform: "capitalize !important",
                padding: { lg: "8px 28px", md: "1px 0px" },
                minWidth: { lg: "64px", md: "88px" },
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={() => setIsCustomCreateView(!isCustomCreateView)}
            >
              {locales[language].ADD_NEW}
            </Button>
          </Box>
          <CustomAvaliablity
            setCustomUpdateView={setCustomUpdateView}
            locationId={selectedLocation}
            employeeId={employeeId}
            timezone={selectedLocationTZ}
          />
        </>
      );
    }
  }

  const getLocation = (e, timeZone) => {
    if (employeeDetails === true) {
      setEmployeeDetails(!employeeDetails);
    }
    setSelectedLocation(e.target.id);
    setSelectedLocationTZ(timeZone);
    setIsLoading(true);
    dispatch(getServicesByLocationId(e.target.id))
      .unwrap()
      .then((resp) => {
        setData(resp);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  };
  const openEmployeeDetails = () => {
    setEmployeeDetails(!employeeDetails);
  };
  const searchValue = (event) => {
    const searchVal = event.target.value;
    setSearchInputValue(event.target.value);
    if (searchVal === "") {
      setFilteredList(technicianDetails?.locations);
      return;
    }
    const filterBySearch = technicianDetails?.locations?.filter((item) => {
      if (item?.name.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      }
    });
    setFilteredList(filterBySearch);
    searchLocation(event, technicianDetails, setSearchedValue, setFilteredList);
  };

  const locationsList = () => {
    if (filteredList?.length > 0) {
      return filteredList;
    } else if (searchInputValue !== "" && filteredList?.length < 1) {
      return [];
    } else return technicianDetails?.locations;
  };
  const locations = locationsList() || [];
  const locationData = getDataBasedOnLocations(technicianDetails, selectedLocation);
  const navigate = useNavigate();
  return !isLoading ? (
    <>
      <Button onClick={() => navigate(practitioner.list)} disableRipple sx={styleData.backButton}>
        <img src={leftBackArrow} style={{ marginRight: "8px" }} />
        {locales[language].BACK}
      </Button>
      <Grid container spacing={4}>
        <Grid item lg={4} md={4}>
          <Box
            sx={!employeeDetails ? styleData.profileTabBox : styleData.profileTabBoxSelected}
            onClick={openEmployeeDetails}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: "0.5rem",
                margin: "7px 18px"
              }}
            >
              <List sx={{ pt: "0px" }}>
                <ListItem sx={{ paddingLeft: "0px", paddingRight: { lg: "16px", md: "0" } }}>
                  <ListItemAvatar>
                    {!technicianDetails.profileImage ? (
                      <Avatar sx={styleData.avatarStyle}></Avatar>
                    ) : (
                      <Avatar sx={styleData.avatarStyle}>
                        <img src={technicianDetails.profileImage} alt="dashboard-icon" height="154" />
                      </Avatar>
                    )}
                  </ListItemAvatar>
                  <Box sx={{ marginLeft: "5px", paddingTop: "12px" }}>
                    <Typography sx={{ fontWeight: "700", marginBottom: "7px" }}>{`${
                      technicianDetails?.firstName || "--"
                    } ${technicianDetails?.lastName || "--"}`}</Typography>

                    <Box sx={{ display: "flex" }}>
                      <Typography sx={styleData.profileDataLabel}>{`${locales[language].EMPLOYEE_ID} - `}</Typography>
                      <Typography sx={styleData.profileData}>{` ${technicianDetails?.employeeExternalId}`}</Typography>
                    </Box>
                  </Box>
                </ListItem>
              </List>
              <ArrowForwardIosOutlined sx={styleData.arrowIcon} />{" "}
            </Box>
          </Box>

          <Paper variant="outlined" sx={styleData.listPaper}>
            <List>
              <Box sx={styleData.listHeaderBox}>
                <Typography sx={styleData.listTypography}>{locales[language].LOCATIONS}</Typography>
                <Typography sx={styleData.listBadge}>{technicianDetails?.locations?.length || 0}</Typography>
              </Box>

              <Box sx={styleData.textfieldBox}>
                <TextField
                  size="small"
                  label={locales[language].SEARCH_LOCATIONS}
                  onChange={searchValue}
                  fullWidth
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end" sx={{ size: "2px" }}>
                        <AttachMoneyIcon sx={{ fontSize: "16px" }} />
                      </InputAdornment>
                    )
                  }}
                />
              </Box>
            </List>
            <List sx={styleData.listStyle}>
              {locations?.map((loc) => {
                return (
                  <ListItem
                    key={loc.id}
                    sx={
                      String(selectedLocation) === String(loc.id) && !employeeDetails
                        ? { backgroundColor: "#f7f5fd", fontWeight: 600, borderBottom: "none" }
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
                    <ListItemButton
                      onClick={(e) => getLocation(e, loc.timezone)}
                      disablePadding
                      disableRipple
                      disableFocusRipple
                      id={loc.id}
                      sx={{
                        color: "#737485",
                        paddingLeft: "11px",
                        "&:hover": {
                          cursor: "pointer",
                          color: (theme) => theme.palette.dark.main,
                          backgroundColor: "transparent"
                        }
                      }}
                    >
                      {loc.name}
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Paper>
        </Grid>
        <Grid item lg={8} md={8}>
          {!employeeDetails ? (
            <Paper
              variant="outlined"
              sx={{
                padding: "24px",
                height: "100%",
                maxHeight: "100vh",
                overflow: "auto",
                backgroundColor: (theme) => theme.palette.primary.contrastText,
                border: "1px solid",
                borderColor: (theme) => theme.palette.secondary.lightGrey,
                borderRadius: "8px"
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontWeight: "bold" }}>{locationData?.name}</Typography>
              </Box>
              <Box>
                <Box sx={{ width: "100%" }}>
                  <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                    <Tabs value={tab} onChange={handleChange} aria-label="basic tabs example">
                      <Tab label="Services" {...a11yProps(0)} sx={{ paddingLeft: "0", alignItems: "start" }} />
                      <Tab label="Add-ons" {...a11yProps(0)} sx={{ paddingLeft: "0", alignItems: "start" }} />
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
                    <PractitionerServices
                      sx={{ padding: "0" }}
                      technicianDetails={technicianDetails}
                      selectedLocation={selectedLocation}
                      setSelectedLocation={setSelectedLocation}
                      getTechniciansData={getTechniciansData}
                      isLoading={isLoading}
                      setIsLoading={setIsLoading}
                      data={data}
                    />
                  </TabPanel>
                  <TabPanel value={tab} index={1}>
                    <PractitionerAddons
                      sx={{ padding: "0" }}
                      technicianDetails={technicianDetails}
                      selectedLocation={selectedLocation}
                      setSelectedLocation={setSelectedLocation}
                      getTechniciansData={getTechniciansData}
                      isLoading={isLoading}
                      setIsLoading={setIsLoading}
                      data={data}
                    />
                  </TabPanel>
                  <TabPanel value={tab} index={2}>
                    <StandardAvaliablity
                      sx={{ padding: "0" }}
                      timezone={selectedLocationTZ}
                      locationId={selectedLocation}
                      employeeId={employeeId}
                    />
                  </TabPanel>
                  <TabPanel value={tab} index={3}>
                    {renderOperationalView()}
                  </TabPanel>
                </Box>
              </Box>
            </Paper>
          ) : (
            <ProfileDetails
              technicianDetails={technicianDetails}
              getData={getTechniciansData}
              timezone={selectedLocationTZ}
            />
          )}
        </Grid>
      </Grid>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default PractitionerEdit;

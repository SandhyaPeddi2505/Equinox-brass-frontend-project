import React, { lazy, useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Grid, Typography, Paper, Box, Link, IconButton, Divider } from "@mui/material";
import CircleRoundedIcon from "@mui/icons-material/CircleRounded";
import bookingImage from "@assets/images/booking-bg.png";
import waitlistImage from "@assets/images/waitlist-bg.png";
import cancelImage from "@assets/images/cancel-bg.png";
import noImage from "@assets/images/no-bg.png";
import completedIcon from "@assets/images/svg/completed-icon.svg";
import bookingIcon from "@assets/images/svg/booking-icon.svg";
import waitlistIcon from "@assets/images/svg/waitlist-icon.svg";
import cancelIcon from "@assets/images/svg/cancel-icon.svg";
import noIcon from "@assets/images/svg/no-icon.svg";
import LinearProgress, { linearProgressClasses } from "@mui/material/LinearProgress";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import { masterList, masterLocationList } from "@redux/slices/master.slice";
import { closeSnackBar, showSnackBar } from "@redux/slices/global";
import { useDispatch, useSelector } from "react-redux";

import { getServiceGroups } from "@redux/slices/serviceGroup";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import { locales } from "@translations";
import { emitter } from "@utils/emitter";
import { getUserRoles } from "@redux/slices/usersRoles.slice.js";
import { getCachedUser } from "@config/msal-auth";
import { encryptJSONArrayToBase64 } from "@utils/common.js";
const NewAppointmentDialog = lazy(() => import("../appointment/dialog/newAppointmentDialog"));

const BorderLinearProgressGreen = styled(LinearProgress)(({ theme }) => ({
  height: 5,
  borderRadius: 5,
  margin: "14px 0",
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[theme.palette.mode === "light" ? 200 : 800]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme.palette.mode === "light" ? "#16D5A5" : "#F5F7FB  "
  }
}));
const BorderLinearProgressYellow = styled(LinearProgress)(({ theme }) => ({
  height: 5,
  borderRadius: 5,
  margin: "14px 0",
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[theme.palette.mode === "light" ? 200 : 800]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme.palette.mode === "light" ? "#FFBF45" : "#F5F7FB"
  }
}));
const BorderLinearProgressPink = styled(LinearProgress)(({ theme }) => ({
  height: 5,
  borderRadius: 5,
  margin: "14px 0",
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[theme.palette.mode === "light" ? 200 : 800]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme.palette.mode === "light" ? "#EF4770" : "#F5F7FB"
  }
}));
const Home = () => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const globalReducer = useSelector((state) => state.globalReducer);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);

  /*-----new appointment dropdown utils-----*/
  const { language } = globalReducer;
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleDialogOpen = (service) => {
    handleClose();
    setAppointmentOpen(!isAppointmentOpen);
    if (service) {
      setSelectedService(service);
    }
  };

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({
      anchorEl,
      ariaControls: anchorEl ? "basic-menu" : undefined,
      ariaHaspopup: "true",
      ariaExpanded: anchorEl ? "true" : undefined,
      handleClose: handleClose,
      id: "basic-button",
      isVisible: true,
      isLoading,
      menuItemClick: handleDialogOpen,
      onClickMethod: handleClick,
      open,
      options: serviceGroups,
      showMenu: true,
      title: locales[language].NEW_APPOINTMENT
    });
  }, [language, serviceGroups, open, anchorEl]);

  useEffect(() => {
    setLoading(true);
    dispatch(getServiceGroups())
      .unwrap()
      .then((resp) => {
        if (resp?.data?.length) {
          setServiceGroups(
            resp?.data.map((item) => {
              return {
                ...item,
                label: item.serviceGroupName,
                id: item.serviceGroupId
              };
            })
          );
        }
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  }, []);
  useEffect(() => {
    dispatch(masterList())
      .unwrap()
      .then((response) => {
        localStorage.setItem("app_meta", JSON.stringify({ countries: response.data }));
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err,
            type: "error"
          })
        );
      });
    dispatch(masterLocationList())
      .unwrap()

      .then((response) => {
        localStorage.setItem("app_meta_location", JSON.stringify(response.data));
      })

      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err,
            type: "error"
          })
        );
      });
  }, []);

  // get Roles 
  useEffect(() => {
    console.log(getCachedUser().username?.toLowerCase());
    const username = getCachedUser().username?.toLowerCase();
    console.log(username)
    setLoading(true);
    dispatch(getUserRoles(getCachedUser().username?.toLowerCase()))
      .unwrap()
      .then((resp) => {
        setLoading(false);
        const locations = [
          {
            "locationId": 7,
            "locationName": "Armonk",
            "isDefault": true,
            "roles": [
              {
                "roleId": 42,
                "roleName": "admin",
                "roleDescription": "admin",
                "accessDetails": [
                  {
                    "accessId": 1,
                    "accessName": "Administration.LocationManagement",
                    "accessDescription": "Administration.LocationManagement",
                    "applicationId": 1,
                    "active": true
                  },
                  {
                    "accessId": 2,
                    "accessName": "Administration.StaffManagement",
                    "accessDescription": "Administration.StaffManagement",
                    "applicationId": 1,
                    "active": true
                  },
                  {
                    "accessId": 4,
                    "accessName": "Administration.UserAccessManagement",
                    "accessDescription": "Administration.UserAccessManagement",
                    "applicationId": 1,
                    "active": true
                  }
                ],
                "applicationId": null
              }
            ]
          },
          {
            "locationId": 1,
            "locationName": "Dallas",
            "isDefault": false,
            "roles": [
              {
                "roleId": 43,
                "roleName": "spa-manager",
                "roleDescription": "manager",
                "accessDetails": [
                  {
                    "accessId": 1,
                    "accessName": "Administration.LocationManagement",
                    "accessDescription": "Administration.LocationManagement",
                    "applicationId": 1,
                    "active": true
                  }
                ],
                "applicationId": null
              }
            ]
          }
        ];
        localStorage.setItem("userLocationRoles", encryptJSONArrayToBase64(locations));
      })
      .catch((err) => {
        setLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  }, []);
  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setAppointmentOpen(false);
  };
  return (
    <>
      {isOpenSuccessPopup && (
        <SuccessPopUp open={isOpenSuccessPopup} onClose={() => setIsOpenSuccessPopup(false)} data={successData} />
      )}
      {isAppointmentOpen && (
        <NewAppointmentDialog
          isOpen={isAppointmentOpen}
          onClose={handleDialogOpen}
          defaultServiceGroup={selectedService}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={(data) => setSuccessData(data)}
        />
      )}
      <Grid container spacing={4}>
        <Grid item lg={12} md={12} sm={12} disablePadding>
          <Typography>
            Timeframe{" "}
            <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main }}>
              01 March 2023 - 31 March 2023{" "}
              <IconButton edge="start">
                <KeyboardArrowDownOutlinedIcon sx={{ mr: 1 }} />
              </IconButton>
            </Link>{" "}
          </Typography>
        </Grid>
        <Grid item lg={8} md={12} sm={12} disablePadding>
          <Grid container spacing={3}>
            <Grid item lg={3} md={6} sm={12}>
              <Paper
                elevation={0}
                style={{
                  backgroundImage: `url(${bookingImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "12px",
                  minHeight: "182px"
                }}
              >
                <img src={bookingIcon} alt="dashboard-icon" width="56" height="56" />
                <Typography variant="h4" pt={1} pb={2}>
                  90
                </Typography>
                <Typography variant="body2">Today’s Bookings</Typography>
              </Paper>
            </Grid>
            <Grid item lg={3} md={6} sm={12}>
              <Paper
                elevation={0}
                sx={{
                  backgroundImage: `url(${waitlistImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "12px",
                  minHeight: "182px"
                }}
              >
                <img src={waitlistIcon} alt="dashboard-icon" width="56" height="56" />
                <Typography variant="h4" pt={1} pb={2}>
                  10
                </Typography>
                <Typography variant="body2">Waiting List</Typography>
              </Paper>
            </Grid>
            <Grid item lg={3} md={6} sm={12}>
              <Paper
                elevation={0}
                sx={{
                  backgroundImage: `url(${cancelImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "10px",
                  minHeight: "182px"
                }}
              >
                <img src={cancelIcon} alt="dashboard-icon" width="56" height="56" />
                <Typography variant="h4" pt={1} pb={2}>
                  05
                </Typography>
                <Typography variant="body2">Cancelled Bookings</Typography>
              </Paper>
            </Grid>
            <Grid item lg={3} md={6} sm={12}>
              <Paper
                elevation={0}
                sx={{
                  backgroundImage: `url(${noImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "12px",
                  minHeight: "182px"
                }}
              >
                <img src={noIcon} alt="dashboard-icon" width="56" height="56" />
                <Typography variant="h4" pt={1} pb={2}>
                  03
                </Typography>
                <Typography variant="body2">No Show</Typography>
              </Paper>
            </Grid>
            <Grid item lg={12} md={6} sm={12}>
              <Paper
                variant="outlined"
                sx={{
                  padding: "18px 20px",
                  backgroundColor: (theme) => theme.palette.primary.contrastText
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="h5">Today’s Schedule </Typography>
                  <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main }}>
                    View All
                  </Link>
                </Box>
                <Typography variant="body2" sx={{ color: (theme) => theme.palette.error.main, marginBottom: "12px" }}>
                  30 Appointments today
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
        <Grid item lg={4} md={12} sm={12}>
          <Paper
            variant="outlined"
            sx={{
              padding: "18px 20px",
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              width: { lg: "352px", sm: "100%" }
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="h5">Notifications</Typography>
              <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main }}>
                View All
              </Link>
            </Box>
            <Typography variant="body2" sx={{ color: (theme) => theme.palette.error.main, marginBottom: "12px" }}>
              10 Important notifications
            </Typography>
            <Typography variant="body2" sx={{ color: (theme) => theme.palette.secondary.main }}>
              <IconButton edge="start">
                <CircleRoundedIcon sx={{ mr: 1, color: "#EF4770", fontSize: "5px" }} />
              </IconButton>
              New appointment request from<b>Isabella Smith</b>
            </Typography>
            <Divider></Divider>
            <Typography variant="body2" sx={{ color: (theme) => theme.palette.secondary.main }}>
              <IconButton edge="start">
                <CircleRoundedIcon sx={{ mr: 1, color: "#EF4770", fontSize: "5px" }} />
              </IconButton>
              Submit Monthly Report{" "}
            </Typography>
            <Divider></Divider>
            <Typography variant="body2" sx={{ color: (theme) => theme.palette.secondary.main }}>
              <IconButton edge="start">
                <CircleRoundedIcon sx={{ mr: 1, color: "#FFBF45", fontSize: "5px" }} />
              </IconButton>
              Attend Weekly Meeting{" "}
            </Typography>
          </Paper>
          <Paper
            variant="outlined"
            sx={{
              padding: "18px 20px",
              marginTop: "28px",
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              width: { lg: "352px", sm: "100%" }
            }}
          >
            <Typography variant="h5">Monthly Target</Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography
                variant="body2"
                sx={{ color: (theme) => theme.palette.secondary.contrastText, marginBottom: "12px" }}
              >
                Target
                <br></br>
                <Typography variant="h5" sx={{ color: (theme) => theme.palette.dark.main }}>
                  450
                </Typography>
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: (theme) => theme.palette.secondary.contrastText, marginBottom: "12px" }}
              >
                Completed
                <br></br>
                <Typography variant="h5" sx={{ color: (theme) => theme.palette.dark.main }}>
                  210
                </Typography>
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: (theme) => theme.palette.secondary.contrastText, marginBottom: "12px" }}
              >
                Completion Percentage<br></br>
                <Typography variant="h5" sx={{ color: (theme) => theme.palette.dark.main }}>
                  46% <img src={completedIcon} alt="dashboard-icon" />
                </Typography>
              </Typography>
            </Box>
            <Box sx={{ flexGrow: 1, margin: "0 18px", display: "flex" }}>
              <BorderLinearProgressGreen variant="determinate" value={80} />
            </Box>
            <Box sx={{ flexGrow: 1, margin: "0 18px" }}>
              <BorderLinearProgressGreen variant="determinate" value={50} />
            </Box>
            <Box sx={{ flexGrow: 1, margin: "0 18px" }}>
              <BorderLinearProgressYellow variant="determinate" value={24} />
            </Box>
            <Box sx={{ flexGrow: 1, margin: "0 18px" }}>
              <BorderLinearProgressYellow variant="determinate" value={45} />
            </Box>
            <Box sx={{ flexGrow: 1, margin: "0 18px" }}>
              <BorderLinearProgressPink variant="determinate" value={4} />
            </Box>
            <Box sx={{ flexGrow: 1, margin: "0 18px" }}>
              <BorderLinearProgressPink variant="determinate" value={14} />
            </Box>
            <Box sx={{ flexGrow: 1, margin: "0 18px" }}>
              <BorderLinearProgressPink variant="determinate" value={7} />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

export default Home;

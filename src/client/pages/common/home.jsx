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

import { getAllServiceGroups } from "@redux/slices/serviceGroup";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import { locales } from "@translations";
import { emitter } from "@utils/emitter";
import { getUserRoles } from "@redux/slices/usersRoles.slice.js";
import { getCachedUser } from "@config/msal-auth";
import { encryptJSONArrayToBase64 } from "@utils/common.js";
import NewAppointmentButton from "./newAppointmentButton";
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
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);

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
            message: err?.message,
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
            message: err?.message,
            type: "error"
          })
        );
      });
  }, []);

  return (
    <>
      <Grid container spacing={4}>
        <NewAppointmentButton
          isAppointmentOpen={isAppointmentOpen}
          setAppointmentOpen={setAppointmentOpen}
          isOpenSuccessPopup={isOpenSuccessPopup}
          setIsOpenSuccessPopup={setIsOpenSuccessPopup}
          selectedService={selectedService}
          setSelectedService={setSelectedService}
          successData={successData}
          setSuccessData={setSuccessData}
        />
        <Grid item lg={12} md={12} sm={12} disablePadding>
          <Typography sx={{ color: "#151734", fontSize: "12px", fontWeight: "400" }}>
            Timeframe{" "}
            <Link href="#" sx={{ color: (theme) => theme.palette.button.main, textDecoration: "none" }}>
              01 March 2023 - 31 March 2023{" "}
              <IconButton edge="start">
                <KeyboardArrowDownOutlinedIcon />
              </IconButton>
            </Link>{" "}
          </Typography>
        </Grid>
        <Grid item lg={8} md={12} sm={12} sx={{ paddingTop: "0" }}>
          <Grid container spacing={3}>
            <Grid item lg={3} md={3} sm={12}>
              <Paper
                elevation={0}
                style={{
                  backgroundImage: `url(${bookingImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "26px",
                  minHeight: "182px",
                  width: "161px"
                }}
              >
                <img
                  src={bookingIcon}
                  alt="dashboard-icon"
                  style={{
                    backgroundColor: "#56D8B7",
                    padding: "16px",
                    borderRadius: "50%",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)"
                  }}
                />
                <Typography
                  sx={{ color: "#232429", fontSize: "24px", fontWeight: "700", lineHeight: "1" }}
                  pt={1}
                  pb={2}
                >
                  90
                </Typography>
                <Typography sx={{ color: "#232429", fontSize: "12px", fontWeight: "500" }}>Today’s Bookings</Typography>
              </Paper>
            </Grid>
            <Grid item lg={3} md={3} sm={12}>
              <Paper
                elevation={0}
                sx={{
                  backgroundImage: `url(${waitlistImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "26px",
                  width: "161px",
                  minHeight: "182px"
                }}
              >
                <img
                  src={waitlistIcon}
                  alt="dashboard-icon"
                  style={{
                    backgroundColor: "#A590EE",
                    padding: "16px",
                    borderRadius: "50%",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)"
                  }}
                />
                <Typography
                  sx={{ color: "#232429", fontSize: "24px", fontWeight: "700", lineHeight: "1" }}
                  pt={1}
                  pb={2}
                >
                  10
                </Typography>
                <Typography sx={{ color: "#232429", fontSize: "12px", fontWeight: "500" }}>Waiting List</Typography>
              </Paper>
            </Grid>
            <Grid item lg={3} md={3} sm={12}>
              <Paper
                elevation={0}
                sx={{
                  backgroundImage: `url(${cancelImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "26px 10px",
                  minHeight: "182px",
                  width: "161px"
                }}
              >
                <img
                  src={cancelIcon}
                  alt="dashboard-icon"
                  style={{
                    backgroundColor: "#FFBF45",
                    padding: "16px",
                    borderRadius: "50%",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)"
                  }}
                />
                <Typography
                  sx={{ color: "#232429", fontSize: "24px", fontWeight: "700", lineHeight: "1" }}
                  pt={1}
                  pb={2}
                >
                  05
                </Typography>
                <Typography sx={{ color: "#232429", fontSize: "12px", fontWeight: "500" }}>
                  Cancelled Bookings
                </Typography>
              </Paper>
            </Grid>
            <Grid item lg={3} md={3} sm={12}>
              <Paper
                elevation={0}
                sx={{
                  backgroundImage: `url(${noImage})`,
                  backgroundRepeat: "no-repeat",
                  textAlign: "center",
                  padding: "26px",
                  minHeight: "182px",
                  width: "161px"
                }}
              >
                <img
                  src={noIcon}
                  alt="dashboard-icon"
                  style={{
                    backgroundColor: "#DF4970",
                    padding: "16px",
                    borderRadius: "50%",
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)"
                  }}
                />
                <Typography
                  sx={{ color: "#232429", fontSize: "24px", fontWeight: "700", lineHeight: "1" }}
                  pt={1}
                  pb={2}
                >
                  03
                </Typography>
                <Typography sx={{ color: "#232429", fontSize: "12px", fontWeight: "500" }}>No Show</Typography>
              </Paper>
            </Grid>
            <Grid item lg={12} md={6} sm={12}>
              <Paper
                variant="outlined"
                sx={{
                  padding: "18px 20px",
                  borderRadius: "8px",
                  backgroundColor: (theme) => theme.palette.primary.contrastText
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography sx={{ color: "#151734", fontSize: "16px", fontWeight: "700" }}>
                    Today’s Schedule{" "}
                  </Typography>
                  <Link
                    href="#"
                    sx={{
                      color: "#592BE7",
                      fontSize: "12px",
                      fontWeight: "600",
                      textDecoration: "none"
                    }}
                  >
                    View All
                  </Link>
                </Box>
                <Typography
                  sx={{
                    color: (theme) => theme.palette.error.main,
                    marginBottom: "12px",
                    fontSize: "12px",
                    fontWeight: "400"
                  }}
                >
                  30 Appointments today
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
        <Grid item lg={4} md={12} sm={12} sx={{ paddingTop: "0" }}>
          <Paper
            variant="outlined"
            sx={{
              padding: "18px 18px 0 18px",
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              width: "100%",
              borderRadius: "8px"
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ color: "#151734", fontSize: "16px", fontWeight: "700" }}>Notifications</Typography>
              <Link
                href="#"
                sx={{
                  color: "#592BE7",
                  fontSize: "12px",
                  fontWeight: "600",
                  textDecoration: "none"
                }}
              >
                View All
              </Link>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: (theme) => theme.palette.error.main,
                fontSize: "12px",
                fontWeight: "400"
              }}
            >
              10 Important notifications
            </Typography>
            <Typography
              sx={{
                color: "rgba(116,116,116,0.80)",
                fontSize: "12px",
                fontWeight: "400",
                lineHeight: "0",
                padding: "10px 0"
              }}
            >
              <IconButton edge="start">
                <CircleRoundedIcon sx={{ mr: 1, color: "#EF4770", fontSize: "5px" }} />
              </IconButton>
              New appointment request from <b> Isabella Smith</b>
            </Typography>
            <Divider></Divider>
            <Typography
              sx={{
                color: "rgba(116,116,116,0.80)",
                fontSize: "12px",
                fontWeight: "400",
                lineHeight: "0",
                padding: "10px 0"
              }}
            >
              <IconButton edge="start">
                <CircleRoundedIcon sx={{ mr: 1, color: "#EF4770", fontSize: "5px" }} />
              </IconButton>
              Submit Monthly Report{" "}
            </Typography>
            <Divider></Divider>
            <Typography
              sx={{
                color: "rgba(116,116,116,0.80)",
                fontSize: "12px",
                fontWeight: "400",
                lineHeight: "0",
                padding: "10px 0"
              }}
            >
              <IconButton edge="start">
                <CircleRoundedIcon sx={{ mr: 1, color: "#FFBF45", fontSize: "5px" }} />
              </IconButton>
              Attend Weekly Meeting{" "}
            </Typography>
          </Paper>
          <Paper
            variant="outlined"
            sx={{
              padding: "18px",
              marginTop: "28px",
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              width: "100%",
              borderRadius: "8px"
            }}
          >
            <Typography
              sx={{ color: "#151734", fontSize: "16px", fontWeight: "700", lineHeight: "1", marginBottom: "20px" }}
            >
              Monthly Target
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography
                sx={{
                  color: (theme) => theme.palette.secondary.contrastText,
                  marginBottom: "12px",
                  fontSize: "12px",
                  fontWeight: "400"
                }}
              >
                Target
                <br></br>
                <Typography sx={{ color: "#151734", fontSize: "20px", fontWeight: "500" }}>450</Typography>
              </Typography>
              <Typography
                sx={{
                  color: (theme) => theme.palette.secondary.contrastText,
                  marginBottom: "12px",
                  fontSize: "12px",
                  fontWeight: "400"
                }}
              >
                Completed
                <br></br>
                <Typography sx={{ color: "#151734", fontSize: "20px", fontWeight: "500" }}>210</Typography>
              </Typography>
              <Typography
                sx={{
                  color: (theme) => theme.palette.secondary.contrastText,
                  marginBottom: "12px",
                  fontSize: "12px",
                  fontWeight: "400"
                }}
              >
                Completion Percentage<br></br>
                <Typography sx={{ color: "#151734", fontSize: "20px", fontWeight: "500" }}>
                  46% <img src={completedIcon} alt="dashboard-icon" />
                </Typography>
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-around", marginBottom: "8px" }}>
              <Typography sx={{ color: "#747474", fontSize: "12px", fontWeight: "400" }}>Bodywork</Typography>
              <BorderLinearProgressGreen
                variant="determinate"
                value={80}
                sx={{ width: "158px", margin: "6px 8px 12px 8px" }}
              />
              <Typography sx={{ color: "rgba(116,116,116,0.70)", fontSize: "12px", fontWeight: "400" }}>121</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-around", marginBottom: "8px" }}>
              <Typography sx={{ color: "#747474", fontSize: "12px", fontWeight: "400" }}>Prenatal Massage</Typography>
              <BorderLinearProgressGreen
                variant="determinate"
                value={50}
                sx={{ width: "158px", margin: "6px 8px 12px 8px" }}
              />
              <Typography sx={{ color: "rgba(116,116,116,0.70)", fontSize: "12px", fontWeight: "400" }}>80</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-around", marginBottom: "8px" }}>
              <Typography sx={{ color: "#747474", fontSize: "12px", fontWeight: "400" }}>HydraFacial</Typography>
              <BorderLinearProgressYellow
                variant="determinate"
                value={24}
                sx={{ width: "158px", margin: "6px 8px 12px 8px" }}
              />
              <Typography sx={{ color: "rgba(116,116,116,0.70)", fontSize: "12px", fontWeight: "400" }}>25</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-around", marginBottom: "8px" }}>
              <Typography sx={{ color: "#747474", fontSize: "12px", fontWeight: "400" }}>HydraFacial Dex.</Typography>
              <BorderLinearProgressYellow
                variant="determinate"
                value={45}
                sx={{ width: "158px", margin: "6px 8px 12px 8px" }}
              />
              <Typography sx={{ color: "rgba(116,116,116,0.70)", fontSize: "12px", fontWeight: "400" }}>10</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-around", marginBottom: "8px" }}>
              <Typography sx={{ color: "#747474", fontSize: "12px", fontWeight: "400" }}>Refresh Facial</Typography>
              <BorderLinearProgressPink
                variant="determinate"
                value={4}
                sx={{ width: "158px", margin: "6px 8px 12px 8px" }}
              />
              <Typography sx={{ color: "rgba(116,116,116,0.70)", fontSize: "12px", fontWeight: "400" }}>4</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-around", marginBottom: "8px" }}>
              <Typography sx={{ color: "#747474", fontSize: "12px", fontWeight: "400" }}>Renew Facial</Typography>
              <BorderLinearProgressPink
                variant="determinate"
                value={14}
                sx={{ width: "158px", margin: "6px 8px 12px 8px" }}
              />
              <Typography sx={{ color: "rgba(116,116,116,0.70)", fontSize: "12px", fontWeight: "400" }}>4</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-around", marginBottom: "8px" }}>
              <Typography sx={{ color: "#747474", fontSize: "12px", fontWeight: "400" }}>AHA/BHA Peel</Typography>
              <BorderLinearProgressPink
                variant="determinate"
                value={7}
                sx={{ width: "158px", margin: "6px 8px 12px 8px" }}
              />
              <Typography sx={{ color: "rgba(116,116,116,0.70)", fontSize: "12px", fontWeight: "400" }}>4</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

export default Home;

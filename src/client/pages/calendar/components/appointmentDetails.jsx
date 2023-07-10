import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Chip, Paper, Tab, Typography, Tabs, Grid, Divider } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import { useLocation } from "react-router-dom";

import { addServicesData } from "@redux/slices/services.slice";
import dialogUserImg from "@assets/images/user-img.png";
import CalendarStyles from "../calendarStyleConstants";
import ServiceDetails from "../components/tabs/serviceDetails";
import Notes from "./tabs/notes";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";
import { getEventDetails } from "@redux/slices/universalCalendar.slice";
import { showSnackBar } from "@redux/slices/global";
import ProfileDetails from "./tabs/profileDetails";
import PaymentDetails from "./paymentDetails";
import { getCapitalizedText } from "@utils/appointment"
import { updateCheckIn } from "../../../redux/slices/universalCalendar.slice";
import { getCachedUser } from "@config/msal-auth";

const AppointmentDetails = (props) => {
  console.log(getCachedUser());
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const dispatch = useDispatch();
  const [customerData, setCusomerData] = useState({});
  const [isCheckIn, setIsCheckIn] = useState(false);
  const location = useLocation();
  const selectedEvent = location?.state?.selectedEvent;
  console.log(selectedEvent);
  useEffect(() => {
    console.log("Calling ")
    return () => {
      const params = {
        appointmentId: selectedEvent?.id,
        clientId: selectedEvent?.customerId
      };
      dispatch(getEventDetails(params))
        .unwrap()
        .then((resp) => {
          setCusomerData(resp?.customer);
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
        });
    };
  }, []);
  
  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleCheckIn = () => {
    console.log(isCheckIn);
    // setIsCheckIn(!isCheckIn);
    const payload = {
      isCheckIn: !customerData?.isCheckIn,
      customerId: selectedEvent?.customerId,
      appointmentId: selectedEvent?.id
    };
    console.log(payload);
    dispatch(updateCheckIn(payload))
      .unwrap()
      .then((resp) => {
        console.log(resp);
        setIsCheckIn(true);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });

  }
  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={8} md={8}>
          <Paper variant="outlined" sx={CalendarStyles().clientPaper}>
            <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={CalendarStyles().userHeaderBoxContent}>
                  <img src={dialogUserImg} alt="logo-icon" style={CalendarStyles().profileImageStyle} />
                  <Typography sx={CalendarStyles().profileTypography}>
                    {`${getCapitalizedText(customerData?.firstname)}  
                     ${getCapitalizedText(customerData?.lastname)}`}
                    <br />
                    <Box sx={CalendarStyles().customerIdContainer}>
                      <Typography sx={CalendarStyles().userHeaderContent}>
                        {locales[language].CLIENT_ID}
                        <span style={CalendarStyles().customerIdText}> - {customerData?.customerId}</span>
                      </Typography>

                      <Typography sx={CalendarStyles().userHeaderContent}>
                        <Chip label={customerData?.clientType} size="small" sx={CalendarStyles().profileChip}></Chip>

                        {/* Non Member Chip */}
                        {/* <Chip
                        label={locales[language].NON_MEMBER}
                        size="small"
                        sx={CalendarStyles().profileChipNonMember}
                      ></Chip> */}

                        {/* Expiref Chip */}
                        {/* <Chip
                        label={locales[language].EXPIRED}
                        size="small"
                        sx={CalendarStyles().profileChipExpired}
                      ></Chip> */}
                      </Typography>
                    </Box>
                  </Typography>
                </Box>
                <Typography sx={CalendarStyles().checkInText} onClick={handleCheckIn}>
                  <img src={CheckInIcon} style={CalendarStyles().checkInIcon}  />
                  {locales[language].CHECK_IN}
                </Typography>
                {/* <Typography sx={CalendarStyles().checkedInText}>
                  <img src={CheckInIcon} style={CalendarStyles().checkInIcon} />
                  {locales[language].CHECK_IN}
                </Typography> */}
              </Box>
              <TabContext value={activeTab}>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs value={activeTab} onChange={handleChange}>
                    <Tab label={locales[language].SERVICE_DETAILS} value="1" />
                    <Tab label={locales[language].PROFILE_DETAILS} value="2" />
                    <Tab label={locales[language].NOTES} value="3" />
                  </Tabs>
                </Box>
                <TabPanel value="1">
                  <Typography sx={CalendarStyles().notesListTitle}>
                    {customerData?.serviceDetails?.serviceName}
                  </Typography>
                  <ServiceDetails service={customerData?.serviceDetail} selectedEvent={selectedEvent} />
                </TabPanel>
                <TabPanel value="2">
                  <Typography sx={CalendarStyles().notesListTitle}>{locales[language].PERSONAL_DETAILS}</Typography>
                  <ProfileDetails profileDetails={customerData?.profileDetails} />
                </TabPanel>
                <TabPanel value="3">
                  <Notes notes={customerData?.notes} />
                </TabPanel>
              </TabContext>
            </Box>
          </Paper>
        </Grid>
        <Grid item lg={4} md={4}>
          <PaymentDetails
            customerDetails={customerData}
            serviceDetails={customerData?.serviceDetail}
            servicePaymentDetails={customerData?.servicePaymentDetails}
            productPaymentDetails={customerData?.productPaymentDetails}
            selectedEvent={selectedEvent}
          />
        </Grid>
      </Grid>
    </>
  );
};
export default AppointmentDetails;

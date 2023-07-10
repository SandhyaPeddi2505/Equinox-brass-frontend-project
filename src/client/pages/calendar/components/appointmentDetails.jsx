import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Chip, Paper, Tab, Typography, Tabs, Grid, Divider, Button } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { addServicesData } from "@redux/slices/services.slice";
import dialogUserImg from "@assets/images/user-img.png";
import CalendarStyles from "../calendarStyleConstants";
import ServiceDetails from "../components/tabs/serviceDetails";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";
import { getEventDetails } from "@redux/slices/universalCalendar.slice";
import { showSnackBar } from "@redux/slices/global";
import AppointmentSuccessDialog from "../components/dialog/appointmentSuccessDialog";
import AppointmentCancelDialog from "../components/dialog/appointmentCancelDialog";

const AppointmentDetails = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const dispatch = useDispatch();
  const [profileDetails, setProfileDetails] = useState({});
  const [serviceDetails, setServiceDetails] = useState({});
  const [paymentDetails, setPaymentDetails] = useState({});
  const [locationId, setLocationId] = useState("");
  const [appointmentCancel, setAppointmentCancel] = useState(false);
  const [appointmentSuccess, setAppointmentSuccess] = useState(false);
  useEffect(() => {
    return () => {
      dispatch(getEventDetails())
        .unwrap()
        .then((resp) => {
          setProfileDetails(resp?.customer);
          setServiceDetails(resp?.customer?.serviceDetails[0]);
          setPaymentDetails(resp?.paymentDetails);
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

  function getCapitalizedText(text) {
    return text?.replace(text[0], text[0].toUpperCase());
  }
  return (
    <>
      <AppointmentCancelDialog
        open={appointmentCancel}
        onClose={() => setAppointmentCancel(false)}
        setAppointmentSuccess={setAppointmentSuccess}
        // customerData={selectedEvent}
      />
      <AppointmentSuccessDialog open={appointmentSuccess} onClose={() => setAppointmentSuccess(false)} />
      <Grid container spacing={4}>
        <Grid item lg={8} md={8}>
          <Paper variant="outlined" sx={CalendarStyles().clientPaper}>
            <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={CalendarStyles().userHeaderBoxContent}>
                  <img src={dialogUserImg} alt="logo-icon" style={CalendarStyles().profileImageStyle} />
                  <Typography sx={CalendarStyles().profileTypography}>
                    {`${getCapitalizedText(profileDetails?.firstname)}  
                     ${getCapitalizedText(profileDetails?.lastname)}`}
                    <br />
                    <Box sx={CalendarStyles().customerIdContainer}>
                      <Typography sx={CalendarStyles().userHeaderContent}>
                        {locales[language].CLIENT_ID}
                        <span style={CalendarStyles().customerIdText}> - {profileDetails?.customerId}</span>
                      </Typography>

                      <Typography sx={CalendarStyles().userHeaderContent}>
                        <Chip label={profileDetails?.clientType} size="small" sx={CalendarStyles().profileChip}></Chip>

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
                <Typography sx={CalendarStyles().checkInText}>
                  <img src={CheckInIcon} style={CalendarStyles().checkInIcon} />
                  {locales[language].CHECK_IN}
                </Typography>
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
                  <Typography sx={CalendarStyles().notesListTitle}>{serviceDetails?.serviceGroupName}</Typography>
                  <ServiceDetails services={serviceDetails?.services} />
                </TabPanel>
                <TabPanel value="2">
                  <Typography sx={CalendarStyles().notesListTitle}>{locales[language].PERSONAL_DETAILS}</Typography>
                  <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
                    <Grid item lg={4} md={4}>
                      <Box sx={CalendarStyles().profileDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].DEFAULT_LOCATION}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.defaultLocation}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={CalendarStyles().profileDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].PHONE}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.phone}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={CalendarStyles().profileDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].ALTERNATE_PHONE_NO}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.alternatePhone}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={CalendarStyles().profileDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].ALTERNATE_EMAIL}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.alternateEmail}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={CalendarStyles().emailDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].EMAIL}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.email}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={CalendarStyles().emailDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].BIRTHDATE_SMALL}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.DOB}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={CalendarStyles().emailDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].GENDER}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.gender}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={8} md={8}>
                      <Box sx={CalendarStyles().emailDataContainer}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].PERSONAL_ADDRESS}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {profileDetails?.personalAddress}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </TabPanel>
                <TabPanel value="3">
                  {/* <Notes /> */}
                  <Typography sx={CalendarStyles().profileDataLabel}>{profileDetails?.notes?.date}</Typography>
                  <Typography sx={CalendarStyles().profileData}>{profileDetails?.notes?.content}</Typography>
                </TabPanel>
              </TabContext>
            </Box>
          </Paper>
        </Grid>
        <Grid item lg={4} md={4}>
          <Paper variant="outlined" sx={CalendarStyles().clientPaper}>
            <Typography sx={CalendarStyles().paymentSummaryText}>PAYMENT SUMMARY</Typography>
            <Typography sx={CalendarStyles().collapseTableBody}>
              Order ID <span>JK50B0129</span>
            </Typography>
            <Divider sx={{ mt: 2, mb: 2 }}></Divider>
            <Grid container spacing={2}>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={CalendarStyles().collapseTablePurchaseBold}>BODY SCRUB</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={CalendarStyles().tableBody}>$38.00</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "start" }}>
                <Typography sx={CalendarStyles().collapseTableBody}>
                  Calendula Deep Cleansing Foaming Face Wash
                </Typography>
              </Grid>
            </Grid>
            <Divider sx={{ mt: 2, mb: 2 }}></Divider>
            <Grid container spacing={2}>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={CalendarStyles().collapseTablePurchaseText}>
                  {locales[language].EXTRA_DISCOUNT}
                </Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={CalendarStyles().tableBody}>-$5.00</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].GRATUITY}</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={CalendarStyles().tableBody}>$40 (15%)</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={CalendarStyles().collapseTablePurchaseText}>Sub Total</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={CalendarStyles().tableBody}>$73.00</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={CalendarStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={CalendarStyles().tableBody}>$76.00</Typography>
              </Grid>
              <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
                <Divider sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}></Divider>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={CalendarStyles().collapseTablePurchaseTotal}>
                  {locales[language].GRAND_TOTAL}
                </Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={CalendarStyles().collapseTablePurchaseTotal}>$76.00</Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        <Grid item lg={12} md={12}>
          <Button
            type="submit"
            autoFocus
            onClick={() => setAppointmentCancel(true)}
            sx={DialogStyles().appointmentCancelBtn}
          >
            {locales[language].CANCEL_APPOINTMENT}
          </Button>
        </Grid>
      </Grid>
    </>
  );
};
export default AppointmentDetails;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Chip, Paper, Tab, Typography, Tabs, Grid, Divider } from "@mui/material";
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import { REDUX_KEYS } from "@config/app-config";
import TabContext from "@mui/lab/TabContext";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import addOnsData from "@utils/services.json";
import { addServicesData } from "@redux/slices/services.slice";
import dialogUserImg from "@assets/images/user-img.png";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { useParams } from "react-router-dom";
import CalendarStyles from "../calendarStyleConstants";
import ServiceDetails from "../components/serviceDetails";
import ProfileDetails from "../components/profileDetails";
import Notes from "../components/notes";
import EditAction from "@assets/images/svg/editAction.svg";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";

const AppointmentDetails = (props) => {
  const { clientId } = useParams();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const detailsData = useSelector((state) => state.clientDetails?.data?.data);
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);

  useEffect(() => {
    dispatch(getClientDetails(clientId));
  }, []);
  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const saveAddOnsData = (data) => {
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
    dispatch(addServicesData(data));
  };
  const personalDetails = detailsData;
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
                    Hannah Busing
                    <br />
                    <Box sx={{ display: "flex", mt: 1 }}>
                      <Typography sx={CalendarStyles().userHeaderContent}>
                        Client ID
                        <span style={{ color: "rgba(35, 36, 41, 1)" }}> - 01 3763</span>
                      </Typography>

                      <Typography sx={CalendarStyles().userHeaderContent}>
                        <Chip label="Member" size="small" sx={CalendarStyles().profileChip}></Chip>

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
                  Check In
                </Typography>
              </Box>
              <TabContext value={activeTab}>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs value={activeTab} onChange={handleChange}>
                    <Tab label="Service Details" value="1" />
                    <Tab label="Profile Details" value="2" />
                    <Tab label="Notes" value="3" />
                  </Tabs>
                </Box>
                <TabPanel value="1">
                  {/* <ServiceDetails /> */}
                  <Typography sx={CalendarStyles().notesListTitle}>BODY SCRUB</Typography>

                  <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Add - Ons
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          CBD Enhancement
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Total Duration
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          50 m
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Add -On Duration
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          {personalDetails?.alternatePhone}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Practitioner
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          Alley
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "14px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Service Location
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          Princeton
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "14px" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                          <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                            Date & Time
                          </Typography>
                          <img src={EditAction} />
                        </Box>

                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          Monday, 06/12/2023
                          <br />
                          8:00 AM - 8:50 AM
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </TabPanel>
                <TabPanel value="2">
                  {/* <ProfileDetails /> */}
                  <Typography sx={CalendarStyles().notesListTitle}>Personal Details</Typography>
                  <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].DEFAULT_LOCATION}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          Dallas Market Place
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Phone
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          +1 716 553 1234
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Alternate Phone No.
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          +1 716 553 2453
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "16px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Alternate Email
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          alleyrock25@xyz.com
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "14px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Email
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          alien12@xyz.com
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "14px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          Birthdate
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          06 / 28 / 1999
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Box sx={{ marginTop: "14px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].GENDER}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          Male
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item lg={8} md={8}>
                      <Box sx={{ marginTop: "14px" }}>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                          {locales[language].PERSONAL_ADDRESS}
                        </Typography>
                        <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                          2032 Richmond Avenue , Texas, 77098, United States,416008
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </TabPanel>
                <TabPanel value="3">
                  {/* <Notes /> */}
                  <Typography sx={CalendarStyles().profileDataLabel}>06-01-2023</Typography>
                  <Typography sx={CalendarStyles().profileData}>Is Allergic to Artificial Fragrances.</Typography>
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
      </Grid>
    </>
  );
};
export default AppointmentDetails;

import { Box, Chip, Paper, Tab, Typography, Tabs } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ClientHistory from "./../main/history";
import ServicePackage from "./../main/servicePackage";
import ClientStyles from "./../ClientStyleConstants";
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import Profile from "./profileComponent/index";
import Notes from "./../main/notes";
import { REDUX_KEYS } from "@config/app-config";
import TabContext from "@mui/lab/TabContext";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import addOnsData from "@utils/services.json";
import { addServicesData } from "@redux/slices/services.slice";
import dialogUserImg from "@assets/images/user-img.png";
import ClientPreferences from "./../preferences";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { locales } from "@translations";

const Client = (props) => {
  const clientId = "1342"; // keeping constant as of now
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const detailsData = useSelector((state) => state.clientDetails.data);
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);

  useEffect(() => {
    if (Object.keys(detailsData).length === 0) {
      dispatch(getClientDetails(clientId));
    }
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
  const personalDetails = detailsData.personalDetails;
  return (
    <>
      <Box sx={ClientStyles().tabPanelPaper}>
        <Paper variant="outlined" sx={ClientStyles().clientPaper}>
          <Typography sx={{ marginBottom: "48px", fontSize: "12px" }}>{serviceDetails?.description}</Typography>
          <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
            <Box sx={ClientStyles().userHeaderBoxContent}>
              <img src={dialogUserImg} alt="logo-icon" style={ClientStyles().profileImageStyle} />
              <Typography sx={ClientStyles().profileTypography}>
                {`${personalDetails?.firstName} ${personalDetails?.lastName}`}
                <br />
                <Box sx={{ display: "flex", mt: 1 }}>
                  <Typography sx={ClientStyles().userHeaderContent}>
                    {locales[language].CLIENT_ID} -{" "}
                    <span style={{ color: "rgba(35, 36, 41, 1)" }}>{personalDetails?.clientId}</span>
                  </Typography>

                  <Typography sx={ClientStyles().userHeaderContent}>
                    {personalDetails?.status?.toLowerCase() === "member" && (
                      <Chip label={locales[language].MEMBER} size="small" sx={ClientStyles().profileChip}></Chip>
                    )}
                    {personalDetails?.status?.toLowerCase() === "non-member" && (
                      <Chip
                        label={locales[language].NON_MEMBER}
                        size="small"
                        sx={ClientStyles().profileChipNonMember}
                      ></Chip>
                    )}
                    {personalDetails?.status?.toLowerCase() === "expired" && (
                      <Chip
                        label={locales[language].EXPIRED}
                        size="small"
                        sx={ClientStyles().profileChipExpired}
                      ></Chip>
                    )}
                  </Typography>
                </Box>
              </Typography>
            </Box>
            <TabContext value={activeTab}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs value={activeTab} onChange={handleChange}>
                  <Tab label="Profile" value="1" />
                  <Tab label="Preferences" value="2" />
                  <Tab label="History" value="3" />
                  <Tab label="Service Packages" value="4" />
                  <Tab label="Intake Form" value="5" />
                  <Tab label="Notes" value="6" />
                </Tabs>
              </Box>
              <TabPanel value="1">
                <Profile />
              </TabPanel>
              <TabPanel value="2">
                <ClientPreferences />
              </TabPanel>
              <TabPanel value="3">
                <ClientHistory />
              </TabPanel>
              <TabPanel value="4">
                <ServicePackage />
              </TabPanel>
              <TabPanel value="5">
                Intake Form
                <GroupwiseCheckBoxes
                  checkBoxData={addOnsData}
                  saveCheckBoxData={saveAddOnsData}
                  type="addOn"
                  currentDataID={3}
                  selectedDataIDs={[8, 10]}
                />
              </TabPanel>
              <TabPanel value="6">
                <Notes />
              </TabPanel>
            </TabContext>
          </Box>
        </Paper>
      </Box>
    </>
  );
};
export default Client;

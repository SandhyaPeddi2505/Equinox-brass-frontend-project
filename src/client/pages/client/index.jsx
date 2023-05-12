import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Paper, Tab, Typography, Chip } from "@mui/material";
import { Add } from "@mui/icons-material";
import ClientHistory from "./main/history";
import ClientPreferences from "./main/preferences";
import ClientStyles from "../client/main/ClientStyleConstants";
import ClientTable from "./main/clientTable";
import dialogUserImg from "@assets/images/user-img.png";
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import Profile from "./main/profile";
import { REDUX_KEYS } from "@config/app-config";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import addOnsData from "@utils/services.json";
import { addServicesData } from "@redux/slices/services.slice";
import { emitter } from "@utils/emitter";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import { getServiceDetails } from "@redux/slices/serviceDetails";

const Client = (props) => {
  const [activeTab, setActiveTab] = useState(1);
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  useEffect(() => {
    dispatch(fetchLocationDetails());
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

  useEffect(() => {
    const onClickMethod = () => {
      console.log("clicked on Add New Client"); // This console is added by UI. so developer can use this Button for displaying Add New Client Dialog pop up.
    };
    const btnAttr = {
      title: "Add New Client",
      onClickMethod,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);

  return (
    <>
      <Box sx={ClientStyles().parentBoxMeta}>
        <Paper variant="outlined" sx={ClientStyles().servicePaper}>
          <Typography sx={{ marginBottom: "48px", fontSize: "12px" }}>{serviceDetails?.description}</Typography>
          <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
            <Box sx={ClientStyles().userHeaderBoxContent}>
              <img src={dialogUserImg} alt="logo-icon" style={ClientStyles().profileImageStyle} />
              <Typography variant="h6">
                Emma Taylor
                <br />
                <Box sx={{ display: "flex" }}>
                  <Typography sx={ClientStyles().userHeaderContent}>
                    Client ID <span style={{ color: "rgba(35, 36, 41, 1)" }}>xxx</span>
                  </Typography>

                  <Typography sx={ClientStyles().userHeaderContent}>
                    <Chip label="MEMBER" sx={ClientStyles().memberChip}></Chip>
                  </Typography>
                </Box>
              </Typography>
            </Box>
            <TabContext value={activeTab}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <TabList onChange={handleChange}>
                  <Tab label="Profile" value="1" />
                  <Tab label="Preferences" value="2" />
                  <Tab label="History" value="3" />
                  <Tab label="Service Packages" value="4" />
                  <Tab label="Intake Form" value="5" />
                  <Tab label="Notes" value="6" />
                </TabList>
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
                <GroupwiseCheckBoxes
                  checkBoxData={addOnsData}
                  saveCheckBoxData={saveCompleData}
                  type="regular"
                  currentDataID={1}
                  selectedDataIDs={[9]}
                />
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
              <TabPanel value="6">Notes</TabPanel>
            </TabContext>
          </Box>
        </Paper>
      </Box>
      <ClientTable></ClientTable>
    </>
  );
};
export default Client;

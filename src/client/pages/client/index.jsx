import { Box, Paper, Tab, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Add } from "@mui/icons-material";
import ClientHistory from "./main/history";
import ClientPreferences from "./main/preferences";
import ClientStyles from "../client/main/ClientStyleConstants";
import ClientTable from "./main/clientTable";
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
import AddNewClient from "@pages/client/dialog/addNewClient"
const Client = (props) => {
  const [activeTab, setActiveTab] = useState(1);
  const [clientDialogopen, setClientDialogopen] = useState(false);
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);

  useEffect(() => {
    dispatch(getServiceDetails());
    dispatch(fetchLocationDetails());
  }, []);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const dialogHandleClose = () => {
    setClientDialogopen(!clientDialogopen);
    console.log('called');
  };

  const saveAddOnsData = (data) => {
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
    dispatch(addServicesData(data));
  };

  useEffect(() => {
    const onClickMethod = () => {
      setClientDialogopen(true)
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
      <AddNewClient clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose}/>
    </>
  );
};
export default Client;

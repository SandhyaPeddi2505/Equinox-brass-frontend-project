import { Box, Chip, Paper, Tab, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Add } from "@mui/icons-material";
import ClientHistory from "./main/history";
import ClientPreferences from "./main/preferences";
import ServicePackage from "./main/servicePackage";
import ClientStyles from "./ClientStyleConstants";
import ClientTable from "./main/clientTable";
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import Profile from "./main/profile";
import Notes from "./main/notes";
import { REDUX_KEYS } from "@config/app-config";
import ServiceStyles from "./ClientStyleConstants";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import addOnsData from "@utils/services.json";
import { addServicesData } from "@redux/slices/services.slice";
import dialogUserImg from "@assets/images/user-img.png";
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
      <Box sx={ServiceStyles().parentBoxMeta}>
        <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
          <Typography sx={{ marginBottom: "48px", fontSize: "12px" }}>{serviceDetails?.description}</Typography>
          <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
            <Box sx={ServiceStyles().userHeaderBoxContent}>
              <img src={dialogUserImg} alt="logo-icon" style={ServiceStyles().profileImageStyle} />
              <Typography variant="h6">
                Emma Taylor
                <br />
                <Box sx={{ display: "flex" }}>
                  <Typography sx={ServiceStyles().userHeaderContent}>
                    Client ID <span style={{ color: "rgba(35, 36, 41, 1)" }}>xxx</span>
                  </Typography>

                  <Typography sx={ServiceStyles().userHeaderContent}>
                    <Chip label="MEMBER" sx={ServiceStyles().memberChip}></Chip>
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
      <ClientTable></ClientTable>
      <AddNewClient clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose}/>
    </>
  );
};
export default Client;

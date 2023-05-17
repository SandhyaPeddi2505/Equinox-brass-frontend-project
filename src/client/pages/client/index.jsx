import { Box, Chip, Paper, Tab, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AddNewClient from "@pages/client/dialog/addNewClient";
import ClientTable from "./main/clientTable";
import { emitter } from "@utils/emitter";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import { addNewClient ,fetchClientList} from "@redux/slices/addNewClient";
import { getServiceDetails } from "@redux/slices/serviceDetails";

const Client = (props) => {
  const [clientDialogopen, setClientDialogopen] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLocationDetails());
    dispatch(fetchClientList());
  }, []);

  const dialogHandleClose = () => {
    setClientDialogopen(!clientDialogopen);
    console.log("called");
  };

  const saveAddOnsData = (data) => {
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
    dispatch(addServicesData(data));
  };

  useEffect(() => {
    const onClickMethod = () => {
      setClientDialogopen(true);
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
      <Box sx={ClientStyles().tabPanelPaper}>
        <Paper variant="outlined" sx={ClientStyles().clientPaper}>
          <Typography sx={{ marginBottom: "48px", fontSize: "12px" }}>{serviceDetails?.description}</Typography>
          <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
            <Box sx={ClientStyles().userHeaderBoxContent}>
              <img src={dialogUserImg} alt="logo-icon" style={ClientStyles().profileImageStyle} />
              <Typography sx={ClientStyles().profileTypography}>
                Emma Taylor
                <br />
                <Box sx={{ display: "flex", mt: 1 }}>
                  <Typography sx={ClientStyles().userHeaderContent}>
                    Client ID - <span style={{ color: "rgba(35, 36, 41, 1)" }}>xxx</span>
                  </Typography>

                  <Typography sx={ClientStyles().userHeaderContent}>
                    <Chip label="MEMBER" size="small" sx={ClientStyles().profileChip}></Chip>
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
      {/* <ClientTable></ClientTable> */}
      <ClientTable></ClientTable>
      <AddNewClient clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose} />
    </>
  );
};
export default Client;

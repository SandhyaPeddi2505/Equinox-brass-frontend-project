import React, { useState, useEffect } from "react";
import { Chip, Typography, Paper } from "@mui/material";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
// import ServiceProfile from "./ServiceProfile";
import ClientStyles from "../client/main/ClientStyleConstants";
import { getServiceDetails } from "@redux/slices/serviceDetails";
import { REDUX_KEYS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import addOnsData from "@utils/services.json";
import { addServicesData } from "@redux/slices/services.slice";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
// import Table from "@pages/services/table";
import ClientHistory from "./main/history";

const Client = (props) => {
  const [activeTab, setActiveTab] = useState(1);
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  useEffect(() => {
    dispatch(getServiceDetails());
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
              <TabPanel value="1"></TabPanel>
              <TabPanel value="2">
                <GroupwiseCheckBoxes
                  checkBoxData={addOnsData}
                  saveCheckBoxData={saveAddOnsData}
                  type="addOn"
                  currentDataID={3}
                  selectedDataIDs={[8, 10]}
                />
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
              <TabPanel value="5">Intake Form</TabPanel>
              <TabPanel value="6">Notes</TabPanel>
            </TabContext>
          </Box>
        </Paper>
      </Box>
    </>
  );
};
export default Client;

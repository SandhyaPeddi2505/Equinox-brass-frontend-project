import React, { useState, useEffect } from "react";
import { Chip, Typography, Paper } from "@mui/material";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import ServiceProfile from "./ServiceProfile";
import ServiceStyles from "./ServicesStyleConstants";
import { getServiceDetails } from "@redux/slices/serviceDetails";
import { fetchLocationDetailsApiCall } from "@redux/slices/locationDefultSlice";
import { REDUX_KEYS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import Table from "@pages/services/table";
const ServiceMeta = (props) => {
  const [activeTab, setActiveTab] = useState(1);
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  useEffect(() => {
    dispatch(getServiceDetails());
    dispatch(fetchLocationDetailsApiCall());
  }, []);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={ServiceStyles().parentBoxMeta}>
      <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography sx={{ fontWeight: "bold" }}>
            {serviceDetails?.serviceGroupName}
            <Chip label="Regular" sx={{ ml: 1 }} />
          </Typography>
        </Box>
        <Typography sx={{ marginBottom: "48px", fontSize: "12px" }}>{serviceDetails?.description}</Typography>
        <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
          <TabContext value={activeTab}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <TabList onChange={handleChange}>
                <Tab label="Profile" value="1" />
                <Tab label="Location Default" value="2" />
                <Tab label="Add Ons" value="3" />
                <Tab label="Complimentry" value="4" />
              </TabList>
            </Box>
            <TabPanel value="1">
              <ServiceProfile
                Profile={serviceDetails?.profile}
                ServiceType={serviceDetails?.serviceType}
                ServiceGroupName={serviceDetails?.serviceGroupName}
              />
            </TabPanel>
            <TabPanel value="2">
              <Table locationDetailsData={locationDetailsData} />
            </TabPanel>
            <TabPanel value="3">Item Three</TabPanel>
            <TabPanel value="4">Complimentry</TabPanel>
          </TabContext>
        </Box>
        {/* <Typography sx={{ marginBottom: "48px", fontSize: "12px" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            </Typography> */}
      </Paper>
    </Box>
  );
};

export default ServiceMeta;

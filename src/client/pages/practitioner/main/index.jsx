import { ArrowForwardIosOutlined, Search } from "@mui/icons-material";
import {
  Autocomplete,
  Avatar,
  Box,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography
} from "@mui/material";

import PractitionerServices from "./services";
import { ProfileDetails } from "./profileDetails";
import PropTypes from "prop-types";
import React from "react";
import { useState } from "react";

const TabPanel = (props) => {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
};
TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`
  };
}

const PractitionerEdit = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper>
            <Box sx={{ display: "flex", gap: "5rem" }}>
              <List sx={{ width: "100%", maxWidth: 360 }}>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar></Avatar>
                  </ListItemAvatar>
                  <ListItemText primary="Alley D'Souza" secondary="Employee ID - 01 3763" />
                </ListItem>
              </List>
              <ArrowForwardIosOutlined />
            </Box>
          </Paper>
        </Grid>
      </Grid>
      <br />
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper
            variant="outlined"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              height: "100%",
              maxHeight: "500px",
              overflowY: "auto"
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                paddingBottom: "12px"
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: (theme) => theme.palette.header.contrastText,

                  fontWeight: "bold",
                  paddingLeft: "24px"
                }}
              >
                Locations
              </Typography>
              <Typography>21 Services</Typography>
            </Box>

            <Box>
              <TextField id="outlined-basic" variant="outlined" placeholder="Search Practitioner Name" />
              <Search />
            </Box>

            <List>
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemText primary="Dallas Market Place" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemText primary="Princeton" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemText primary="Highland Park Dallas" />
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Grid>

        <Grid item lg={8}>
          <Paper
            variant="outlined"
            sx={{
              padding: "24px",
              height: "100%",
              maxHeight: "500px",
              overflowY: "auto",
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontWeight: "bold" }}>Dallas Market Place</Typography>
            </Box>
            <Box>
              <Box sx={{ width: "100%" }}>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Profile" {...a11yProps(0)} />
                    <Tab label="Services" {...a11yProps(1)} />
                    <Tab label="Standard Availability" {...a11yProps(2)} />
                    <Tab label="Custom Availability" {...a11yProps(3)} />
                  </Tabs>
                </Box>
                <TabPanel value={value} index={0}>
                  <ProfileDetails />
                </TabPanel>
                <TabPanel value={value} index={1}>
                  <PractitionerServices />
                </TabPanel>
                <TabPanel value={value} index={2}>
                  Standard Availability
                </TabPanel>
                <TabPanel value={value} index={3}>
                  Custom Availability
                </TabPanel>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

export default PractitionerEdit;

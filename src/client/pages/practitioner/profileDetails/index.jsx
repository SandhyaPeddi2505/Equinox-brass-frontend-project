import {
  Autocomplete,
  Avatar,
  Badge,
  Box,
  Button,
  Chip,
  Grid,
  Link,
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

import { ArrowForwardIosOutlined } from "@mui/icons-material";
import PractitionerServices from "./services";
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

  const searchItems = {
    paddingLeft: "0",
    paddingRight: "0",
    marginLeft: "20px",
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    width: "300px"
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Box
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              boxSizing: "border-box",
              height: "103px",
              border: "1px solid",
              borderRadius: "8px",
              marginBottom: "15px"
            }}
          >
            <Box sx={{ display: "flex", gap: "0.5rem", marginLeft: "20px" }}>
              <List>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ width: "60px", height: "55px", marginRight: "10px" }}></Avatar>
                  </ListItemAvatar>
                  <Box>
                    <Typography sx={{ fontWeight: "700", marginBottom: "4px" }}>Alley D'Souza</Typography>
                    <Typography sx={{ fontWeight: "400" }}>Employee ID - 01 3763</Typography>
                  </Box>
                </ListItem>
              </List>
              <ArrowForwardIosOutlined sx={{ marginTop: "30px", marginRight: "30px" }} />
            </Box>
          </Box>

          <Paper
            variant="outlined"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              height: "100%",
              maxHeight: "639px",
              overflowY: "auto"
            }}
          >
            <List>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  marginTop: "15px",
                  marginRight: "20px",
                  marginLeft: "20px"
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: (theme) => theme.palette.header.contrastText,
                    fontWeight: "bold",
                    paddingLeft: "12px"
                  }}
                >
                  Locations
                </Typography>
                <Typography sx={{ marginRight: "12px" }}>3</Typography>
              </Box>
              <Autocomplete
                freeSolo
                id="free-solo-2-demo"
                sx={{
                  marginLeft: "auto",
                  maxWidth: { lg: "290px", md: "50px", sm: "50px" },
                  marginRight: "auto",
                  marginTop: "12px"
                }}
                disableClearable
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Search Locations"
                    InputProps={{
                      ...params.InputProps,
                      type: "search"
                    }}
                  />
                )}
              />
            </List>

            <List>
              <ListItem sx={searchItems}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.background.paper,
                      cursor: "pointer"
                    }
                  }}
                >
                  Dallas Market Place
                </ListItemButton>
              </ListItem>

              <ListItem sx={searchItems}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.background.paper,
                      cursor: "pointer"
                    }
                  }}
                >
                  Princeton
                </ListItemButton>
              </ListItem>

              <ListItem sx={searchItems}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.background.paper,
                      cursor: "pointer"
                    }
                  }}
                >
                  Highland Park Dallas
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
                    <Tab label="Services" {...a11yProps(0)} />
                    <Tab label="Standard Availability" {...a11yProps(1)} />
                    <Tab label="Custom Availability" {...a11yProps(2)} />
                  </Tabs>
                </Box>

                <TabPanel value={value} index={0}>
                  <PractitionerServices />
                </TabPanel>
                <TabPanel value={value} index={1}>
                  Standard Availability
                </TabPanel>
                <TabPanel value={value} index={2}>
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

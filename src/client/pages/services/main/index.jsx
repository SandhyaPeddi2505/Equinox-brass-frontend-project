import React, { useState, lazy } from "react";
import PropTypes from "prop-types";
import {
  Autocomplete,
  Box,
  Chip,
  Grid,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemButton,
  Typography,
  TextField,
  Tabs,
  Paper,
  Tab,
  Button,
  Badge
} from "@mui/material";
import AddOns from "./AddOns";
import ComplimentaryService from "./ComplimentaryService";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/Edit";
// const AddServiceDialog = lazy(() => import("@pages/services/dialog/addNewService"));

const Table = lazy(() => import("@pages/services/table"));
function TabPanel(props) {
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
}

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

const services = () => {
  const [value, setValue] = React.useState(0);
  const [isOpen, setOpen] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const onEditClickHandler = () => {
    setOpen(true);
  };

  return (
    <>
      <Box sx={{ display: "flex" }}>
        <Box sx={{ width: "208px", marginRight: "24px" }}>
          <Paper
            variant="outlined"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              height: "100%",
              maxHeight: "638px",
              overflowY: "auto"
            }}
          >
            <List>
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
                    paddingLeft: "12px"
                  }}
                >
                  Service Group
                </Typography>
                <Link
                  variant="body1"
                  href="#"
                  sx={{ color: (theme) => theme.palette.button.main, marginRight: "12px" }}
                >
                  <Badge badgeContent={4} color="primary" />
                </Link>
              </Box>
              <Autocomplete
                freeSolo
                id="free-solo-2-demo"
                sx={{
                  marginLeft: "auto",
                  maxWidth: { lg: "158px", md: "50px", sm: "50px" },
                  marginRight: "auto",
                  marginTop: "12px"
                }}
                disableClearable
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Search Groups"
                    InputProps={{
                      ...params.InputProps,
                      type: "search"
                    }}
                  />
                )}
              />
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Bodywork
                </ListItemButton>
              </ListItem>
              <ListItem sx={{ justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Skincare
                </ListItemButton>
              </ListItem>
              <ListItem sx={{ justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Specialities
                </ListItemButton>
              </ListItem>
              <ListItem sx={{ justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>

            <List>
              <ListItem disablePadding>
                <ListItemButton disablePadding>
                  <Button
                    type="submit"
                    sx={{
                      borderColor: (theme) => theme.palette.button.main,
                      borderRadius: "4px",
                      border: 1,
                      bgcolor: (theme) => theme.palette.button.contrastText,
                      color: (theme) => theme.palette.button.main,
                      borderWidth: "1px",
                      width: "100%"
                    }}
                  >
                    Add Service Group
                  </Button>
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Box>
        <Box sx={{ width: "276px", marginRight: "24px" }}>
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
                  borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                  paddingBottom: "12px"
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
                  Services
                </Typography>
                <Link
                  variant="body1"
                  href="#"
                  sx={{ color: (theme) => theme.palette.button.main, marginRight: "12px" }}
                >
                  <Badge badgeContent={4} color="primary" />
                </Link>
              </Box>
              <Autocomplete
                freeSolo
                id="free-solo-2-demo"
                sx={{
                  marginLeft: "auto",
                  maxWidth: { lg: "230px", md: "50px", sm: "50px" },
                  marginRight: "auto",
                  marginTop: "12px"
                }}
                disableClearable
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Search Services"
                    InputProps={{
                      ...params.InputProps,
                      type: "search"
                    }}
                  />
                )}
              />
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                bgcolor: (theme) => theme.palette.background.paper,
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Body Scrub
                </ListItemButton>
              </ListItem>
            </List>

            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Chiro Massage
                </ListItemButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Facials
                </ListItemButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Rocktape
                </ListItemButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Sports club massage
                </ListItemButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around",
                borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton
                  disablePadding
                  disableRipple
                  disableFocusRipple
                  sx={{
                    "&:hover": {
                      bgcolor: "transparent",
                      cursor: "pointer"
                    }
                  }}
                >
                  Waxing specialists
                </ListItemButton>
              </ListItem>
            </List>

            <List>
              <ListItem>
                <ListItemButton disablePadding>
                  <Button
                    type="submit"
                    onClick={onEditClickHandler}
                    sx={{
                      borderColor: (theme) => theme.palette.button.main,
                      borderRadius: "4px",
                      border: 1,
                      bgcolor: (theme) => theme.palette.button.contrastText,
                      color: (theme) => theme.palette.button.main,
                      borderWidth: "1px",
                      width: "100%"
                    }}
                  >
                    Add new Service
                  </Button>
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Box>
        <Box sx={{ width: "600px" }}>
          <Paper
            variant="outlined"
            sx={{
              padding: "24px",
              height: "100%",
              maxHeight: "639px",
              overflowY: "auto",
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ fontWeight: "bold" }}>
                Body Scrub
                <Chip label="Regular" sx={{ ml: 1 }} />
              </Typography>
            </Box>
            <Typography sx={{ marginBottom: "48px", fontSize: "12px" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            </Typography>
            <Box sx={{ width: "100%" }}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                  <Tab label="Profile" {...a11yProps(0)} />
                  <Tab label="Location Default" {...a11yProps(1)} />
                  <Tab label="Add ons" {...a11yProps(2)} />
                  <Tab label="Complimentary Service" {...a11yProps(3)} />
                </Tabs>
              </Box>
              <TabPanel value={value} index={0}>
                <Grid container spacing={2}>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Service Group Name</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>
                      Body Treatment
                    </Typography>
                  </Grid>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Service Type</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>Regular</Typography>
                  </Grid>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Base Price</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>$200.00</Typography>
                  </Grid>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Service Code</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>sr9349</Typography>
                  </Grid>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Pricing by Location</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>Yes</Typography>
                  </Grid>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Duration</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>50 Min</Typography>
                  </Grid>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Preparation Time</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>15 min</Typography>
                  </Grid>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Clean-up Time</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>15 min</Typography>
                  </Grid>
                  <Grid item lg={12}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Instructions</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                      labore
                    </Typography>
                  </Grid>
                </Grid>
              </TabPanel>
              <TabPanel value={value} index={1}>
                <Table />
              </TabPanel>
              <TabPanel value={value} index={2}>
                <AddOns />
              </TabPanel>
              <TabPanel value={value} index={3}>
                <ComplimentaryService />
              </TabPanel>
            </Box>
          </Paper>
        </Box>
      </Box>
      {/* <AddServiceDialog isOpen={isOpen} /> */}
    </>
  );
};

export default services;

import * as React from "react";
import {
  Autocomplete,
  Button,
  Dialog,
  Divider,
  Box,
  Tab,
  Tabs,
  DialogActions,
  DialogContent,
  Typography,
  List,
  ListItem,
  ListItemButton,
  TextField,
  Link
} from "@mui/material";
// import SwipeableViews from "react-swipeable-views";
import TabContext from "@mui/lab/TabContext";
import PropTypes from "prop-types";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { useForm, Controller } from "react-hook-form";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { useDispatch } from "react-redux";
import { createUser, getUsers } from "@redux/slices/users";
import { genders, REGEX, errorMessage, successMessage } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";

const TabPanelAvailability = (props) => {
  const { children, value, index, ...other } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </Box>
  );
};

TabPanelAvailability.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired
};

function a11yyProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`
  };
}
const timeSlots = Array.from(new Array(24 * 2)).map(
  (_, index) => `${index < 20 ? "0" : ""}${Math.floor(index / 2)}:${index % 2 === 0 ? "00" : "30"}`
);
export default function AddNewUserDialog(props) {
  const theme = useTheme();
  const [value, setValue] = React.useState("1");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm();
  const handleDelete = () => {};

  const handleClose = () => {
    reset();
    props.close();
  };

  const onSubmit = (data) => {
    const payload = {
      applicationId: 1,
      email: data.email,
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      mobileNo: data.mobileNo,
      gender: data.gender
    };
    dispatch(createUser(payload))
      .unwrap()
      .then((response) => {
        props.getUsersList();
        reset();
        props.close();
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userCreated,
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        reset();
        props.onClose();
      });
  };

  const onError = (data) => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <DialogTitle
          id="responsive-dialog-title"
          sx={{
            backgroundColor: (theme) => theme.palette.primary.contrastText
          }}
        >
          <Typography variant="h6">Add Availability</Typography>
        </DialogTitle>
        <Divider sx={{ ml: 2, mr: 2 }}></Divider>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            {/* <TabContext value={value}>
              <Box
                sx={{
                  width: "100%",
                  backgroundColor:
                    "linear-gradient(0deg, rgba(243, 241, 252, 0.47), rgba(243, 241, 252, 0.47)), #FFFFFF",
                  borderRadius: "8px",
                  padding: "18px 32px"
                }}
              >
                <TabList onChange={handleChange} centered aria-label="lab API tabs example">
                  <Tab label="Repeat on" {...a11yProps(0)} />
                  <Tab label="Repeat work week" {...a11yProps(1)} />
                  <Tab label="Repeat Daily" {...a11yProps(2)} />
                </TabList>
              </Box>
            </TabContext> */}
            <TabContext
              centered
              value={value}
              onChange={handleChange}
              indicatorColor="secondary"
              textColor="inherit"
              variant="fullWidth"
              aria-label="full width tabs example"
              sx={{
                width: "100%",
                backgroundColor: "linear-gradient(0deg, rgba(243, 241, 252, 0.47), rgba(243, 241, 252, 0.47)), #FFFFFF",
                borderRadius: "8px",
                padding: "18px 32px"
              }}
            >
              <Tab label="Repeat on" {...a11yyProps(0)} onClick={demo} />
              <Tab label="Repeat work week" {...a11yyProps(1)} />
              <Tab label="Repeat Daily" {...a11yyProps(2)} />
            </TabContext>
            <TabPanelAvailability value={value} index={0} dir={theme.direction}>
              <Box sx={{ display: "flex", justifyContent: "space-evenly" }}>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    borderRadius: "50%"
                  }}
                >
                  S
                </Button>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    borderRadius: "50%"
                  }}
                >
                  M
                </Button>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    borderRadius: "50%"
                  }}
                >
                  T
                </Button>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    borderRadius: "50%"
                  }}
                >
                  W
                </Button>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    borderRadius: "50%"
                  }}
                >
                  T
                </Button>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    borderRadius: "50%"
                  }}
                >
                  F
                </Button>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    borderRadius: "50%"
                  }}
                >
                  S
                </Button>
              </Box>
            </TabPanelAvailability>
            <TabPanelAvailability value={value} index={1} dir={theme.direction}>
              Item Two
            </TabPanelAvailability>
            <TabPanelAvailability value={value} index={2} dir={theme.direction}>
              Item Three
            </TabPanelAvailability>

            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
              <Autocomplete
                id="disabled-options-demo"
                options={timeSlots}
                getOptionDisabled={(option) => option === timeSlots[0] || option === timeSlots[2]}
                sx={{ width: 180, marginRight: "12px" }}
                renderInput={(params) => <TextField {...params} label="Start Time" />}
              />
              <Autocomplete
                id="disabled-options-demo"
                options={timeSlots}
                getOptionDisabled={(option) => option === timeSlots[0] || option === timeSlots[2]}
                sx={{ width: 180 }}
                renderInput={(params) => <TextField {...params} label="End Time" />}
              />
              <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main }}>
                Add{" "}
              </Link>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
              <Autocomplete
                id="disabled-options-demo"
                options={timeSlots}
                getOptionDisabled={(option) => option === timeSlots[0] || option === timeSlots[2]}
                sx={{ width: 180, marginRight: "12px" }}
                renderInput={(params) => <TextField {...params} label="Start Time" />}
              />
              <Autocomplete
                id="disabled-options-demo"
                options={timeSlots}
                getOptionDisabled={(option) => option === timeSlots[0] || option === timeSlots[2]}
                sx={{ width: 180 }}
                renderInput={(params) => <TextField {...params} label="End Time" />}
              />
              <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main }}>
                Add{" "}
              </Link>
            </Box>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              autoFocus
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText
              }}
              type="submit"
            >
              Proceed
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </div>
  );
}

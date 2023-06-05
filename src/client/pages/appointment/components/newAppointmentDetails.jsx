import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Autocomplete, Typography, TextField, Box, Grid, Divider, Tab, Tabs, Link } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import TabContext from "@mui/lab/TabContext";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { appointmentHistoryList } from "@redux/slices/client/clientHistory.slice";
import AppointmentStyles from "../AppointmentStyleConstants";
import dialogUserImg from "@assets/images/user-img.png";
import memberIdIcon from "@assets/images/svg/member-id-icon.svg";
import clientTypeIcon from "@assets/images/svg/client-type-icon.svg";
import visaIcon from "@assets/images/svg/visa.svg";
import AppointmentHistoryTable from "@pages/client/components/clientHistory/appointmentHistory/appointmentHistoryTable.jsx";
import { useParams } from "react-router-dom";
const NewAppointmentDetails = ({
  locations,
  setFormSelected,
  formSelected,
  setLoading,
  formEditMode,
  preferredLocationID
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const [preferredLocationName, setPreferredLocationName] = useState("");
  const { clientId } = useParams();
  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(appointmentHistoryList(clientId));
  }, []);

  useEffect(() => {
    if (formEditMode) {
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  return (
    <>
      <Box sx={{ margin: "60px" }}>
        <Typography sx={AppointmentStyles().preferenceDialogTitle}>New Appointment</Typography>
        <Typography sx={AppointmentStyles().selectLocDesc}>Please select or add customer to continue</Typography>
        <Autocomplete
          id="disabled-options-demo"
          freeSolo
          value={{ locationName: preferredLocationName }}
          options={locations}
          sx={{ width: 540, marginRight: "12px" }}
          getOptionLabel={(option) => option.locationName}
          // onChange={appointmentHistorySearch}
          renderOption={(props, option) => (
            <li {...props} key={option.id}>
              {option.locationName}
            </li>
          )}
          renderInput={(params) => <TextField {...params} size="small" label="Search by Name or Email" />}
        />

        <Box sx={AppointmentStyles().userHeaderBoxContent}>
          <Box>
            <img src={dialogUserImg} alt="logo-icon" style={AppointmentStyles().profileImageStyle} />
          </Box>
          <Box>
            <Typography sx={AppointmentStyles().profileTypography}>
              Allen Brewer
              <br />
              <Box sx={{ display: "flex", mt: 1 }}>
                <Typography sx={AppointmentStyles().userHeaderContent}>
                  <img src={memberIdIcon} alt="logo-icon" style={AppointmentStyles().profileDetailsImageStyle} /> Member
                  ID - <span style={{ color: "rgba(35, 36, 41, 1)" }}>01 3763</span>
                </Typography>
                <Typography sx={AppointmentStyles().userHeaderContent}>
                  <img src={clientTypeIcon} alt="logo-icon" style={AppointmentStyles().profileDetailsImageStyle} />{" "}
                  Client Type - <span style={{ color: "rgba(35, 36, 41, 1)" }}>Member</span>
                </Typography>
              </Box>
            </Typography>
          </Box>
        </Box>
        <Divider sx={{ margin: "18px 0" }} />
        <Grid container spacing={2}>
          <Grid item lg={3}>
            <Typography sx={AppointmentStyles().userHeaderContent}>Phone</Typography>
            <Typography sx={AppointmentStyles().userHeaderSubContent}>+1 716 553 1234</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={AppointmentStyles().userHeaderContent}>Email</Typography>
            <Typography sx={AppointmentStyles().userHeaderSubContent}>alien12@xyz.com</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={AppointmentStyles().userHeaderContent}>Birthday</Typography>
            <Typography sx={AppointmentStyles().userHeaderSubContent}>01/24/1998</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={AppointmentStyles().userHeaderContent}>Card details</Typography>
            <Typography sx={AppointmentStyles().userHeaderSubContent}>
              <img src={visaIcon} style={{ marginRight: "8px", verticalAlign: "sub" }} />
              XXXX XXXX XXXX 3675 <Link sx={AppointmentStyles().linkStyle}>+3</Link>
            </Typography>
          </Grid>
        </Grid>
        <TabContext value={activeTab}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs value={activeTab} onChange={handleChange}>
              <Tab label="Appointment History" value="1" />
              <Tab label="Service Packages" value="2" />
            </Tabs>
          </Box>
          <TabPanel value="1">Appointment History Table</TabPanel>
          <TabPanel value="2">Service Packages Table</TabPanel>
        </TabContext>
      </Box>
    </>
  );
};

export default NewAppointmentDetails;

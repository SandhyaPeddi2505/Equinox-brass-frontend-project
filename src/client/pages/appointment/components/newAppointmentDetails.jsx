import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, TextField, Box, Grid, Divider } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import dialogUserImg from "@assets/images/user-img.png";
import memberIdIcon from "@assets/images/svg/member-id-icon.svg";
import clientTypeIcon from "@assets/images/svg/client-type-icon.svg";
import visaIcon from "@assets/images/svg/visa.svg";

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

  const [preferredLocationName, setPreferredLocationName] = useState("");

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
          onChange={(e, v) => {
            if (v) {
              setFormSelected((prevData) => ({
                ...prevData,
                locationID: v.id,
                location: v.locationName
              }));
              setPreferredLocationName(v.locationName);
            }
          }}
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
              <img src={visaIcon} />
              XXXX XXXX XXXX 3675
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default NewAppointmentDetails;

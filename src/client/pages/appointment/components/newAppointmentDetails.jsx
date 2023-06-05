import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, TextField, Box, Button, Divider } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import dialogUserImg from "@assets/images/user-img.png";
import memberIdIcon from "@assets/images/svg/member-id-icon.svg";
import clientTypeIcon from "@assets/images/svg/client-type-icon.svg";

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
          <Divider />
        </Box>
      </Box>
    </>
  );
};

export default NewAppointmentDetails;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Autocomplete, Typography, TextField, Box } from "@mui/material";

const AddLocationPreference = ({ serviceGroup, handleClose, setLoading }) => {
  console.log("🖖 ~ file: addLocationPreference.jsx:6 ~ AddLocationPreference ~ serviceGroup:", serviceGroup);
  return (
    <>
      <Box sx={{ m: 4 }}>
        {/* <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Edit Location Preference
        </Typography> */}
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          Please select Location to continue
        </Typography>
        <Autocomplete
          id="disabled-options-demo"
          sx={{ width: 180, marginRight: "12px" }}
          renderInput={(params) => <TextField {...params} label="Search Practitioner" />}
        />
      </Box>
    </>
  );
};

export default AddLocationPreference;

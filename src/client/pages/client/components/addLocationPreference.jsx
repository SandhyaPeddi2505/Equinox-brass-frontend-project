import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Autocomplete, Typography, TextField, Box } from "@mui/material";

const AddLocationPreference = ({ locations, setFormSelected, handleClose, setLoading }) => {
  console.log("🖖 ~ file: addLocationPreference.jsx:6 ~ AddLocationPreference ~ locations:", locations);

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
          options={locations}
          sx={{ width: 540, marginRight: "12px" }}
          getOptionLabel={(option) => option.locationName}
          onChange={(e, v) => {
            setFormSelected((prevData) => ({
              ...prevData,
              locationID: v.id,
              location: v.locationName
            }));
          }}
          renderOption={(props, option) => (
            <li {...props} key={option.id}>
              {option.locationName}
            </li>
          )}
          renderInput={(params) => <TextField {...params} label="Search Locations" />}
        />
      </Box>
    </>
  );
};

export default AddLocationPreference;

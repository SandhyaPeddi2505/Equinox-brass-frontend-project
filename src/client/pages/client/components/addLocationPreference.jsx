import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Autocomplete, Typography, TextField, Box } from "@mui/material";

const AddLocationPreference = ({ locations, setFormSelected, setLoading }) => {
  console.log("🖖 ~ file: addLocationPreference.jsx:6 ~ AddLocationPreference ~ locations:", locations);

  const [locationData, setLocationData] = useState();

  useEffect(() => {
    console.log("Locations got", locations);
    setLocationData(locations);
  }, [locations]);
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
          freeSolo
          // value="1"
          value={{ locationName: "Dallas Market Place" }}
          options={locationData}
          sx={{ width: 540, marginRight: "12px" }}
          getOptionLabel={(option) => option.locationName}
          onChange={(e, v) => {
            console.log(e, v);
            if (v)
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

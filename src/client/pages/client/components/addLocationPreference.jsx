import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Autocomplete, Typography, TextField, Box } from "@mui/material";
import { find as _find } from "lodash";

const AddLocationPreference = ({ locations, setFormSelected, setLoading, formEditMode, preferredLocationID }) => {
  console.log(
    "🖖 ~ file: addLocationPreference.jsx:6 ~ AddLocationPreference ~ locations:",
    locations,
    preferredLocationID,
    formEditMode
  );

  // const [locationData, setLocationData] = useState();
  const [preferredLocationName, setPreferredLocationName] = useState("");

  // useEffect(() => {
  //   console.log("Locations got", locations);
  //   setLocationData(locations);
  // }, [locations]);

  useEffect(() => {
    if (formEditMode) {
      const locationObj = _find(locations, { id: preferredLocationID });
      console.log("Locations got", locationObj, locations, preferredLocationID);
      setPreferredLocationName(locationObj ? locationObj.locationName : "");
    }
  }, [locations, preferredLocationID]);

  return (
    <>
      <Box sx={{ m: 4 }}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          select Location Preference
        </Typography>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          Please select Location to continue
        </Typography>
        <Autocomplete
          id="disabled-options-demo"
          freeSolo
          // value="1"
          value={{ locationName: preferredLocationName }}
          options={locations}
          sx={{ width: 540, marginRight: "12px" }}
          getOptionLabel={(option) => option.locationName}
          onChange={(e, v) => {
            console.log(e, v);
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
          renderInput={(params) => <TextField {...params} label="Search Locations" />}
        />
      </Box>
    </>
  );
};

export default AddLocationPreference;

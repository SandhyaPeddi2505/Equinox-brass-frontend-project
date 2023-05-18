import React, { useState, useEffect } from "react";
import { Autocomplete, Typography, TextField, Box } from "@mui/material";
import { find as _find } from "lodash";

const AddLocationPreference = ({
  locations,
  setFormSelected,
  formSelected,
  setLoading,
  formEditMode,
  preferredLocationID
}) => {
  // console.log("🖖 ~ file: locationPreferenceTab.jsx:6 ~ AddLocationPreference ~ setFormSelected:", setFormSelected);
  // const [preferredLocationName, setPreferredLocationName] = useState("");

  // useEffect(() => {
  //   if (formEditMode) {
  //     const locationObj = _find(locations, { id: preferredLocationID });
  //     setPreferredLocationName(locationObj ? locationObj.locationName : "");
  //   }
  // }, [locations, preferredLocationID]);

  // useEffect(() => {
  //   console.log("changed preferredLocationName", preferredLocationName);
  // }, [preferredLocationName]);

  return (
    <>
      <Box sx={{ m: 4 }}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Select Location Preference
        </Typography>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          Please select Location to continue
        </Typography>
        <Autocomplete
          id="disabled-options-demo"
          freeSolo
          // value="1"
          value={{ locationName: formSelected.location }}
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
            }
          }}
          renderOption={(props, option) => (
            <li {...props} key={option.id}>
              {option.locationName}
            </li>
          )}
          renderInput={(params) => <TextField {...params} size="small" label="Search Locations" />}
        />
      </Box>
    </>
  );
};

export default AddLocationPreference;

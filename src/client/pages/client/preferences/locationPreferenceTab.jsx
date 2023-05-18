import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, TextField, Box } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";

const AddLocationPreference = ({
  locations,
  setFormSelected,
  formSelected,
  setLoading,
  formEditMode,
  preferredLocationID
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  console.log(
    "🖖 ~ file: locationPreferenceTab.jsx:6 ~ AddLocationPreference ~ setFormSelected:",
    preferredLocationID,
    formSelected,
    setFormSelected
  );
  const [preferredLocationName, setPreferredLocationName] = useState("");

  useEffect(() => {
    if (formEditMode) {
      // const locationObj = _find(locations, { id: preferredLocationID });
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  // useEffect(() => {
  //   console.log("changed preferredLocationName", preferredLocationName);
  // }, [preferredLocationName]);

  return (
    <>
      <Box sx={{ m: 4 }}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          {locales[language].SELECT.concat(" ", locales[language].LOCATION, " ", locales[language].PREFERENCE)}
        </Typography>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          {locales[language].SELECT_LOC_TO_CONTINUE}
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
            console.log("here", e, v);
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
          renderInput={(params) => (
            <TextField
              {...params}
              size="small"
              label={locales[language].SEARCH.concat(" ", locales[language].LOCATIONS)}
            />
          )}
        />
      </Box>
    </>
  );
};

export default AddLocationPreference;

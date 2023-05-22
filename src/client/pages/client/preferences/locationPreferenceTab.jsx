import { Autocomplete, Box, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

import { find as _find } from "lodash";
import { locales } from "@translations";
import { useSelector } from "react-redux";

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

  const [preferredLocationName, setPreferredLocationName] = useState("");

  useEffect(() => {
    if (formEditMode) {
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  return (
    <>
      <Box sx={{ m: 4 }}>
        <Typography
          sx={{
            fontWeight: "600",
            fontSize: "16px",
            color: (theme) => theme.palette.header.groupText
          }}
        >
          {locales[language].SELECT.concat(" ", locales[language].LOCATION, " ", locales[language].PREFERENCE)}
        </Typography>
        <Typography
          sx={{
            marginBottom: "50px",
            fontWeight: "400",
            fontSize: "12px",
            color: (theme) => theme.palette.secondary.grey
          }}
        >
          {locales[language].SELECT_LOC_TO_CONTINUE}
        </Typography>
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
            <li {...props} key={option.id} style={{ backgroundColor: "#FFF" }}>
              {option.locationName}
            </li>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              size="small"
              sx={{ width: "80%" }}
              label={locales[language].SEARCH.concat(" ", locales[language].LOCATIONS)}
            />
          )}
        />
      </Box>
    </>
  );
};

export default AddLocationPreference;

import { Autocomplete, Box, ListItem, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

import ClientStyles from "../ClientStyleConstants";
import { find as _find } from "lodash";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import CommonStyleConstants from "@components/CommonStyleConstants";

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
  }, [formEditMode, formSelected?.location]);

  return (
    <>
      <Box sx={{ m: 4, marginBottom: "250px", marginLeft: "40px" }}>
        <Typography sx={ClientStyles().preferenceDialogTitle}>
          {locales[language].SELECT.concat(" ", locales[language].LOCATION, " ", locales[language].PREFERENCE)}
        </Typography>
        <Typography sx={ClientStyles().selectLocDesc}>{locales[language].SELECT_LOC_TO_CONTINUE}</Typography>
        <Autocomplete
          id="disabled-options-demo"
          freeSolo
          value={{ name: preferredLocationName }}
          options={locations}
          sx={{ width: 540, marginRight: "12px" }}
          ListboxProps={ClientStyles().listBoxProps}
          getOptionLabel={(option) => option.name}
          onChange={(e, v) => {
            if (v) {
              setFormSelected((prevData) => ({
                ...prevData,
                locationID: v.id,
                location: v.name
              }));
              setPreferredLocationName(v.name);
            }
          }}
          renderOption={(props, option) => (
            <ListItem {...props} key={option.id} sx={CommonStyleConstants().selectListItem}>
              {option.name}
            </ListItem>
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

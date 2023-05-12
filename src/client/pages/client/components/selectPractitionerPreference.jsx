import { Autocomplete, Box, FormControl, Radio, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";

const SelectPractitionerPreference = ({ serviceGroup, handleClose, setLoading }) => {
  return (
    <>
      <Box sx={{ m: 4 }}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Select Practitioner Preference
        </Typography>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          Please select Practitioner Preferences to continue
        </Typography>
        <Autocomplete
          id="disabled-options-demo"
          sx={{ width: 180, marginRight: "12px" }}
          renderInput={(params) => <TextField {...params} label="Search Practitioner" />}
        />
        <FormGroup>
          <FormControlLabel control={<Checkbox />} label="Add on services" />
        </FormGroup>
        <Box sx={{ display: "flex" }}>
          <Box>
            <Typography variant="h6">Male Practitioner</Typography>
            <FormControl>
              <FormControlLabel value="end" control={<Radio />} label="Any" />
              <FormControlLabel value="end" control={<Radio />} label="Martin" />
              <FormControlLabel value="end" control={<Radio />} label="Justin" />
              <FormControlLabel value="end" control={<Radio />} label="Kim" />
              <FormControlLabel value="end" control={<Radio />} label="Shane" />
            </FormControl>
          </Box>
          <Box>
            <Typography variant="h6">Female Practitioner</Typography>
            <FormControl>
              <FormControlLabel value="end" control={<Radio />} label="Any" />
              <FormControlLabel value="end" control={<Radio />} label="Martin" />
              <FormControlLabel value="end" control={<Radio />} label="Justin" />
              <FormControlLabel value="end" control={<Radio />} label="Kim" />
              <FormControlLabel value="end" control={<Radio />} label="Shane" />
            </FormControl>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SelectPractitionerPreference;

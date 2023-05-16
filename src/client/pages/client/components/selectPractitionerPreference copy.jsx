import { Autocomplete, Box, FormControl, Radio, TextField, Typography, RadioGroup } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";

const SelectPractitionerPreference = ({ groupwisePractitioners, handleClose, setLoading }) => {
  console.log("🖖 ~ file: SelectPractitionerPreference ~ groupwisePractitioners:", groupwisePractitioners);

  const [selectedGroup, setSelectedGroup] = useState([]);

  useEffect(() => {
    setSelectedGroup(groupwisePractitioners && groupwisePractitioners[0]);
  }, [groupwisePractitioners]);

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
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="malePract"
                onChange={(e, v) => {
                  console.log("raio", e, v);
                  // get current group id, and set it to prop function
                }}
              >
                <FormControlLabel value="Any M" control={<Radio />} label="Any" />
                {selectedGroup &&
                  selectedGroup.practitioners?.map((pract) => {
                    return (
                      pract.gender === "male" && (
                        <FormControlLabel key={pract.id} value={pract.name} control={<Radio />} label={pract.name} />
                      )
                    );
                  })}
              </RadioGroup>
            </FormControl>
          </Box>
          <Box>
            <Typography variant="h6">Female Practitioner</Typography>
            <FormControl>
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="femalePract"
                onChange={(e, v) => {
                  console.log("raio", e, v);
                  // get current group id, and set it to prop function
                }}
              >
                <FormControlLabel value="Any F" control={<Radio />} label="Any" />
                {selectedGroup &&
                  selectedGroup.practitioners?.map((pract) => {
                    return (
                      pract.gender === "female" && (
                        <FormControlLabel key={pract.id} value={pract.name} control={<Radio />} label={pract.name} />
                      )
                    );
                  })}
              </RadioGroup>
            </FormControl>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SelectPractitionerPreference;

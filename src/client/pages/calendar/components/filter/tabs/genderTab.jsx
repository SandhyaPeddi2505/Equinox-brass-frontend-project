import { Box, Checkbox, FormControlLabel, FormGroup, Grid } from "@mui/material";

import FilterStyles from "../filterStyleConstant";
import { GENDERS } from "@config/app-config";
import React from "react";
import { useSelector } from "react-redux";

const GenderTab = (props) => {
  const { genderPref, setGenderPref } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const handleCheckboxChange = (event, id) => {
    const isChecked = event.target.checked;
    setGenderPref((prevSelectedIds) => {
      if (isChecked) {
        return [...prevSelectedIds, id];
      } else {
        return prevSelectedIds.filter((genderPref) => genderPref !== id);
      }
    });
  };
  return (
    <Grid container spacing={4}>
      <Grid item lg={12} md={12}>
        <Box sx={FilterStyles().boxContentStyle}>
          <Box sx={FilterStyles().genderIconClose}>
            <FormGroup>
              {GENDERS?.map(({ id, name }) => (
                <FormControlLabel
                  sx={FilterStyles().checkBoxText}
                  key={id}
                  control={
                    <Checkbox
                      disableRipple
                      disableElevation
                      sx={FilterStyles().checkBoxStyle}
                      checked={genderPref.includes(id)}
                      onChange={(event) => handleCheckboxChange(event, id)}
                    />
                  }
                  label={name?.replaceAll("-", " ")}
                />
              ))}
            </FormGroup>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};
export default GenderTab;

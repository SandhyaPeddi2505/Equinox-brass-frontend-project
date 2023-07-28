import React from "react";
import { Grid, Box, Typography, Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import FilterStyles from "../filterStyleConstant";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { GENDERS } from "@config/app-config";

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
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={FilterStyles().boxContentStyle}>
            <Box sx={FilterStyles().boxContentChildStyle}>
              <Typography sx={FilterStyles().profileTypography}>{locales[language].GENDER}</Typography>
              <Typography variant="caption" sx={FilterStyles().profileDesc}>
                {locales[language].GENDER_CAPTION}
              </Typography>
            </Box>
            <Box sx={FilterStyles().customerIdContainer}>
              <FormGroup>
                {GENDERS?.map(({ id, name }) => (
                  <FormControlLabel
                    sx={FilterStyles().checkBoxText}
                    key={id}
                    control={
                      <Checkbox
                        sx={FilterStyles().checkBoxStyle}
                        checked={genderPref.includes(id)}
                        onChange={(event) => handleCheckboxChange(event, id)}
                      />
                    }
                    label={name}
                  />
                ))}
              </FormGroup>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default GenderTab;

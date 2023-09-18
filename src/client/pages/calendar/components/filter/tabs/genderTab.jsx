import { Box, Checkbox, FormControlLabel, FormGroup, Grid, IconButton, Typography } from "@mui/material";

import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Close } from "@mui/icons-material";
import FilterStyles from "../filterStyleConstant";
import { GENDERS } from "@config/app-config";
import React from "react";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const GenderTab = (props) => {
  const { genderPref, setGenderPref, handleClose } = props;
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
              <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
                <Box>
                  <Typography sx={FilterStyles().profileTypography}>{locales[language].GENDER}</Typography>
                  <Typography variant="caption" sx={FilterStyles().profileDesc}>
                    {locales[language].GENDER_CAPTION}
                  </Typography>
                </Box>
                <IconButton
                  aria-label="close"
                  color="inherit"
                  onClick={handleClose}
                  sx={FilterStyles().genderIconClose}
                >
                  <Close sx={AppointmentStyles().appointmentClose} />
                </IconButton>
              </Box>
            </Box>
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
    </>
  );
};
export default GenderTab;

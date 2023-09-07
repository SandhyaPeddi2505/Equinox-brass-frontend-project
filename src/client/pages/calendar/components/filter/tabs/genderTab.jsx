import React from "react";
import { Grid, Box, Typography, Checkbox, FormControlLabel, FormGroup, IconButton } from "@mui/material";
import FilterStyles from "../filterStyleConstant";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { GENDERS } from "@config/app-config";
import { Close } from "@mui/icons-material";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";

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

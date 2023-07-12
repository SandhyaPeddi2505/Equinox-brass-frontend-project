import React from "react";
import { Grid, Box, Typography, Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";

const GenderTab = (props) => {
  const { genderPref, setGenderPref } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const gender = [
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Non Binary" }
  ];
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
          <Box sx={CalendarStyles().boxContentStyle}>
            <Box sx={CalendarStyles().boxContentChildStyle}>
              <Typography sx={CalendarStyles().profileTypography}>{locales[language].GENDER}</Typography>
              <Typography variant="caption">{locales[language].GENDER_CAPTION}</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}>
              <FormGroup>
                {gender.map(({ id, name }) => (
                  <FormControlLabel
                    key={id}
                    control={
                      <Checkbox
                        sx={CalendarStyles().checkboxStyle}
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

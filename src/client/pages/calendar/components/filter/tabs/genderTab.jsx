import React from "react";
import { Grid, Box, Typography, Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";

const GenderTab = (props) => {
  const { genderPref, setGenderPref } = props;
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
          <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
            <Box sx={{ display: "block" }}>
              <Typography sx={CalendarStyles().profileTypography}>Gender</Typography>
              <Typography variant="caption">Please select gender to filter scheduler</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}>
              <FormGroup>
                {gender.map(({ id, name }) => (
                  <FormControlLabel
                    key={id}
                    control={
                      <Checkbox
                        sx={{
                          borderRadius: 0,
                          color: "#E4E4E4",
                          "&.Mui-checked": { color: "#8C71DF" }
                        }}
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

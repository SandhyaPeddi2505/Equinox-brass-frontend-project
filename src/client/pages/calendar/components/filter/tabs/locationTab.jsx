import React from "react";
import { Grid, Box, Typography, Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import FilterStyles from "../filterStyleConstant";
import { useSelector } from "react-redux";
import { locales } from "@translations";

const LocationTab = (props) => {
  const { locations, setLocations } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const locationData = [
    { id: 1, name: "Bangalore" },
    { id: 2, name: "Hyderabad" },
    { id: 3, name: "Vizag" }
  ];

  const handleCheckboxChange = (event, id) => {
    const isChecked = event.target.checked;
    setLocations((prevSelectedIds) => {
      if (isChecked) {
        return [...prevSelectedIds, id];
      } else {
        return prevSelectedIds.filter((location) => location !== id);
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
              <Typography variant="caption">{locales[language].GENDER_CAPTION}</Typography>
            </Box>
            <Box sx={FilterStyles().customerIdContainer}>
              <FormGroup>
                {locationData.map(({ id, name }) => (
                  <FormControlLabel
                    key={id}
                    control={
                      <Checkbox
                        sx={FilterStyles().checkBoxStyle}
                        checked={locations.includes(id)}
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
export default LocationTab;

import { Box, Checkbox, FormControlLabel, FormGroup, Grid, Typography, Button } from "@mui/material";

import React from "react";

const ComplimentaryService = () => {
  const {editState, setEditState}= useState(false);

  const checkBoxLabel = {
    fontWeight: "400",
    alignItems: "center",
    size: "12px",
    lineHeight: "16px",
    position: "absolute",
    marginLeft: "23px",
    marginTop: "59px",
    textEdge: "cap"
  };
  
  const handleChange = () =>{
    setEditState(true)
  }

  return (
    <>
      <Box>
        <Grid container spacing={3}>
          <Grid item lg={6}>
            <FormControl>
              <FormLabel sx={ServiceStyles().checkBoxRadioListTitle}>Special Moments</FormLabel>
              <RadioGroup name="Special-Moments">
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="The ultimate"
                  control={<Radio />}
                  label="The ultimate"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Diamond and Gold Royal"
                  control={<Radio />}
                  label="Diamond and Gold Royal"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Diamond and Gold Royal 2"
                  control={<Radio />}
                  label="Diamond and Gold Royal"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Chardonnay Grapes Luxury"
                  control={<Radio />}
                  label="Chardonnay Grapes Luxury"
                />
                <FormControlLabel value="Love is..." control={<Radio />} label="Love is..." />
              </RadioGroup>
            </FormControl>
          </Grid>

          <Grid item lg={6}>
            <FormControl>
              <FormLabel sx={ServiceStyles().checkBoxRadioListTitle}>Enhancements</FormLabel>
              <RadioGroup name="Enhancements">
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="ADD ON Oxygen Therapy"
                  control={<Radio />}
                  label="ADD ON Oxygen Therapy"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="ADD ON Collagen Biomatrix Mask"
                  control={<Radio />}
                  label="ADD ON Collagen Biomatrix Mask"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="ADD ON Concentrated Ampoule"
                  control={<Radio />}
                  label="ADD ON Concentrated Ampoule"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="ADD ON Extraction"
                  control={<Radio />}
                  label="ADD ON Extraction"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Salt Scrub"
                  control={<Radio />}
                  label="Salt Scrub"
                />
              </RadioGroup>
            </FormControl>
          </Grid>
        </Grid>

        <br />
        <br />
        <Grid container spacing={3}>
          <Grid item lg={6}>
            <FormControl>
              <FormLabel sx={ServiceStyles().checkBoxRadioListTitle}>Wellbeing Treatments</FormLabel>
              <RadioGroup name="Wellbeing Treatments">
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Immune Boost"
                  control={<Radio />}
                  label="Immune Boost"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Sleep"
                  control={<Radio />}
                  label="Sleep"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Music healing"
                  control={<Radio />}
                  label="Music healing"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Energise"
                  control={<Radio />}
                  label="Energise"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Happiness"
                  control={<Radio />}
                  label="Happiness"
                />
              </RadioGroup>
            </FormControl>
          </Grid>

          <Grid item lg={6}>
            <FormControl>
              <FormLabel sx={ServiceStyles().checkBoxRadioListTitle}>Wellbeing Treatments</FormLabel>
              <RadioGroup name="Wellbeing Treatments">
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Immune Boost"
                  control={<Radio />}
                  label="Immune Boost"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Sleep"
                  control={<Radio />}
                  label="Sleep"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Music healing"
                  control={<Radio />}
                  label="Music healing"
                />
                <FormControlLabel
                  sx={ServiceStyles().checkBoxRadioLabel}
                  value="Energise"
                  control={<Radio />}
                  label="Energise"
                />
              </RadioGroup>
            </FormControl>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ComplimentaryService;

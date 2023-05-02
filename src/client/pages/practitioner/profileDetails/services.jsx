import { Box, Checkbox, FormControlLabel, FormGroup, Grid, TextField, Typography } from "@mui/material";

import React from "react";
import { styleData } from "../practitionerStyles";

const PractitionerServices = () => {
  return (
    <>
      <TextField
        id="outlined-basic"
        variant="outlined"
        placeholder="Search Locations"
        sx={{ alignContent: "center", marginRight: "50px", width: "35%", marginBottom: "25px" }}
      />
      <Box>
        <Grid container spacing={3} sx={{ marginBottom: "25px" }}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={styleData.checkBoxListTitle}>Bodywork</Typography>
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="The ultimate" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Diamond and Gold Royal" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Golden Opulence Ritual" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Chardonnay Grapes Luxury" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Love is..." />
            </FormGroup>
          </Grid>

          <Grid item={6}>
            <FormGroup>
              <Typography sx={styleData.checkBoxListTitle}>Skincare</Typography>
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="ADD ON Oxygen Therapy" />
              <FormControlLabel
                sx={styleData.checkBoxLabel}
                control={<Checkbox />}
                label="ADD ON Collagen Biomatrix Mask"
              />
              <FormControlLabel
                sx={styleData.checkBoxLabel}
                control={<Checkbox />}
                label="ADD ON Concentrated Ampoule"
              />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="ADD ON Extraction" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Salt Scrub" />
            </FormGroup>
          </Grid>
        </Grid>

        <Grid container spacing={12.5}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={styleData.checkBoxListTitle}>Wellbeing Treatments</Typography>

              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Immune Boost" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Sleep" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Music healing" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Energise" />
              <FormControlLabel sx={styleData.checkBoxLabel} control={<Checkbox />} label="Happiness" />
            </FormGroup>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PractitionerServices;

import { Box, Checkbox, FormControlLabel, FormGroup, Grid, Typography } from "@mui/material";

import React from "react";

const AddOns = () => {
  const checkBoxLabel = {
    fontWeight: "400",
    alignItems: "center",
    size: "12px",
    lineHeight: "16px",
    marginTop: "5px",
    textEdge: "cap"
  };
  const checkBoxListTitle = {
    fontWeight: "700",
    alignItems: "center",
    size: "13px",
    lineHeight: "16px"
  };
  return (
    <>
      <Box>
        <Grid container spacing={3}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={checkBoxListTitle}>Special Moments</Typography>
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="The ultimate" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Diamond and Gold Royal" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Golden Opulence Ritual" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Chardonnay Grapes Luxury" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Love is..." />
            </FormGroup>
          </Grid>

          <Grid item={6}>
            <FormGroup>
              <Typography sx={checkBoxListTitle}>Enhancements</Typography>
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="ADD ON Oxygen Therapy" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="ADD ON Collagen Biomatrix Mask" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="ADD ON Concentrated Ampoule" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="ADD ON Extraction" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Salt Scrub" />
            </FormGroup>
          </Grid>
        </Grid>
        <br /> <br />
        <Grid container spacing={12.5}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={checkBoxListTitle}>Wellbeing Treatments</Typography>
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Immune Boost" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Sleep" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Music healing" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Energise" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Happiness" />
            </FormGroup>
          </Grid>

          <Grid item={6}>
            <FormGroup>
              <Typography sx={checkBoxListTitle}>Special Occasions</Typography>
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Couple's Suite Reservation" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Couple's Suite Private Jacuzzi" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Birthday Setup" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Private Jacuzzi" />
              <FormControlLabel sx={checkBoxLabel} control={<Checkbox />} label="Per treatment" />
            </FormGroup>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddOns;

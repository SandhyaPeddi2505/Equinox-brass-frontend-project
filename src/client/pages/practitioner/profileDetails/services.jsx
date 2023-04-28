import { Box, Checkbox, FormControlLabel, FormGroup, Grid, TextField, Typography } from "@mui/material";

import React from "react";

const PractitionerServices = () => {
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
              <Typography sx={{ fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" }}>
                Special Moments
              </Typography>
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="The ultimate" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Diamond and Gold Royal" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Golden Opulence Ritual" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Chardonnay Grapes Luxury" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Love is..." />
            </FormGroup>
          </Grid>

          <Grid item={6}>
            <FormGroup>
              <Typography sx={{ fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" }}>
                Enhancements
              </Typography>

              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="ADD ON Oxygen Therapy" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="ADD ON Collagen Biomatrix Mask" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="ADD ON Concentrated Ampoule" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="ADD ON Extraction" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Salt Scrub" />
            </FormGroup>
          </Grid>
        </Grid>

        <Grid container spacing={12.5}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={{ fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" }}>
                Wellbeing Treatments
              </Typography>

              <FormControlLabel
                sx={{ fontWeight: "400", alignItems: "center" }}
                control={<Checkbox />}
                label="Immune Boost"
              />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Sleep" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Music healing" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Energise" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Happiness" />
            </FormGroup>
          </Grid>

          <Grid item={6}>
            <FormGroup>
              <Typography sx={{ fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" }}>
                Special Occasions
              </Typography>

              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Couple's Suite Reservation" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Couple's Suite Private Jacuzzi" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Birthday Setup" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Private Jacuzzi" />
              <FormControlLabel sx={{ checkBoxLabel }} control={<Checkbox />} label="Per treatment" />
            </FormGroup>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PractitionerServices;

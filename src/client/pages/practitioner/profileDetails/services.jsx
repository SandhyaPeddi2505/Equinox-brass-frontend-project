import { Box, Checkbox, FormControlLabel, FormGroup, Grid, InputAdornment, TextField, Typography } from "@mui/material";

import React from "react";
import { Search } from "@mui/icons-material";
import { styleData } from "../practitionerStyles";

const PractitionerServices = () => {
  return (
    <>
      <TextField
        size="small"
        sx={{ mt: 1, mb: 3, width: "250px," }}
        label="Search Services"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end" sx={{ size: "2px" }}>
              <Search />
            </InputAdornment>
          )
        }}
      />
      <Box>
        <Grid container spacing={6} sx={{ marginBottom: "25px" }}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={styleData.checkBoxListTitle}>Bodywork</Typography>
              <FormControlLabel
                sx={styleData.checkBoxLabel}
                control={<Checkbox defaultChecked />}
                label="The ultimate"
              />
              <FormControlLabel
                sx={styleData.checkBoxLabel}
                control={<Checkbox defaultChecked />}
                label="Diamond and Gold Royal"
              />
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

import { Box, Checkbox, FormControlLabel, FormGroup, Grid, Typography } from "@mui/material";

import React from "react";
import ServiceStyles from "../ServicesStyleConstants";

const AddOns = () => {
  return (
    <>
      <Box>
        <Grid container spacing={3}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={ServiceStyles().checkBoxRadioListTitle}>Special Moments</Typography>
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="The ultimate" />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="Diamond and Gold Royal"
              />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="Golden Opulence Ritual"
              />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="Chardonnay Grapes Luxury"
              />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Love is..." />
            </FormGroup>
          </Grid>

          <Grid item={6}>
            <FormGroup>
              <Typography sx={ServiceStyles().checkBoxRadioListTitle}>Enhancements</Typography>
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="ADD ON Oxygen Therapy"
              />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="ADD ON Collagen Biomatrix Mask"
              />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="ADD ON Concentrated Ampoule"
              />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="ADD ON Extraction"
              />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Salt Scrub" />
            </FormGroup>
          </Grid>
        </Grid>
        <br /> <br />
        <Grid container spacing={12.5}>
          <Grid item={6}>
            <FormGroup>
              <Typography sx={ServiceStyles().checkBoxRadioListTitle}>Wellbeing Treatments</Typography>
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Immune Boost" />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Sleep" />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Music healing" />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Energise" />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Happiness" />
            </FormGroup>
          </Grid>

          <Grid item={6}>
            <FormGroup>
              <Typography sx={ServiceStyles().checkBoxRadioListTitle}>Special Occasions</Typography>
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="Couple's Suite Reservation"
              />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="Couple's Suite Private Jacuzzi"
              />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Birthday Setup" />
              <FormControlLabel
                sx={ServiceStyles().checkBoxRadioLabel}
                control={<Checkbox />}
                label="Private Jacuzzi"
              />
              <FormControlLabel sx={ServiceStyles().checkBoxRadioLabel} control={<Checkbox />} label="Per treatment" />
            </FormGroup>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddOns;

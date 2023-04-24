import { Box, FormControl, FormControlLabel, FormLabel, Grid, Radio, RadioGroup } from "@mui/material";

import React from "react";

const ComplimentaryService = () => {
  const RadioLabel = {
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
      <Box>
        <Grid container spacing={3}>
          <Grid item lg={6}>
            <FormControl>
              <FormLabel sx={{ fontWeight: "700", alignItems: "center", color: (theme) => theme.palette.dark.main }}>
                Special Moments
              </FormLabel>
              <RadioGroup name="Special-Moments">
                <FormControlLabel sx={{ RadioLabel }} value="The ultimate" control={<Radio />} label="The ultimate" />
                <FormControlLabel
                  sx={{ RadioLabel }}
                  value="Diamond and Gold Royal"
                  control={<Radio />}
                  label="Diamond and Gold Royal"
                />
                <FormControlLabel
                  sx={{ RadioLabel }}
                  value="Diamond and Gold Royal 2"
                  control={<Radio />}
                  label="Diamond and Gold Royal"
                />
                <FormControlLabel
                  sx={{ RadioLabel }}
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
              <FormLabel sx={{ fontWeight: "700", alignItems: "center", color: (theme) => theme.palette.dark.main }}>
                Enhancements
              </FormLabel>
              <RadioGroup name="Enhancements">
                <FormControlLabel
                  sx={{ RadioLabel }}
                  value="ADD ON Oxygen Therapy"
                  control={<Radio />}
                  label="ADD ON Oxygen Therapy"
                />
                <FormControlLabel
                  sx={{ RadioLabel }}
                  value="ADD ON Collagen Biomatrix Mask"
                  control={<Radio />}
                  label="ADD ON Collagen Biomatrix Mask"
                />
                <FormControlLabel
                  sx={{ RadioLabel }}
                  value="ADD ON Concentrated Ampoule"
                  control={<Radio />}
                  label="ADD ON Concentrated Ampoule"
                />
                <FormControlLabel
                  sx={{ RadioLabel }}
                  value="ADD ON Extraction"
                  control={<Radio />}
                  label="ADD ON Extraction"
                />
                <FormControlLabel sx={{ RadioLabel }} value="Salt Scrub" control={<Radio />} label="Salt Scrub" />
              </RadioGroup>
            </FormControl>
          </Grid>
        </Grid>

        <br />
        <br />
        <Grid container spacing={3}>
          <Grid item lg={6}>
            <FormControl>
              <FormLabel sx={{ fontWeight: "700", alignItems: "center", color: (theme) => theme.palette.dark.main }}>
                Wellbeing Treatments
              </FormLabel>
              <RadioGroup name="Wellbeing Treatments">
                <FormControlLabel sx={{ RadioLabel }} value="Immune Boost" control={<Radio />} label="Immune Boost" />
                <FormControlLabel sx={{ RadioLabel }} value="Sleep" control={<Radio />} label="Sleep" />
                <FormControlLabel sx={{ RadioLabel }} value="Music healing" control={<Radio />} label="Music healing" />
                <FormControlLabel sx={{ RadioLabel }} value="Energise" control={<Radio />} label="Energise" />
                <FormControlLabel sx={{ RadioLabel }} value="Happiness" control={<Radio />} label="Happiness" />
              </RadioGroup>
            </FormControl>
          </Grid>

          <Grid item lg={6}>
            <FormControl>
              <FormLabel
                sx={{
                  fontWeight: "700",
                  alignItems: "center",
                  color: "black",
                  color: (theme) => theme.palette.dark.main
                }}
              >
                Wellbeing Treatments
              </FormLabel>
              <RadioGroup name="Wellbeing Treatments">
                <FormControlLabel sx={{ RadioLabel }} value="Immune Boost" control={<Radio />} label="Immune Boost" />
                <FormControlLabel sx={{ RadioLabel }} value="Sleep" control={<Radio />} label="Sleep" />
                <FormControlLabel sx={{ RadioLabel }} value="Music healing" control={<Radio />} label="Music healing" />
                <FormControlLabel sx={{ RadioLabel }} value="Energise" control={<Radio />} label="Energise" />
              </RadioGroup>
            </FormControl>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ComplimentaryService;

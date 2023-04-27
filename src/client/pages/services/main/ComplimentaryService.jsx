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
         </Grid>
      </Box>
    </>
  );
};

export default ComplimentaryService;

import React from "react";
import { Grid, Box, Button, TextField, Typography, InputAdornment, IconButton } from "@mui/material";
import ClientStyles from "../../ClientStyleConstants";
import visaIcon from "@assets/images/visa.svg";
function cardonFile() {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>Card on File</Typography>
      </Box>
      <Grid container sx={{ marginTop: "35px" }}>
        <Grid item lg={4}>
          <TextField
            id="outlined-password-input"
            label="Visa"
            type="password"
            autoComplete="current-password"
            sx={ClientStyles().visaTextField}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <img src={visaIcon} />
                </InputAdornment>
              )
            }}
          />
        </Grid>
        <Grid item lg={4}>
          <TextField
            id="outlined-password-input"
            label="Visa"
            type="password"
            autoComplete="current-password"
            sx={ClientStyles().visaTextField}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <img src={visaIcon} />
                </InputAdornment>
              )
            }}
          />
        </Grid>
        <Grid item lg={4}>
          <TextField
            id="outlined-password-input"
            label="Visa"
            type="password"
            autoComplete="current-password"
            sx={ClientStyles().visaTextField}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <img src={visaIcon} />
                </InputAdornment>
              )
            }}
          />
        </Grid>
      </Grid>
    </>
  );
}

export default cardonFile;

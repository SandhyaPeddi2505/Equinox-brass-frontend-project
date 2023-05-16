import { Box, Button, Grid, IconButton, InputAdornment, TextField, Typography } from "@mui/material";

import ClientStyles from "../../ClientStyleConstants";
import React from "react";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import visaIcon from "@assets/images/svg/visa.svg";

function cardonFile() {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>{locales[language].CARD_ON_FILE}</Typography>
      </Box>
      <Grid container sx={{ marginTop: "35px" }}>
        <Grid item lg={4}>
          <TextField
            id="outlined-password-input"
            label={locales[language].VISA}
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

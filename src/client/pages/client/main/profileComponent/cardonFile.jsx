import React from "react";
import { Grid, Box, Button, TextField, Typography, IconButton } from "@mui/material";
function cardonFile() {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "32px" }}>
        <Typography variant="h6">Card on File</Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <TextField id="outlined-password-input" label="Visa" type="password" autoComplete="current-password" />
        </Grid>
        <Grid item lg={4}>
          <TextField id="outlined-password-input" label="Visa" type="password" autoComplete="current-password" />
        </Grid>
        <Grid item lg={4}>
          <TextField id="outlined-password-input" label="Visa" type="password" autoComplete="current-password" />
        </Grid>
      </Grid>
    </>
  );
}

export default cardonFile;

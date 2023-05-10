import React from "react";
import { Grid, Box, TextField, Typography, IconButton } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ClientStyles from "../main/ClientStyleConstants";
export default function profile() {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <Typography variant="h6">Personal Details</Typography>
        <IconButton color="secondary" aria-label="edit">
          <EditOutlinedIcon />
        </IconButton>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Default Location
            </Typography>
            <Typography variant="subtitle2">Dallas Market Place</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Phone
            </Typography>
            <Typography variant="subtitle2">+1 716 553 1234</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Alternate Phone No.
            </Typography>
            <Typography variant="subtitle2">+1 716 553 2453</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Email
            </Typography>
            <Typography variant="subtitle2">alien12@xyz.com</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Alternate Email
            </Typography>
            <Typography variant="subtitle2">alleyrock25@xyz.com</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Birthdate
            </Typography>
            <Typography variant="subtitle2">06 / 28 / 1999</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Gender
            </Typography>
            <Typography variant="subtitle2">Male</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Personal Address
            </Typography>
            <Typography variant="subtitle2">2032 Richmond Avenue , Texas, 77098, United States</Typography>
          </Box>
        </Grid>
      </Grid>
      <hr></hr>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "32px" }}>
        <Typography variant="h6">Membership Data</Typography>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Membership Agreement
            </Typography>
            <Typography variant="subtitle2">Agreement 1</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Start Date
            </Typography>
            <Typography variant="subtitle2">08/20/2022</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              End Date
            </Typography>
            <Typography variant="subtitle2">08/19/2023</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Access
            </Typography>
            <Typography variant="subtitle2">Spa, PT, GF</Typography>
          </Box>
        </Grid>
      </Grid>
      <hr></hr>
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

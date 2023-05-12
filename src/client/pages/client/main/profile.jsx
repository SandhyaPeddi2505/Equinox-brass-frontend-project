import { Box, Grid, IconButton, InputAdornment, TextField, Typography } from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import React from "react";
import ServiceStyles from "../ClientStyleConstants";
import visaIcon from "@assets/images/visa.svg";

export default function profile() {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <Typography sx={ServiceStyles().profileDataTitle}>Personal Details</Typography>
        <IconButton color="secondary" aria-label="edit">
          <EditOutlinedIcon />
        </IconButton>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Default Location
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              Dallas Market Place
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Phone
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              +1 716 553 1234
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Alternate Phone No.
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              +1 716 553 2453
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Email
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              alien12@xyz.com
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Alternate Email
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              alleyrock25@xyz.com
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Birthdate
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              06 / 28 / 1999
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Gender
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              Male
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Personal Address
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              2032 Richmond Avenue , Texas, 77098, United States
            </Typography>
          </Box>
        </Grid>
      </Grid>
      <hr></hr>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px", mb: 1 }}>
        <Typography sx={ServiceStyles().profileDataTitle}>Membership Data</Typography>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Membership Agreement
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              Agreement 1
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Start Date
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              08/20/2022
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              End Date
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              08/19/2023
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ServiceStyles().profileDataLabel}>
              Access
            </Typography>
            <Typography variant="subtitle2" sx={ServiceStyles().profileData}>
              Spa, PT, GF
            </Typography>
          </Box>
        </Grid>
      </Grid>
      <hr></hr>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px" }}>
        <Typography sx={ServiceStyles().profileDataTitle}>Card on File</Typography>
      </Box>
      <Grid container sx={{ marginTop: "35px" }}>
        <Grid item lg={4}>
          <TextField
            id="outlined-password-input"
            label="Visa"
            type="password"
            autoComplete="current-password"
            sx={ServiceStyles().visaTextField}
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
            sx={ServiceStyles().visaTextField}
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
            sx={ServiceStyles().visaTextField}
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

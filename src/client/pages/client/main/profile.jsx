import React, { useEffect, useState } from "react";
import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import { Grid, Box, Button, TextField, Typography, IconButton, InputAdornment } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { useDispatch, useSelector } from "react-redux";
import MenuItem from "@mui/material/MenuItem";
import moment from "moment";
import { locales } from "@translations";

import ClientStyles from "../ClientStyleConstants";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import visaIcon from "@assets/images/visa.svg";

export default function profile() {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const detailsData = useSelector((state) => state.clientDetails.data);
  const [enableEdit, setEnableEdit] = useState(false);
  useEffect(() => {
    if (Object.keys(detailsData).length === 0) {
      dispatch(getClientDetails());
    }
  }, []);
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    // defaultValues: formValues,
    // values: formValues
  });
  const onSubmit = (data) => {
  console.log(data);
  }
  const onError = (data) => {};
  const setEditOpen = () => {
    setEnableEdit(!enableEdit);
  };
  console.log(detailsData, "Details");
  const personalDetails = detailsData.personalDetails;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>Personal Details</Typography>
        <IconButton color="secondary" aria-label="edit">
          <EditOutlinedIcon />
        </IconButton>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Default Location
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              Dallas Market Place
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Phone
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              +1 716 553 1234
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Alternate Phone No.
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              +1 716 553 2453
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Email
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              alien12@xyz.com
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Alternate Email
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              alleyrock25@xyz.com
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Birthdate
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              06 / 28 / 1999
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Gender
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              Male
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "14px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Personal Address
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              2032 Richmond Avenue , Texas, 77098, United States
            </Typography>
          </Box>
        </Grid>
      </Grid>
      <hr></hr>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px", mb: 1 }}>
        <Typography sx={ClientStyles().profileDataTitle}>Membership Data</Typography>
      </Box>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Membership Agreement
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              Agreement 1
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Start Date
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              08/20/2022
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              End Date
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              08/19/2023
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              Access
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              Spa, PT, GF
            </Typography>
          </Box>
        </Grid>
      </Grid>
      <hr></hr>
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

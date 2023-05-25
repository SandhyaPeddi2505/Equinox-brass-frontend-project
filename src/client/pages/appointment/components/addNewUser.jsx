import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, Box, Button, Grid } from "@mui/material";
import TextFieldInput from "@components/textField";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";

const AddNewUser = () => {
  return (
    <>
      <Box sx={{ margin: "60px" }}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Add New User
        </Typography>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          Please fill the mandatory details to Add New User
        </Typography>
        <form>
          <Grid container spacing={2}>
            <Grid item lg={6}>
              <TextFieldInput isRequired id="name" label="First Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <TextFieldInput isRequired id="name" label="Last Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <TextFieldInput isRequired id="email" label="Email ID" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <TextFieldInput isRequired id="phone" label="Phone No" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
          </Grid>
        </form>
      </Box>
    </>
  );
};

export default AddNewUser;

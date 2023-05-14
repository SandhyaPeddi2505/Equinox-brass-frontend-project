import React from "react";
import { Grid, Box, Button, TextField, Typography, IconButton } from "@mui/material";
import moment from "moment";
import { useSelector } from "react-redux";
import MenuItem from "@mui/material/MenuItem";
import { locales } from "@translations";
function personalDetails(props) {
  const { personalDetails, enableEdit } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Default Location
            </Typography>
            <Typography variant="subtitle2">{personalDetails?.defaultLocation}</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Phone
            </Typography>
            <Typography variant="subtitle2">{personalDetails?.phone}</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Alternate Phone No.
            </Typography>
            <Typography variant="subtitle2">{personalDetails?.alternatePhone}</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Email
            </Typography>
            <Typography variant="subtitle2">{personalDetails?.email}</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Alternate Email
            </Typography>
            <Typography variant="subtitle2">{personalDetails?.alternateEmail}</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Birthdate
            </Typography>
            <Typography variant="subtitle2">
              {personalDetails?.dob ? moment(personalDetails?.dob).format("MM/DD/YYYY") : "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Gender
            </Typography>
            <Typography variant="subtitle2">{personalDetails?.gender}</Typography>
          </Box>
        </Grid>
        <Grid item lg={3}>
          <Box sx={{ marginTop: "24px" }}>
            <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
              Personal Address
            </Typography>
            <Typography variant="subtitle2">{personalDetails?.personalAddress}</Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default personalDetails;

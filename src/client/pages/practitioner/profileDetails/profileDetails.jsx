import { AssignmentIndOutlined, BusinessCenterOutlined, Edit } from "@mui/icons-material";
import { Avatar, Box, Grid, List, ListItem, ListItemAvatar, ListItemText, Paper, Typography } from "@mui/material";

import React from "react";

export const ProfileDetails = () => {
  const profileDataTitle = {
    marginBottom: "12px",
    fontSize: "12px",
    fontWeight: "700"
  };
  const profileDataLabel = {
    marginBottom: "6px",
    fontSize: "12px"
  };

  const profileData = {
    marginBottom: "12px",
    fontSize: "12px"
  };

  return (
    <>
      <Paper
        variant="outlined"
        sx={{
          padding: "24px",
          height: "100%",
          maxHeight: "500px",
          overflowY: "auto",
          backgroundColor: (theme) => theme.palette.primary.contrastText
        }}
      >
        <Box sx={{ display: "flex", marginBottom: "25px", justifyContent: "space-between" }}>
          <List>
            <ListItem>
              <ListItemAvatar>
                <Avatar></Avatar>
              </ListItemAvatar>
              <ListItemText primary="Alley D'Souza" secondary="Employee ID - 01 3763" />
            </ListItem>
          </List>
          <Edit />
        </Box>
        <Grid container spacing={3}>
          <Grid item lg={12}>
            <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
              <AssignmentIndOutlined />
              <Typography sx={profileDataTitle}>Personal Information</Typography>
            </Box>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={profileDataLabel}>Phone</Typography>
            <Typography sx={profileData}>+1 716 553 1234</Typography>
          </Grid>
          <Grid item lg={8}>
            <Typography sx={profileDataLabel}>Alternate Phone No.</Typography>
            <Typography sx={profileData}>+1 716 553 2453</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={profileDataLabel}>Gender</Typography>
            <Typography sx={profileData}>Male</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={profileDataLabel}>Email</Typography>
            <Typography sx={profileData}>alien12@xyz.com</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={profileDataLabel}>Alternate Email</Typography>
            <Typography sx={profileData}>alleyrock25@xyz.com</Typography>
          </Grid>

          <Grid item lg={12}>
            <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
              <BusinessCenterOutlined />
              <Typography sx={profileDataTitle}>Professional Information</Typography>
            </Box>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={profileDataLabel}>Joining Date </Typography>
            <Typography sx={profileData}> 01 Jan, 2022</Typography>
          </Grid>
          <Grid item lg={8}>
            <Typography sx={profileDataLabel}>License</Typography>
            <Typography sx={profileData}>A123-4557-B901</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={profileDataLabel}>Role</Typography>
            <Typography sx={profileData}> LN</Typography>
          </Grid>
          <Grid item lg={8}>
            <Typography sx={profileDataLabel}>Manager</Typography>
            <Typography sx={profileData}> Lisa George</Typography>
          </Grid>
        </Grid>
      </Paper>
    </>
  );
};

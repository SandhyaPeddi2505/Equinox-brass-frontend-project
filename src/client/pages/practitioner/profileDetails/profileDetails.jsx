import { AssignmentIndOutlined, BusinessCenterOutlined, Edit } from "@mui/icons-material";
import { Avatar, Box, Grid, List, ListItem, ListItemAvatar, ListItemText, Paper, Typography } from "@mui/material";

import React from "react";
import { styleData } from "../practitionerStyles";

export const ProfileDetails = () => {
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
              <Typography sx={styleData.profileDataTitle}>Personal Information</Typography>
            </Box>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={styleData.profileDataLabel}>Phone</Typography>
            <Typography sx={styleData.profileData}>+1 716 553 1234</Typography>
          </Grid>
          <Grid item lg={8}>
            <Typography sx={styleData.profileDataLabel}>Alternate Phone No.</Typography>
            <Typography sx={styleData.profileData}>+1 716 553 2453</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={styleData.profileDataLabel}>Gender</Typography>
            <Typography sx={styleData.profileData}>Male</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={styleData.profileDataLabel}>Email</Typography>
            <Typography sx={styleData.profileData}>alien12@xyz.com</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={styleData.profileDataLabel}>Alternate Email</Typography>
            <Typography sx={styleData.profileData}>alleyrock25@xyz.com</Typography>
          </Grid>

          <Grid item lg={12}>
            <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
              <BusinessCenterOutlined />
              <Typography sx={styleData.profileDataTitle}>Professional Information</Typography>
            </Box>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={styleData.profileDataLabel}>Joining Date </Typography>
            <Typography sx={styleData.profileData}> 01 Jan, 2022</Typography>
          </Grid>
          <Grid item lg={8}>
            <Typography sx={styleData.profileDataLabel}>License</Typography>
            <Typography sx={styleData.profileData}>A123-4557-B901</Typography>
          </Grid>
          <Grid item lg={4}>
            <Typography sx={styleData.profileDataLabel}>Role</Typography>
            <Typography sx={styleData.profileData}> LN</Typography>
          </Grid>
          <Grid item lg={8}>
            <Typography sx={styleData.profileDataLabel}>Manager</Typography>
            <Typography sx={styleData.profileData}> Lisa George</Typography>
          </Grid>
        </Grid>
      </Paper>
    </>
  );
};

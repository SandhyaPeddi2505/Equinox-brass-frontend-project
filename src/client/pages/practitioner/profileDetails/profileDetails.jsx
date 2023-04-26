import { AssignmentIndOutlined, BusinessCenterOutlined, Edit } from "@mui/icons-material";
import { Avatar, Box, Grid, List, ListItem, ListItemAvatar, ListItemText, Paper, Typography } from "@mui/material";

import React from "react";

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
        <Box sx={{ display: "flex", gap: "25rem" }}>
          <List sx={{ width: "100%", maxWidth: 360 }}>
            <ListItem>
              <ListItemAvatar>
                <Avatar></Avatar>
              </ListItemAvatar>
              <ListItemText primary="Alley D'Souza" secondary="Employee ID - 01 3763" />
            </ListItem>
          </List>
          <Edit />
        </Box>
        <br />
        <br />
        <Grid container spacing={2}>
          <Grid item lg={12}>
            <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
              <AssignmentIndOutlined />
              <Typography sx={{ marginBottom: "12px", fontSize: "12px", fontWeight: "700" }}>
                Personal Information
              </Typography>
            </Box>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Phone</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>+1 716 553 1234</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Alternate Phone No.</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>+1 716 553 2453</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Email</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>alien12@xyz.com</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Alternate Email</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>alleyrock25@xyz.com</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Gender</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Male</Typography>
          </Grid>
          <Grid item lg={6}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Personal Address</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
              2032 Richmond Avenue , Texas, 77098, United States
            </Typography>
          </Grid>
          <Grid item lg={12}>
            <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
              <BusinessCenterOutlined />
              <Typography sx={{ marginBottom: "12px", fontSize: "12px", fontWeight: "700" }}>
                Professional Information
              </Typography>
            </Box>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Joining Date </Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}> 01 Jan, 2022</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Blood Group</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>O Rh Positive</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Manager</Typography>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}> Lisa George</Typography>
          </Grid>
        </Grid>
      </Paper>
    </>
  );
};

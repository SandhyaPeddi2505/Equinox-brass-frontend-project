import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import { Box, Grid, Paper, Typography } from "@mui/material";
import React, { lazy, useCallback, useState } from "react";

import { styleData } from "../practitionerStyles";

const EditForm = lazy(() => import("./editForm"));
const CommonProfile = lazy(() => import("./profileCommon"));

const ProfileDetails = (props) => {
  const { technicianDetails, getData } = props;
  const [payload, setPayload] = useState(technicianDetails);
  const [isEditOpen, setEditOpen] = useState(false);
  const handleEdit = useCallback(() => {
    setEditOpen(!isEditOpen);
  });
  const setProfileImage = (image) => {
    payload.profileImage = image;
    setPayload(payload);
  };
  return (
    <>
      <Paper
        variant="outlined"
        sx={{
          padding: "24px",
          height: "100%",
          overflowY: "scroll",
          backgroundColor: (theme) => theme.palette.primary.contrastText,
          border: "1px solid",
          borderColor: (theme) => theme.palette.secondary.lightGrey,
          borderRadius: "8px"
        }}
      >
        <CommonProfile technicianDetails={technicianDetails} handleEdit={handleEdit} />
        {!isEditOpen && (
          <Grid container spacing={2}>
            <Grid item lg={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                <AssignmentIndOutlined />
                <Typography sx={styleData.profileDataTitle}>Personal Information</Typography>
              </Box>
            </Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Phone</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.phone || "--"}</Typography>
            </Grid>
            <Grid item lg={8}>
              <Typography sx={styleData.profileDataLabel}>Alternate Phone No.</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.alternatePhone || "--"}</Typography>
            </Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Gender</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.gender || "--"}</Typography>
            </Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Email</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.email || "--"}</Typography>
            </Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Alternate Email</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.alternateEmail || "--"}</Typography>
            </Grid>
            <Grid item lg={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                <BusinessCenterOutlined />
                <Typography sx={styleData.profileDataTitle}>Professional Information</Typography>
              </Box>
            </Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Joining Date </Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.joiningDate || "--"}</Typography>
            </Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Licence</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.licence || "--"}</Typography>
            </Grid>
            <Grid item lg={4}></Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Role</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.role || "--"}</Typography>
            </Grid>
            <Grid item lg={4}>
              <Typography sx={styleData.profileDataLabel}>Manager</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.manager || "--"}</Typography>
            </Grid>
          </Grid>
        )}
        {isEditOpen && <EditForm technicianDetails={technicianDetails} payload={payload} handleEdit={handleEdit} getData={getData}/>}
      </Paper>
    </>
  );
};

export default ProfileDetails;

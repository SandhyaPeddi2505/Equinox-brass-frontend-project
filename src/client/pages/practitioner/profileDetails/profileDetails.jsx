import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import {
  Box,
  Grid,
  Paper,
  Typography
} from "@mui/material";
const EditForm = lazy(() => import("./editForm"));
const CommonProfile = lazy(() => import("./profileCommon"));
import React, { useState, lazy, useCallback } from "react";

const ProfileDetails = (props) => {
  const { technicianDetails } = props;
  const [isEditOpen, setEditOpen] = useState(false);
  const handleEdit = useCallback(() => {
    setEditOpen(!isEditOpen);
  });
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
        <CommonProfile technicianDetails={technicianDetails} handleEdit={handleEdit} />
        {
          !isEditOpen && (
            <Grid container spacing={2}>
              <Grid item lg={12}>
                <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                  <AssignmentIndOutlined />
                  <Typography sx={{ marginBottom: "12px", fontSize: "12px", fontWeight: "700" }}>
                    Personal Information
                  </Typography>
                </Box>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Phone</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.phone || "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Alternate Phone No.</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.alternatePhone || "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Gender</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.gender || "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Email</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.email || "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Alternate Email</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.alternateEmail || "--"}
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
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Joining Date </Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.joiningDate || "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Licence</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.licence || "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}></Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Role</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.role || "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={{ marginBottom: "6px", fontSize: "12px" }}>Manager</Typography>
                <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>
                  {technicianDetails?.manager || "--"}
                </Typography>
              </Grid>
            </Grid>
          )
        }
        {isEditOpen && <EditForm technicianDetails={technicianDetails} handleEdit={handleEdit} />}
      </Paper>
    </>
  );
};

export default ProfileDetails;

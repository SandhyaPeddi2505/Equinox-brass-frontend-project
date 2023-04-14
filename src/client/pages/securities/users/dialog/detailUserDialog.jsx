import React, { lazy } from "react";
import { Box, Grid, Typography } from "@mui/material";

// Import components
const DialogPopup = lazy(() => import("@components/dialog"));

//  Global variables
const DetailUserDialog = ({ isOpen, onClose, data }) => {
  return (
    <DialogPopup
      fullScreen
      title="View User Details"
      open={isOpen}
      actions={[{ text: "Close", onClick: onClose }]}
      onClose={onClose}
    >
      <Box component="div" sx={{ mt: 6 }}>
        <Grid sx={{ pl: 2, pt: 5 }} container spacing={4} mb={4}>
          <Grid sx={{ alignItems: "center" }} item xs={12} sm={6} md={4} lg={3}>
            <Typography name="prefix">UserId</Typography>
            <Typography variant="h6">{data.userId ? data.userId : "--"}</Typography>
          </Grid>
          <Grid sx={{ alignItems: "center" }} item xs={12} sm={6} md={4} lg={3}>
            <Typography name="prefix">First Name</Typography>
            <Typography variant="h6">{data.firstName ? data.firstName : "--"}</Typography>
          </Grid>
          <Grid sx={{ alignItems: "center" }} item xs={12} sm={6} md={4} lg={3}>
            <Typography name="prefix">Last Name</Typography>
            <Typography variant="h6">{data.lastName ? data.lastName : "--"}</Typography>
          </Grid>
          <Grid sx={{ alignItems: "center" }} item xs={12} sm={6} md={4} lg={3}>
            <Typography name="prefix">Email</Typography>
            <Typography variant="h6">{data.email ? data.email : "--"}</Typography>
          </Grid>
          <Grid sx={{ alignItems: "center" }} item xs={12} sm={6} md={4} lg={3}>
            <Typography name="prefix">External Id</Typography>
            <Typography variant="h6">{data.externalId ? data.externalId : "--"}</Typography>
          </Grid>
          <Grid sx={{ alignItems: "center" }} item xs={12} sm={6} md={4} lg={3}>
            <Typography name="prefix">Access Locked Id</Typography>
            <Typography variant="h6">{data.accessLocked ? "Yes" : "NO"}</Typography>
          </Grid>
        </Grid>
      </Box>
    </DialogPopup>
  );
};

export default DetailUserDialog;

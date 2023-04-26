import { Avatar, Box } from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import React from "react";

export const ProfileDetails = () => {
  return (
    <>
      <Box sx={{ display: "flex", gap: "4rem" }}>
        <Avatar />
        <EditIcon />
      </Box>
    </>
  );
};

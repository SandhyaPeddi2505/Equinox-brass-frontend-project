import { Box, Typography } from "@mui/material";

import { Close } from "@mui/icons-material";
import DialogTitle from "@mui/material/DialogTitle";
import EditIcon from "@mui/icons-material/Edit";
import React from "react";
import UserStyles from "./userStyleConstants";
import dialogUserImg from "@assets/images/user-img.png";
import { errorMessage } from "@config/app-config";

const UserHeaderInfo = ({ data, newUser = false }) => {
  return (
    <DialogTitle id="responsive-dialog-title" sx={UserStyles().userDetailsHeader}>
      <Box sx={UserStyles().userHeaderBoxContent}>
        {!newUser && <img src={dialogUserImg} alt="logo-icon" style={UserStyles().profileImageStyle} />}
        <Typography variant="h6">
          {`${data?.firstName || ""} ${data?.lastName || ""}`}
          <br />
          <Box sx={{ display: "flex" }}>
            <Typography sx={UserStyles().userHeaderContent}>
              Employee ID <span style={{ color: "rgba(35, 36, 41, 1)", paddingLeft: "8px" }}>{`${data?.userId}`}</span>
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>
              Phone
              <span style={{ color: "rgba(35, 36, 41, 1)", paddingLeft: "8px" }}>{` ${
                data?.mobileNumber || errorMessage.notAvailable
              }`}</span>
              <EditIcon fontSize="inherit" sx={{ marginLeft: "4px" }} />
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>
              Email
              <span style={{ color: "rgba(35, 36, 41, 1)", paddingLeft: "8px" }}>{` ${
                data?.email || errorMessage.notAvailable
              }`}</span>
              <EditIcon fontSize="inherit" sx={{ marginLeft: "4px" }} />
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>
              Address{" "}
              <span style={{ color: "rgba(35, 36, 41, 1)", paddingLeft: "8px" }}>{` ${
                data?.address || errorMessage.notAvailable
              }`}</span>
            </Typography>
          </Box>
        </Typography>
      </Box>
      <Close sx={UserStyles().closeButton}></Close>
    </DialogTitle>
  );
};
export default UserHeaderInfo;

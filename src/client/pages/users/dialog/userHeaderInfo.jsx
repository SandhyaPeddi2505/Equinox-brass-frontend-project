import { Box, Typography } from "@mui/material";

import { Close } from "@mui/icons-material";
import DialogTitle from "@mui/material/DialogTitle";
import React from "react";
import UserStyles from "./userStyleConstants";
import dialogUserImg from "@assets/images/user-img.png";
import { errorMessage } from "@config/app-config";

const UserHeaderInfo = ({ data }) => {
  return (
    <DialogTitle id="responsive-dialog-title" sx={UserStyles().userDetailsHeader}>
      <Box sx={UserStyles().userHeaderBoxContent}>
        <img src={dialogUserImg} alt="logo-icon" style={UserStyles().profileImageStyle} />
        <Typography variant="h6">
          {`${data?.firstName || ""} ${data?.lastName || ""}`}
          <br />
          <Box sx={{ display: "flex" }}>
            <Typography sx={UserStyles().userHeaderContent}>
              Employee ID <span style={{ color: "rgba(35, 36, 41, 1)" }}>{`${data?.userId}`}</span>
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>{`Phone ${
              data?.mobileNumber || errorMessage.notAvailable
            }`}</Typography>
            <Typography sx={UserStyles().userHeaderContent}>{`Email: ${
              data?.email || errorMessage.notAvailable
            }`}</Typography>
            <Typography sx={UserStyles().userHeaderContent}>{`Address ${
              data?.address || errorMessage.notAvailable
            }`}</Typography>
          </Box>
        </Typography>
      </Box>
      <Close sx={UserStyles().closeButton}></Close>
    </DialogTitle>
  );
};
export default UserHeaderInfo;

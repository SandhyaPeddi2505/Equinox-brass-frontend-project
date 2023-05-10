import React from "react";
import DialogTitle from "@mui/material/DialogTitle";
import { Typography, Box } from "@mui/material";
import { errorMessage } from "@config/app-config";
import dialogUserImg from "@assets/images/user-img.png";
import UserStyles from "./userStyleConstants";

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
    </DialogTitle>
  );
};
export default UserHeaderInfo;

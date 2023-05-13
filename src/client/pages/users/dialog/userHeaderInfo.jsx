import React from "react";
import DialogTitle from "@mui/material/DialogTitle";
import { Typography, Box } from "@mui/material";
import { errorMessage } from "@config/app-config";
import dialogUserImg from "@assets/images/user-img.png";
import UserStyles from "./userStyleConstants";
import EditIcon from "@mui/icons-material/Edit";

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
    </DialogTitle>
  );
};
export default UserHeaderInfo;

import { Box, Button, Divider, Typography } from "@mui/material";

import { Close } from "@mui/icons-material";
import DialogTitle from "@mui/material/DialogTitle";
import React from "react";
import UserStyles from "./userStyleConstants";
import UsersEditIcon from "@assets/images/svg/usersEditIcon.svg";
import dialogUserImg from "@assets/images/user-img.png";
import { errorMessage } from "@config/app-config";

const UserHeaderInfo = ({ data, newUser = false }) => {
  return (
    <DialogTitle id="responsive-dialog-title" sx={UserStyles().userDetailsHeader}>
      <Box sx={UserStyles().userHeaderBoxContent}>
        <img src={dialogUserImg} alt="logo-icon" style={UserStyles().profileImageStyle} />
        <Typography sx={UserStyles().userHeaderBoxInfo}>
          {`${data?.firstName || ""} ${data?.lastName || ""}`}

          <Box sx={UserStyles().userHeaderBoxSubInfo}>
            <Typography sx={UserStyles().userHeaderContent}>
              Employee ID <span style={UserStyles().userHeaderDataLabel}>{`${data?.userId}`}</span>
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>
              Phone
              <span style={UserStyles().userHeaderDataLabel}>{` ${
                data?.mobileNumber || errorMessage.notAvailable
              }`}</span>
              <img src={UsersEditIcon} fontSize="inherit" style={{ marginLeft: "7px" }} />
            </Typography>
            <Typography sx={UserStyles().userHeaderContent}>
              Email
              <span style={UserStyles().userHeaderDataLabel}>{` ${data?.email || errorMessage.notAvailable}`}</span>
              <img src={UsersEditIcon} fontSize="inherit" style={{ marginLeft: "7px" }} />
            </Typography>
            {/* <Typography sx={UserStyles().userHeaderContent}>
              Address{" "}
              <span style={UserStyles().userHeaderDataLabel}>{` ${
                data?.address || errorMessage.notAvailable
              }`}</span>
            </Typography> */}
          </Box>
        </Typography>
        <Button sx={UserStyles().closeButton}>
          <Close></Close>
        </Button>
      </Box>
    </DialogTitle>
  );
};
export default UserHeaderInfo;

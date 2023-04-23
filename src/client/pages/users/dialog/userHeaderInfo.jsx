import React from "react";
import DialogTitle from "@mui/material/DialogTitle";
import {
    Typography,
    Box,
} from "@mui/material";
import { errorMessage } from "@config/app-config";
import dialogUserImg from "@assets/images/user-img.png";
import UserStyles from "./userStyleConstants";

const UserHeaderInfo = ({ data }) => {
    return <DialogTitle
        id="responsive-dialog-title"
        sx={UserStyles().userDetailsHeader}>
    <Box sx={UserStyles().userHeaderBoxContent}>
      <img src={dialogUserImg} alt="logo-icon" style={UserStyles().profileImageStyle} />
      <Typography variant="h6">
        {`${data?.firstName || ""} ${data?.lastName || ""}`} <br />
        <Typography>
          Employee ID <span>{`${data?.userId}`}</span>
        </Typography>
      </Typography>
    </Box>
    <Typography>{`Phone ${data?.mobileNumber || errorMessage.notAvailable}`}</Typography>
    <Typography>{`Email: ${data?.email || errorMessage.notAvailable}`}</Typography>
    <Typography>{`Address ${data?.address || errorMessage.notAvailable}`}</Typography>
  </DialogTitle>
}
export default UserHeaderInfo
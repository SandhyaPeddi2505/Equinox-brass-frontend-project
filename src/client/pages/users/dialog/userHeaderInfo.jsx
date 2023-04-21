import React from "react";
import DialogTitle from "@mui/material/DialogTitle";
import {
    Typography,
    Box,
} from "@mui/material";
import { errorMessage } from "@config/app-config";
import dialogUserImg from "@assets/images/user-img.png";

const UserHeaderInfo = ({ data }) => {
    const style = { //Move this style to common place later
        box: { display: "flex", justifyContent: "space-between" },
        profileImageStyle: { width: "55px",  marginRight: "12px" }
    }
    return <DialogTitle
        id="responsive-dialog-title"
        sx={{
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: (theme) => theme.palette.primary.contrastText
        }}>
    <Box sx={style.box}>
      <img src={dialogUserImg} alt="logo-icon" style={style.profileImageStyle} />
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
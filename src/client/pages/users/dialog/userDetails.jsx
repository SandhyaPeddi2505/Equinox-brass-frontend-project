import React, { useState, useEffect } from "react";
import { Box, Button, Dialog, DialogActions, Divider } from "@mui/material";
import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations";
import "./detailsDialog.scss";
import UserStyles from "./userStyleConstants";

export default function UserEditDialog(props) {
  const [userInfo, setUserInfo] = useState(() => {
    const initialState = props?.data;
    return initialState;
  });

  useEffect(() => {
    setUserInfo(props?.data);
  });

  const handleClose = () => {
    const { onClose } = props;
    onClose();
  };

  const [isLoading, setLoading] = useState(false);
  return (
    <div>
      <Dialog
        fullWidth
        maxWidth="lg"
        open={props?.open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <UserHeaderInfo data={props?.data}></UserHeaderInfo>
        <Divider sx={{ marginLeft: "32px", marginRight: "32px" }} />
        <UserLocations locations={userInfo?.locations}></UserLocations>
      </Dialog>
    </div>
  );
}

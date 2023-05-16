import React, { useState, useEffect } from "react";
import { Button, Dialog, DialogActions, Divider } from "@mui/material";
import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations";
import "./detailsDialog.scss";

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
        <Divider sx={{ ml: 2, mr: 2 }}></Divider>
        <UserLocations locations={userInfo?.locations}></UserLocations>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

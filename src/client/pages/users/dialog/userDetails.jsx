import "./detailsDialog.scss";

import { Box, Button, Dialog, Divider } from "@mui/material";
import React, { useEffect, useState } from "react";

import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations";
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
        <Divider variant="middle" sx={UserStyles().divider} />
        <UserLocations locations={userInfo?.locations}></UserLocations>
      </Dialog>
    </div>
  );
}

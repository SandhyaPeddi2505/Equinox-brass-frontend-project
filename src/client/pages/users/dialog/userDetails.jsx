import React, { useState, useEffect } from "react";
import { Box, Button, Dialog, DialogActions, Divider } from "@mui/material";
import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations2";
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

  const getUser = () => {
    const selected = props?.userList?.filter((u) => {
      if (u.userId === props.data.userId) {
        return u;
      }
    });
    return selected[0] || [];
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
        <UserHeaderInfo data={props?.data} onClose={handleClose}></UserHeaderInfo>
        <Divider sx={{ marginLeft: "32px", marginRight: "32px" }} />
        <UserLocations
          handleClose={handleClose}
          getUsersList={props.getUsersList}
          module="details"
          assignedLocations={getUser() || {}}
          setIsLoading={props.setIsLoading}
          userData={getUser() || {}}
          userVals={getUser() || {}}
        ></UserLocations>
      </Dialog>
    </div>
  );
}

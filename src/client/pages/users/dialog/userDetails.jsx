import React, {useState, useEffect} from "react";
import {
  Button,
  Dialog,
  DialogActions,
} from "@mui/material";
import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations";
import "./detailsDialog.scss"

export default function UserEditDialog(props) {
  const { data, userList } = props;
  const getUser = () => {
    return userList.filter((user) => user.userId === data?.userId);
  };

  const [userInfo, setUserInfo]=useState(()=>{
    const initialState=props.data
    return initialState;
  });

  useEffect(()=>{
    setUserInfo(props.data)
  })

  const handleClose = () => {
    const { onClose } = props;
    onClose();
  };

  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <UserHeaderInfo data={props?.data}></UserHeaderInfo>
        <hr></hr>
        <UserLocations locations={userInfo?.locations}>
        </UserLocations>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

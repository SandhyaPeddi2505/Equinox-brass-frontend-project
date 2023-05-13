import React, {useState, useEffect} from "react";
import {
  Button,
  Dialog,
  DialogActions,
  Grid
} from "@mui/material";

import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations";
import "./detailsDialog.scss"

export default function UserEditDialog(props) {

  const [userInfo, setUserInfo]=useState(()=>{
    const initialState=props?.data // This data should contain location information as well
    return initialState;
  });

  useEffect(()=>{
    setUserInfo(props?.data)
  })

  const handleClose = () => {
    const { onClose } = props;
    onClose();
  };

  const [isLoading, setLoading] = useState(false);
  return (
    <div>
      <Dialog fullWidth
        maxWidth="lg" 
        open={props?.open} 
        onClose={handleClose} 
        isLoading={isLoading}
        aria-labelledby="responsive-dialog-title">
        <Grid container spacing={2}>
          <UserHeaderInfo data={props?.data}></UserHeaderInfo>
        </Grid>
        <hr></hr>
        <UserLocations 
          locations={userInfo?.locations} 
          userInfo={userInfo} 
          setLoading={setLoading} 
          onClose={handleClose}
          />
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

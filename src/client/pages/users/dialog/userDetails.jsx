import React, { useState, useEffect } from "react";
import { Box, Button, Dialog, DialogActions, Divider } from "@mui/material";
import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations2";
import "./detailsDialog.scss";
import UserStyles from "./userStyleConstants";
import { useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { deleteUser, getUsers, updateUser } from "@redux/slices/users";

export default function UserEditDialog(props) {
  const [userInfo, setUserInfo] = useState(() => {
    const initialState = props?.data;
    return initialState;
  });
  const [showButton, setHideButton] = useState(false);
console.log('userInfo',userInfo);
  const dispatch = useDispatch();

  useEffect(() => {
    setUserInfo(props?.data);
  });

  const handleClose = () => {
    const { onClose } = props;
    onClose();
    setHideButton(false)
  };

  const getUser = () => {
    const selected = props?.userList?.filter((u) => {
      if (u.userId === props.data.userId) {
        return u;
      }
    });
    return selected[0] || [];
  };

  const onSaveClick =()=>{
    setHideButton(false);
    handleClose();
    const payload = {
      validationOnly: true,
      ignoreWarnings: true,
      user: {
        userId: userInfo?.userId,
        externalId: userInfo?.externalId || "",
        firstName: userInfo?.firstName || "",
        lastName: userInfo?.lastName || "",
        applicationId: 1,
        phoneNumber: userInfo?.phoneNumber || "",
        email: userInfo?.email || "",
        accessLocked: userInfo?.accessLocked,
        userLocationRoles: userInfo?.userLocationRoles || null
      },
      modifiedBy: {
        userId: "string",
        role: "MEMBER"
      },
      asyncRequest: true
    };
    dispatch(updateUser(payload))
      .unwrap()
      .then((response) => {
        dispatch(
          showSnackBar({
            open: true,
            message: "User updated Successfully",
            type: "success"
          })
        );
      })
      .catch((err) => {

        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  }
  const onCancelClick =()=>{
    setHideButton(false)
  }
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
        <UserHeaderInfo setHideButton={setHideButton} data={props?.data} onClose={handleClose}></UserHeaderInfo>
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

        {showButton && <>
          <Button onClick={onSaveClick} >
          Save Profile
        </Button>
        <Button onClick={onCancelClick} >
          Cancel
        </Button>
        </>}
       
      </Dialog>
    </div>
  );
}

import "./detailsDialog.scss";

import { Dialog, Divider } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import UserHeaderInfo from "./userHeaderInfo";
import UserLocations from "./userLocations2";

export default function UserEditDialog(props) {
  const [userInfo, setUserInfo] = useState(() => {
    const initialState = props?.data;
    return initialState;
  });
  const dispatch = useDispatch();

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
  const [phoneNo, setPhoneNo] = useState();
  const [email, setEmailAdd] = useState();
  const [mosoExternalIdParam, setMosoExternalIdParam] = useState();
  const [ukgIdParam, setUkgIdParam] = useState();
  const [activeSwitch, setActiveSwitch] = useState();
  const [userChange, setUserChange] = useState(false);
  const [validEmail, setValidEmail] = useState(false);
  const [validPhone, setValidPhone] = useState(false);
  const [notValidMosoExternalId, setNotValidMosoExternalId] = useState(false);
  const [notValidUkgId, setNotValidUkgId] = useState(false);

  return (
    <div>
      <Dialog
        fullWidth
        maxWidth="lg"
        open={props?.open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <UserHeaderInfo
          setValidEmail={setValidEmail}
          setValidPhone={setValidPhone}
          setMosoExternalIdParam={setMosoExternalIdParam}
          setUkgIdParam={setUkgIdParam}
          setNotValidMosoExternalId={setNotValidMosoExternalId}
          setNotValidUkgId={setNotValidUkgId}
          setUserChange={setUserChange}
          setPhoneNo={setPhoneNo}
          setEmailAdd={setEmailAdd}
          setActiveSwitch={setActiveSwitch}
          data={props?.data}
          onClose={handleClose}
        ></UserHeaderInfo>
        <Divider sx={{ marginLeft: "26px", marginRight: "26px" }} />
        <UserLocations
          handleClose={handleClose}
          getUsersList={props.getUsersList}
          module="details"
          phoneNo={phoneNo}
          mosoExternalIdParam={mosoExternalIdParam}
          ukgIdParam={ukgIdParam}
          setUserChange={setUserChange}
          userChange={userChange}
          email={email}
          validEmail={validEmail}
          validPhone={validPhone}
          notValidMosoExternalId={notValidMosoExternalId}
          notValidUkgId={notValidUkgId}
          activeSwitch={activeSwitch}
          assignedLocations={getUser() || {}}
          setIsLoading={props.setIsLoading}
          userData={getUser() || {}}
          userVals={getUser() || {}}
        ></UserLocations>
      </Dialog>
    </div>
  );
}

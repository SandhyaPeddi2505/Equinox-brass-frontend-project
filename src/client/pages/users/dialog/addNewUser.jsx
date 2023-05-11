import * as React from "react";

import { Controller, useForm } from "react-hook-form";
import { Dialog, DialogContent, Grid, Step, StepContent, StepLabel, Typography } from "@mui/material";
import { createUser, getUsers } from "@redux/slices/users";

import Stepper from "@components/stepper";
import dialogStyle from "../cssConstants";
import { errorMessage } from "@config/app-config";
import { locales } from "@translations";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";

const AddNewUserForm = React.lazy(() => import("./../forms/addNewUserForm"));
export default function AddNewUserDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const theme = useTheme();
  const dispatch = useDispatch();
  const [userData, setUserData] = React.useState({});
  const handleClose = () => {
    props.close();
  };
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm();
  const handleNextStep = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  const onSubmit = (data) => {
    console.log(data);
    const payload = {
      applicationId: 1,
      email: data.email,
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      mobileNo: data.mobileNo,
      gender: data.gender
    };
    payload.userId = Math.floor(Math.random() * (9999 - 0 + 1)) + 0;
    setUserData(payload);
    dispatch(createUser(payload))
      .unwrap()
      .then((response) => {
        props.getUsersList();
      });
  };
  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].CREATE_NEW_USER,
      renderComponent: (
        <AddNewUserForm
          handleClose={handleClose}
          close={props.close}
          handleNextStep={handleNextStep}
          getUsersList={props.getUsersList}
          setUserData={setUserData}
          onSubmit={onSubmit}
          handleSubmit={handleSubmit}
          control={control}
          errors={errors}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].ASSIGN_LOCATIONS_ROLES,
      renderComponent: (
        <>
          <Typography variant="h6">
            {userData?.firstName} {""}
            {userData?.lastName}
          </Typography>
          <Typography>{`Employee ID: ${userData?.userId || errorMessage.notAvailable}`}</Typography>
          <Typography>{`Email: ${userData?.email || errorMessage.notAvailable}`}</Typography>
          <Typography>{`Phone: ${userData?.mobileNo || errorMessage.notAvailable}`}</Typography>
        </>
      )
    }
  ];

  return (
    <div>
      <Dialog
        fullWidth
        maxWidth={dialogStyle().dialogBoxMaxWidth}
        PaperProps={dialogStyle().dialogBoxPaperProps}
        open={props.open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <Stepper
          stepDefinations={stepDefinations}
          handleClose={handleClose}
          savePersonalDetails={handleSubmit(onSubmit)}
          module="user"
        />
      </Dialog>
    </div>
  );
}

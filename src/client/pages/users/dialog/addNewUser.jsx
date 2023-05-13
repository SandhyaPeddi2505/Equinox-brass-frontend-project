import * as React from "react";

import { Box, Dialog, Grid } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { createUser, getUsers } from "@redux/slices/users";

import Stepper from "@components/stepper";
import UserLocations from "./userLocations";
import UserStyles from "./userStyleConstants";
import dialogStyle from "../cssConstants";
import { errorMessage } from "@config/app-config";
import { locales } from "@translations";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";
import UserHeaderInfo from "./userHeaderInfo";

const AddNewUserForm = React.lazy(() => import("./../forms/addNewUserForm"));
export default function AddNewUserDialog(props) {
  const { locationsData } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const [isLoading, setLoading] = React.useState(false);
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
    setValue,
    getValues,
    formState: { errors }
  } = useForm();
  const onError = () => {};
  const handleNextStep = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  const onSubmit = (data) => {
    const payload = {
      applicationId: 1,
      email: data.email,
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      mobileNo: data.mobileNo,
      gender: data.gender,
      locations: [] // Need data.location data here 
    };
    payload.userId = Math.floor(Math.random() * (9999 - 0 + 1)) + 0;
    setUserData(payload);
    dispatch(createUser(payload))
      .unwrap()
      .then((response) => {
        props.getUsersList();
      });
  };

  const userDetails = getValues()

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
          <Grid container spacing={2}>
            <UserHeaderInfo data={userDetails} newUser={true}></UserHeaderInfo>
          </Grid>
          <hr></hr>
          <Box sx={UserStyles().userHeaderBoxContentPadding}>
            <UserLocations 
              setValue={setValue}
              control={control}
              locations={locationsData} 
              userInfo={userData} 
              setLoading={setLoading} 
              onClose={handleClose}
              addNewUser={true}
            />
          </Box>
        </>
      )
    }
  ];

  return (
    <Dialog
      fullWidth
      maxWidth={dialogStyle().dialogBoxMaxWidth}
      PaperProps={dialogStyle().dialogBoxPaperProps}
      open={props.open}
      onClose={handleClose}
      aria-labelledby="responsive-dialog-title"
      loading={isLoading}
    >
      <form onSubmit={handleSubmit(props.onSubmit, onError)}>
        <Stepper
          stepDefinations={stepDefinations}
          handleClose={handleClose}
          savePersonalDetails={handleSubmit(onSubmit)}
          submitButtonCallBack={handleSubmit(onSubmit, onError)}
          showBackButton={true}
          submitButtonText={locales[language].STEPPER_SUBMIT_TEXT_USER}
          module="user"
          buttonType="submit"
        />
      </form>
    </Dialog>
  );
}

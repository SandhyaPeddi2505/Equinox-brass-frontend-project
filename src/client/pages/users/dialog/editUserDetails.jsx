import * as React from "react";

import { Box, Dialog, Step, StepContent, StepLabel, Typography, Grid } from "@mui/material";
import { Controller, useForm } from "react-hook-form";

import Stepper from "@components/stepper";
import UserLocations from "./userLocations";
import UserStyles from "./userStyleConstants";
import dialogStyle from "../cssConstants";
import { errorMessage } from "@config/app-config";
import { locales } from "@translations";
import { updateUser } from "@redux/slices/users";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";
import UserHeaderInfo from "./userHeaderInfo";

const EditUserForms = React.lazy(() => import("./../forms/editUserForm"));
const EditUser = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const theme = useTheme();
  const [userData, setUserData] = React.useState({});
  const [isLoading, setLoading] = React.useState(false);
  const handleDelete = () => {};
  const handleClose = () => {
    props.onClose();
  };
  
  const handleNextStep = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  const {
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: { // default values should contain location details inside here to save/populate the data
      firstName: props?.data?.firstName,
      lastName: props?.data?.lastName,
      middleName: props?.data?.middleName,
      email: props?.data?.email,
      mobileNo: props?.data?.mobileNo,
      gender: props?.data?.gender,
      locations: [] // need default location data from users API
    },
    values: {
      firstName: props?.data?.firstName,
      lastName: props?.data?.lastName,
      middleName: props?.data?.middleName,
      email: props?.data?.email,
      mobileNo: props?.data?.mobileNo,
      gender: props?.data?.gender,
      locations: [] // need default location data from users API
    }
  });
  const onError = () => {};
  const onSubmit = (data) => {
    const payload = {
      applicationId: 1,
      email: data?.email,
      firstName: data?.firstName,
      middleName: data?.middleName,
      lastName: data?.lastName,
      mobileNo: data?.mobileNo,
      gender: data?.gender,
      userId: props?.data?.userId,
      locations: data?.locations // Map locations data here 
    };
    setUserData(payload);
    dispatch(updateUser(payload))
      .unwrap()
      .then((response) => {
        props.getUsersList();
        props.handleNextStep();
      });
  };
  
  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].EDIT_USER,
      renderComponent: (
        <EditUserForms
          handleClose={handleClose}
          close={props.close}
          handleNextStep={handleNextStep}
          getUsersList={props.getUsersList}
          data={props.data} // We need to have location data in users response as well to populate location values in edit mode 
          setUserData={setUserData}
          handleSubmit={handleSubmit}
          control={control}
          errors={errors}
          onSubmit={onSubmit}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].EDIT_LOCATION_ROLES,
      renderComponent: (
        <>
          <Grid container spacing={2}>
            <UserHeaderInfo data={userData}></UserHeaderInfo>
          </Grid>
          <UserLocations 
            setValue={setValue}
            control={control}
            locations={props.locationsData}  //Get location values from users response, right now we are not getting locations in users, so showing default available data 
            userInfo={userData} 
            setLoading={setLoading} 
            onClose={handleClose}
            addNewUser={true}/>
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
        loading={isLoading}
      >
        <Stepper
          stepDefinations={stepDefinations}
          handleClose={handleClose}
          savePersonalDetails={handleSubmit(onSubmit)}
          module="user"
          showBackButton={true}
          submitButtonText={locales[language].STEPPER_SUBMIT_TEXT_USER}
        />
      </Dialog>
    </div>
  );
};

export default EditUser;

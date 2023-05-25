import * as React from "react";

import { Box, Dialog, Step, StepContent, StepLabel, Container, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";

import Stepper from "./../commonComponents/stepper";
import UserLocations from "./userLocations2";
import UserStyles from "./userStyleConstants";
import dialogStyle from "../cssConstants";
import { errorMessage } from "@config/app-config";
import { locales } from "@translations";
import { updateUser } from "@redux/slices/users";
import { useDispatch, useSelector } from "react-redux";

import { useTheme } from "@mui/material/styles";
import UserHeaderInfo from "./userHeaderInfo";

const EditUserForms = React.lazy(() => import("./../forms/editUserForm"));
const EditUser = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [completedStep, setCompletedStep] = React.useState(0);
  const [currentStep, setCurrentStep] = React.useState(0);
  const dispatch = useDispatch();
  const theme = useTheme();
  const [userData, setUserData] = React.useState({});
  const [isLoading, setLoading] = React.useState(false);
  const handleDelete = () => {};
  const handleClose = () => {
    props.onClose();
  };
  const getUser = () => {
    const selected = props?.userList?.filter((u) => {
      if (u.userId === props.data.userId) {
        return u;
      }
    });
    return selected[0] || [];
  };
  const handleNextStep = () => {
    setCurrentStep((prevActiveStep) => prevActiveStep + 1);
  };
  const {
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      // default values should contain location details inside here to save/populate the data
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
    // dispatch(updateUser(payload))
    //   .unwrap()
    //   .then((response) => {
    props.getUsersList();
    handleNextStep();
    // });
    proceed();
  };

  const proceed = () => {
    setCompletedStep(currentStep);
    setCurrentStep(currentStep + 1);
  };

  const back = () => {
    setCurrentStep(currentStep > 0 ? currentStep - 1 : 0);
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
          <Box sx={UserStyles().userHeaderBoxContent}>
            <Typography variant="h6">
              {`${userData?.firstName || ""} ${userData?.lastName || ""}`}
              <br />
              <Box sx={{ display: "flex" }}>
                <Typography sx={UserStyles().userHeaderContent}>
                  {locales[language].EMPLOYEE_ID}{" "}
                  <span style={{ color: "rgba(35, 36, 41, 1)" }}>{`${userData?.userId}`}</span>
                </Typography>
                <Typography sx={UserStyles().userHeaderContent}>{`${locales[language].PHONE_NUMBER} ${
                  userData?.mobileNo || errorMessage.notAvailable
                }`}</Typography>
                <Typography sx={UserStyles().userHeaderContent}>{`${locales[language].EMAIL}: ${
                  userData?.email || errorMessage.notAvailable
                }`}</Typography>
              </Box>
            </Typography>
          </Box>
          <UserLocations assignedLocations={getUser() || []} userData={userData} module="editUser"/>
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
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Stepper
            stepDefinations={stepDefinations}
            handleClose={handleClose}
            savePersonalDetails={handleSubmit(onSubmit)}
            module="user"
            completedStep={completedStep}
            setCompletedStep={setCompletedStep}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            proceed={proceed}
          />
        </Container>
      </Dialog>
    </div>
  );
};

export default EditUser;

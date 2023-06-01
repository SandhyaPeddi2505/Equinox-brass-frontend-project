import * as React from "react";

import { Box, Dialog, Step, StepContent, StepLabel, Container, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";

import Stepper from "./../commonComponents/stepper";
import UserLocations from "./userLocations2";
import UserStyles from "./userStyleConstants";
import ServiceStyles from "../cssConstants";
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
    reset();
    setCurrentStep(0);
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
      firstName: props?.data?.firstName,
      lastName: props?.data?.lastName,
      employeeId: props?.data?.externalId,
      email: props?.data?.email,
      mobileNo: props?.data?.mobileNo,
      gender: props?.data?.gender
    },
    values: {
      firstName: props?.data?.firstName,
      lastName: props?.data?.lastName,
      employeeId: props?.data?.externalId,
      email: props?.data?.email,
      mobileNo: props?.data?.mobileNo,
      gender: props?.data?.gender
    }
  });
  const onError = () => {};
  const onSubmit = (data) => {
    const payload = {
      applicationId: 1,
      email: data?.email,
      firstName: data?.firstName,
      employeeId: data?.employeeId,
      lastName: data?.lastName,
      mobileNo: data?.mobileNo,
      gender: data?.gender,
      userId: props?.data?.userId
    };
    setUserData(payload);
    props.getUsersList();
    handleNextStep();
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
          <Box ml={4} mr={2} sx={UserStyles().userHeaderBoxContent}>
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
          <UserLocations
            assignedLocations={getUser() || []}
            getUsersList={props.getUsersList}
            userData={userData}
            module="editUser"
            handleClose={handleClose}
            back={back}
            setIsLoading={props.setIsLoading}
          />
        </>
      )
    }
  ];
  return (
    <div>
      <Dialog
        sx={ServiceStyles().dialogWidthStyling}
        maxWidth={ServiceStyles().dialogBoxMaxWidth}
        PaperProps={ServiceStyles().dialogBoxPaperProps}
        open={props.open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        loading={isLoading}
      >
        <Container fixed sx={ServiceStyles().userDialogContainerWidth}>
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

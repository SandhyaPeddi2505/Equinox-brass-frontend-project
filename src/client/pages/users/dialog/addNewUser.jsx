import * as React from "react";

import { Box, Container, Dialog, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import ServiceStyles from "../cssConstants";
import Stepper from "./../commonComponents/stepper";
import UserHeaderInfo from "./userHeaderInfo";
import UserLoc from "./userLocations2";
import UserLocations from "./userLocations";
import UserStyles from "./userStyleConstants";
import { createUser } from "@redux/slices/users";
import { errorMessage } from "@config/app-config";
import isLoading from "lodash";
import { locales } from "@translations";
import { useForm } from "react-hook-form";
import { useTheme } from "@mui/material/styles";

const AddNewUserForm = React.lazy(() => import("./../forms/addNewUserForm"));
export default function AddNewUserDialog(props) {
  const dispatch = useDispatch();
  const { locationsData } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [completedStep, setCompletedStep] = React.useState(0);
  const [currentStep, setCurrentStep] = React.useState(0);
  const [userData, setUserData] = React.useState({});
  const handleClose = () => {
    reset();
    setCurrentStep(0);
    props.onClose();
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
      employeeId: data.employeeId,
      lastName: data.lastName,
      mobileNo: data.mobileNo,
      gender: data.gender,
      locations: [] // Need data.location data here
    };
    payload.userId = Math.floor(Math.random() * (9999 - 0 + 1)) + 0;
    setUserData(payload);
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
      caption: locales[language].CREATE_NEW_USER,
      renderComponent: (
        <>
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
        </>
      )
    },
    {
      stepCount: 1,
      caption: locales[language].ASSIGN_LOCATIONS_ROLES,
      renderComponent: (
        <>
          <Box ml={4} mr={2} sx={UserStyles().userHeaderBoxContent}>
            <Typography variant="h6">
              {`${userData?.firstName || ""} ${userData?.lastName || ""}`}
              <br />
              <Box sx={{ display: "flex" }}>
                <Typography sx={UserStyles().userHeaderContent}>
                  {locales[language].EMPLOYEE_ID}{" "}
                  <span style={{ color: "rgba(35, 36, 41, 1)" }}>{`${userData?.employeeId}`}</span>
                </Typography>
                <Typography sx={UserStyles().userHeaderContent}>{`${locales[language].PHONE_NUMBER}: ${
                  userData?.mobileNo || errorMessage.notAvailable
                }`}</Typography>
                <Typography sx={UserStyles().userHeaderContent}>{`${locales[language].EMAIL}: ${
                  userData?.email || errorMessage.notAvailable
                }`}</Typography>
              </Box>
            </Typography>
          </Box>
          <UserLoc
            userData={userData}
            handleClose={handleClose}
            back={back}
            getUsersList={props.getUsersList}
            module="addUser"
            setIsLoading={props.setIsLoading}
          />
        </>
      )
    }
  ];

  return (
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
          savePersonalDetails={handleSubmit(onSubmit, onError)}
          module="user"
          buttonType="submit"
          completedStep={completedStep}
          setCompletedStep={setCompletedStep}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          proceed={proceed}
          title={locales[language].CREATE_NEW_USER}
        />
      </Container>
    </Dialog>
  );
}

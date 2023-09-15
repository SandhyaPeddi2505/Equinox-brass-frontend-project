import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { locales } from "@translations";
import profile_data from "@assets/images/svg/profile_data.svg";
import stepperStyle from "../../../components/CommonStyleConstants";
import { useSelector } from "react-redux";

function Stepper({
  stepDefinations,
  handleClose,
  showBackButton,
  submitButtonText,
  submitButtonCallBack,
  savePersonalDetails,
  module,
  setCurrentStepInParent,
  isLoading,
  isShowNextButton,
  handleStepOneBackButton,
  currentStepInParent
}) {
  const [completedStep, setCompletedStep] = useState(0);
  const [currentStep, setCurrentStep] = useState(currentStepInParent ? currentStepInParent : 0);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [hideBackButton, setHideBackButton] = useState(true);

  useEffect(() => {
    setCompletedStep(currentStepInParent > 0 ? currentStepInParent - 1 : 0);
    setCurrentStep(currentStepInParent);
    setCurrentStepInParent instanceof Function && setCurrentStepInParent(currentStepInParent);
  }, []);

  useEffect(() => {}, [completedStep, open]);

  useEffect(() => {
    setCurrentStepInParent instanceof Function && setCurrentStepInParent(currentStep);
    currentStep > 0 && setHideBackButton(false);
  }, [currentStep]);

  const stepManager = (completedStep, currentStep) => {
    return stepDefinations.map((item, index) => {
      return currentStep === item?.stepCount
        ? stepCurrentVisual(item?.caption, item.subCaption, index)
        : item?.stepCount < currentStep
        ? stepDoneVisual(item?.caption, item.subCaption, index)
        : stepNotActive(item?.caption, item.subCaption, index);
    });
  };

  const stepDoneVisual = (caption, subCaption, index) => {
    return (
      <div className="stepDone" key={index}>
        <div className="doneTitle">
          {caption}
          <br />
          <p className="subCaption">{subCaption}</p>
        </div>
        <div className="circle">
          <DoneIcon className="doneIcon" />
        </div>
      </div>
    );
  };

  const stepNotActive = (caption, subCaption, index) => {
    return (
      <div className="stepUntouched" key={index}>
        <div className="doneTitle">
          {caption}
          <br />
          <p className="subCaption">{subCaption}</p>
        </div>
      </div>
    );
  };

  const stepCurrentVisual = (caption, subCaption, index) => {
    return (
      <div className="speech-bubble" key={index}>
        <img src={profile_data}></img>
        {caption}
        <br />
        <p className="subCaption">{subCaption}</p>
      </div>
    );
  };

  const renderSelectedStepComponent = (currentStep) => {
    return stepDefinations.map((item, index) => {
      return index == currentStep ? item.renderComponent : undefined;
    });
  };

  const proceed = () => {
    if (currentStep === 0 && module === "user") {
      savePersonalDetails();
    }
    setCompletedStep(currentStep);
    setCurrentStep(currentStep + 1);
  };

  const back = () => {
    setCurrentStep(currentStep > 0 ? currentStep - 1 : 0);
    currentStep > 0 && setHideBackButton(true);
  };

  const isFunction = typeof handleClose === "function";

  return (
    <>
      <Box sx={stepperStyle().stepperBoxAppointment}>
        <Grid container>
          <Grid item md={3} sx={{ borderRight: "1px solid rgba(0, 0, 0, 0.04)", backgroundColor: "#fff !important" }}>
            {stepManager(completedStep, currentStep)}
          </Grid>
          <Grid item md={9} sx={{ position: "relative" }}>
            <Box sx={stepperStyle().stepperStepsColumn}>
              {isFunction && (
                <Box sx={stepperStyle().stepperCloseButtonsRight}>
                  <IconButton onClick={handleClose} aria-label="close">
                    <CloseIcon />
                  </IconButton>
                </Box>
              )}
              {renderSelectedStepComponent(currentStep)}
              <Box sx={stepperStyle().stepperButtonsRightAppointment}>
                {showBackButton && !hideBackButton && (
                  <Button sx={stepperStyle().backButtonsAppointment} onClick={back} disabled={currentStep <= 0}>
                    {locales[language].BACK}
                  </Button>
                )}
                {currentStep === 0 && showBackButton && (
                  <Button sx={stepperStyle().backButtonsAppointment} onClick={() => handleStepOneBackButton()}>
                    {locales[language].BACK}
                  </Button>
                )}
                {isLoading ? (
                  <Button sx={stepperStyle().proceedButtonsAppointment}>
                    <CircularProgress color="inherit" size={22} />
                  </Button>
                ) : currentStep === stepDefinations?.length - 1 && isShowNextButton ? (
                  <Button sx={stepperStyle().proceedButtonsAppointmentNew} onClick={() => submitButtonCallBack()}>
                    {submitButtonText}
                  </Button>
                ) : (
                  isShowNextButton && (
                    <Button
                      sx={stepperStyle().proceedButtonsAppointmentNew}
                      onClick={() => submitButtonCallBack(proceed)} // proceed
                      disabled={currentStep >= stepDefinations.length - 1}
                    >
                      {currentStep === 0 ? locales[language].ADD_TO_APPOINTMENTLINE : locales[language].SELECT}
                    </Button>
                  )
                )}
              </Box>
            </Box>
            {/* for the future scope kept this code commented */}
            {/* <Grid item lg={12} md={12}>
              <Box sx={stepperStyle().stepperButtonsRight}>
                {showBackButton && !hideBackButton && (
                  <Button sx={stepperStyle().backButtons} onClick={back} disabled={currentStep <= 0}>
                    {locales[language].BACK}
                  </Button>
                )}
                {currentStep === 0 && showBackButton && (
                  <Button sx={stepperStyle().backButtons} onClick={() => handleStepOneBackButton()}>
                    {locales[language].BACK}
                  </Button>
                )}
                {isLoading ? (
                  <Button sx={stepperStyle().proceedButtons}>
                    <CircularProgress color="inherit" size={22} />
                  </Button>
                ) : currentStep === stepDefinations?.length - 1 && isShowNextButton ? (
                  <Button sx={stepperStyle().proceedButtons} onClick={() => submitButtonCallBack()}>
                    {submitButtonText}
                  </Button>
                ) : (
                  isShowNextButton && (
                    <Button
                      sx={stepperStyle().proceedButtons}
                      onClick={() => submitButtonCallBack(proceed)} // proceed
                      disabled={currentStep >= stepDefinations.length - 1}
                    >
                      {currentStep === 0 ? locales[language].ADD_TO_APPOINTMENTLINE : locales[language].SELECT}
                    </Button>
                  )
                )}
              </Box>
            </Grid> */}
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default Stepper;

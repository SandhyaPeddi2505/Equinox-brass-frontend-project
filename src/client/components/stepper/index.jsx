import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { locales } from "@translations";
import profile_data from "@assets/images/svg/profile_data.svg";
import stepperStyle from "../CommonStyleConstants";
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
  isLoading
}) {
  const [completedStep, setCompletedStep] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  
  useEffect(() => {
    setCompletedStep(0);
    setCurrentStep(0);
    setCurrentStepInParent instanceof Function && setCurrentStepInParent(0);
    //setCurrentStepInParent(0);
  }, []);

  useEffect(() => {}, [completedStep, open]);

  useEffect(() => {
    setCurrentStepInParent instanceof Function && setCurrentStepInParent(currentStep);
    //setCurrentStepInParent(currentStep);
  }, [currentStep]);

  const stepManager = (completedStep, currentStep) => {
    return stepDefinations.map((item, index) => {
      return currentStep === item?.stepCount
        ? stepCurrentVisual(item?.caption, index)
        : item?.stepCount < currentStep
        ? stepDoneVisual(item?.caption, index)
        : stepNotActive(item?.caption, index);
    });
  };

  const stepDoneVisual = (caption, index) => {
    return (
      <div className="stepDone" key={index}>
        <Typography variant="p" className="doneTitle">
          {caption}
        </Typography>
        <div className="circle">
          <DoneIcon className="doneIcon" />
        </div>
      </div>
    );
  };

  const stepNotActive = (caption, index) => {
    return (
      <div className="stepUntouched" key={index}>
        <Typography variant="p" className="doneTitle">
          {caption}
        </Typography>
      </div>
    );
  };

  const stepCurrentVisual = (caption, index) => {
    return (
      <div className="speech-bubble" key={index}>
        <img src={profile_data}></img>
        {caption}
      </div>
    );
  };

  const renderSelectedStepComponent = (currentStep) => {
    return stepDefinations.map((item) => {
      return item?.stepCount == currentStep ? item.renderComponent : undefined;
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
  };

  const isFunction = typeof handleClose === "function";

  return (
    <>
      <Box sx={stepperStyle().stepperBox}>
        <Grid container>
          <Grid item md={3} sx={stepperStyle().stepperGridBorderRight}>
            {stepManager(completedStep, currentStep)}
          </Grid>
          <Grid item md={9}>
            <Box sx={stepperStyle().stepperStepsColumn}>
              {isFunction && (
                <Box sx={stepperStyle().stepperCloseButtonsRight}>
                  <IconButton onClick={handleClose} aria-label="close">
                    <CloseIcon />
                  </IconButton>
                </Box>
              )}
              {renderSelectedStepComponent(currentStep)}
            </Box>
            <Grid item lg={12}>
              <Box sx={stepperStyle().stepperButtonsRight}>
                {showBackButton && (
                  <Button sx={stepperStyle().backButtons} onClick={back} disabled={currentStep <= 0}>
                    {locales[language].BACK}
                  </Button>
                )}
                {isLoading ? <Button sx={stepperStyle().proceedButtons}>
                    <CircularProgress color="inherit" size={22} />
                  </Button> : currentStep === stepDefinations?.length - 1 ? (
                    <Button sx={stepperStyle().proceedButtons} onClick={() => submitButtonCallBack()}>
                      {submitButtonText}
                    </Button>
                  ) : (
                    <Button
                      sx={stepperStyle().proceedButtons}
                      onClick={() => submitButtonCallBack(proceed)} //proceed
                      disabled={currentStep >= stepDefinations.length - 1}
                    >
                      {locales[language].PROCEED}
                    </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default Stepper;
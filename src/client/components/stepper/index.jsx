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
import stepperStyle from "../CommonStyleConstants";
import { useSelector } from "react-redux";
import { Divider, FormControlLabel, Switch } from "@mui/material";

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
  title,
  setSubServiceGroupCheckbox,
  showSwitchBtn
}) {
  const [completedStep, setCompletedStep] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [hideBackButton, setHideBackButton] = useState(true);

  useEffect(() => {
    setCompletedStep(0);
    setCurrentStep(0);
    setCurrentStepInParent instanceof Function && setCurrentStepInParent(0);
  }, []);

  useEffect(() => {}, [completedStep, open]);

  useEffect(() => {
    setCurrentStepInParent instanceof Function && setCurrentStepInParent(currentStep);
    currentStep > 0 && setHideBackButton(false);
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
      <Box sx={stepperStyle().stepperBox}>
        <Grid container>
          <Grid item md={3} sx={stepperStyle().stepperGridBorderRight}>
            {stepManager(completedStep, currentStep)}
          </Grid>
          <Grid item md={9}>
            <Box sx={stepperStyle().stepperStepsColumn}>
              {isFunction && currentStep === 0 && (
                <>
                  <Box sx={stepperStyle().stepperHeaderBox}>
                    <Typography sx={stepperStyle().stepperTitleProp}>{title}</Typography>
                    <Box>
                      {showSwitchBtn && (
                        <FormControlLabel
                          sx={{ color: "#2C2E48", fontSize: "12px", fontFamily: "Poppins", fontWeight: "400" }}
                          onChange={(e) => setSubServiceGroupCheckbox(e.target.checked)}
                          value="end"
                          control={<Switch color="primary" sx={stepperStyle().switchBtnStyle} />}
                          label="Create as sub service group"
                          labelPlacement="end"
                        />
                      )}
                      <IconButton onClick={handleClose} aria-label="close" sx={{ marginRight: "21px" }}>
                        <CloseIcon />
                      </IconButton>
                    </Box>
                  </Box>
                  <Divider sx={stepperStyle().stepperDivider}></Divider>
                </>
              )}
              {isFunction && currentStep !== 0 && (
                <Box sx={stepperStyle().stepperCloseButtonsRight}>
                  <IconButton onClick={handleClose} aria-label="close">
                    <CloseIcon />
                  </IconButton>
                </Box>
              )}

              {renderSelectedStepComponent(currentStep)}
            </Box>
            <Grid item lg={12} md={12}>
              <Box sx={stepperStyle().stepperButtonsRight}>
                {showBackButton && !hideBackButton && (
                  <Button sx={stepperStyle().backButtons} onClick={back} disabled={currentStep <= 0}>
                    {locales[language].BACK}
                  </Button>
                )}
                {isLoading ? (
                  <Button sx={stepperStyle().proceedButtons}>
                    <CircularProgress color="inherit" size={22} />
                  </Button>
                ) : currentStep === stepDefinations?.length - 1 ? (
                  <Button sx={stepperStyle().proceedButtons} onClick={() => submitButtonCallBack()}>
                    {submitButtonText}
                  </Button>
                ) : (
                  <Button
                    sx={stepperStyle().proceedButtons}
                    onClick={() => submitButtonCallBack(proceed)} // proceed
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

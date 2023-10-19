import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import DoneIcon from "@mui/icons-material/Done";
import Grid from "@mui/material/Grid";
import { locales } from "@translations";
import profile_data from "@assets/images/svg/profile_data.svg";
import stepperStyle from "@components/CommonStyleConstants";
import { useSelector } from "react-redux";

function Stepper({ stepDefinations, submitButtonCallBack, isDisableSubmitButton, setCurrentStep, currentStep }) {
  const [completedStep, setCompletedStep] = useState(0);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  useEffect(() => {
    setCompletedStep(0);
  }, []);

  useEffect(() => {}, [completedStep, open]);

  const stepManager = (completedStep, currentStep) => {
    return stepDefinations.map((item, index) => {
      return currentStep === item?.stepCount
        ? stepCurrentVisual(item?.caption, item.subCaption, index)
        : (item?.stepCount < currentStep && stepDoneVisual(item?.caption, item.subCaption, index)) ||
            stepNotActive(item?.caption, item.subCaption, index);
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
        {/* <img src={profile_data}></img> */}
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
    setCompletedStep(currentStep);
    setCurrentStep(currentStep + 1);
  };

  const back = () => {
    setCurrentStep(currentStep > 0 ? currentStep - 1 : 0);
  };

  return (
    <>
      <Box sx={{ ...stepperStyle().stepperBoxAppointment, minWidth: "unset" }}>
        <Grid container>
          <Grid item md={3} sx={{ borderRight: "1px solid rgba(0, 0, 0, 0.04)", backgroundColor: "#fff !important" }}>
            {stepManager(completedStep, currentStep)}
          </Grid>
          <Grid item md={9} sx={{ position: "relative" }}>
            <Box sx={stepperStyle().stepperStepsColumn}>
              <Box marginX={2}>
                {renderSelectedStepComponent(currentStep)}
                <Box sx={stepperStyle().stepperButtonsRightAppointment}>
                  {currentStep > 0 && (
                    <Button sx={stepperStyle().backButtonsAppointment} onClick={back} disabled={currentStep <= 0}>
                      {locales[language].BACK}
                    </Button>
                  )}

                  <Button
                    sx={stepperStyle().proceedButtonsAppointmentNew}
                    onClick={() => submitButtonCallBack(proceed)} // proceed
                    disabled={isDisableSubmitButton}
                  >
                    {currentStep === 0 ? locales[language].NEXT : locales[language].SAVE}
                  </Button>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default Stepper;

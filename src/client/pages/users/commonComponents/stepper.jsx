import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { Divider } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { locales } from "@translations";
import profile_data from "@assets/images/svg/profile_data.svg";
import { useSelector } from "react-redux";

function Stepper({
  stepDefinations,
  handleClose,
  showBackButton,
  submitButtonText,
  submitButtonCallBack,
  savePersonalDetails,
  module,
  completedStep,
  setCompletedStep,
  currentStep,
  setCurrentStep,
  title
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  useEffect(() => {
    setCompletedStep(0);
    setCurrentStep(0);
  }, []);

  useEffect(() => {
    setCurrentStep(currentStep);
  }, [currentStep]);

  useEffect(() => {}, [completedStep, open]);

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

  const isFunction = typeof handleClose === "function";

  return (
    <>
      <Box sx={CommonStyleConstants().stepperBox}>
        <Grid container>
          <Grid item md={3} sx={CommonStyleConstants().stepperGridBorderRight}>
            {stepManager(completedStep, currentStep)}
          </Grid>
          <Grid item md={9}>
            <Box sx={CommonStyleConstants().stepperStepsColumn}>
              {isFunction && currentStep !== 1 && (
                <>
                  <Box sx={CommonStyleConstants().stepperHeader}>
                    <Typography sx={CommonStyleConstants().titleProp}>{title}</Typography>
                    <IconButton onClick={handleClose} aria-label="close" sx={{ marginRight: "13px" }}>
                      <CloseIcon />
                    </IconButton>
                  </Box>
                  <Divider sx={CommonStyleConstants().stepperDivider}></Divider>
                </>
              )}

              {renderSelectedStepComponent(currentStep)}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default Stepper;

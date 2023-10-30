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
          <Grid item md={12} sx={{ position: "relative" }}>
            <Box sx={stepperStyle().stepperStepsColumn}>
              {renderSelectedStepComponent(currentStep)}
              <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "15px" }}>
                {/* {currentStep > 0 && (
                  <Button sx={stepperStyle().backButtonsAppointment} onClick={back} disabled={currentStep <= 0}>
                    {locales[language].BACK}
                  </Button>
                )} */}

                <Button
                  sx={stepperStyle().proceedButtonsAppointmentNew}
                  onClick={() => submitButtonCallBack(proceed)} // proceed
                  disabled={isDisableSubmitButton}
                >
                  {currentStep === 0 ? locales[language].SELECT : locales[language].UPDATE}
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default Stepper;

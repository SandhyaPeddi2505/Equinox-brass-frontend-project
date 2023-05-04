import React, { useEffect, useState } from "react";
import {
  Grid,
  Typography,
  Dialog,
  Box,
  Button,
  IconButton
} from "@mui/material";
import AddNewServiceForm from "@pages/services/main/AddNewServiceForm"
import DoneIcon from "@mui/icons-material/Done";
import profile_data from "@assets/images/svg/profile_data.svg";
import CloseIcon from '@mui/icons-material/Close';

const stepDefinations = [
  {stepCount: 0, caption: "Details", renderComponent: <AddNewServiceForm/>},
  {stepCount: 1, caption: "Locations", renderComponent: <AddNewServiceForm/>},
  {stepCount: 2, caption: "Add Ons", renderComponent: <AddNewServiceForm/>},
  {stepCount: 3, caption: "Complimentry", renderComponent: <AddNewServiceForm/>}
]

const AddNewServiceDialog = ({open, handleClose}) => {
  const [completedStep, setCompletedStep] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    setCompletedStep(0)
    setCurrentStep(0)
  }, []);

  useEffect(() => {
  }, [completedStep, open]);
  
  const stepManager = (completedStep, currentStep) => {
    return stepDefinations.map((item, index) => {
      return currentStep === item?.stepCount ? stepCurrentVisual(item?.caption, index) : item?.stepCount < currentStep ? stepDoneVisual(item?.caption, index) : stepNotActive(item?.caption, index)
    });
  }

  const stepDoneVisual = (caption, index) => {
    return <div className="stepDone" key={index}>
      <Typography variant="p" className="doneTitle">
        {caption}
      </Typography>
      <div className="circle">
        <DoneIcon className="doneIcon"/>
      </div>
    </div>
  }

  const stepNotActive = (caption, index) => {
    return <div className="stepUntouched" key={index}>
      <Typography variant="p" className="doneTitle">
        {caption}
      </Typography>
    </div>
  }

  const stepCurrentVisual = (caption, index) => {
    return <div class="speech-bubble" key={index}>
      <img src={profile_data}></img>
      {caption}
    </div>
  }

  const renderSelectedStepComponent = (currentStep) => {
    return stepDefinations.map((item) => {
      return item?.stepCount == currentStep ? item.renderComponent : undefined;
    });
  }

  const proceed = () => {
    setCompletedStep(currentStep)
    setCurrentStep(currentStep+1)
  }

  const back = () => {
    ////setCompletedStep(currentStep-1)
    setCurrentStep(currentStep > 0 ? currentStep - 1:0)
  }

  return <>
        <Dialog
          open={open}
          sx={{minWidth: 660}}
          maxWidth="lg"
          onClose={handleClose}
          PaperProps={{
            sx: {
              minHeight: "80vh"
            }
          }}
        >
          <Box component="span" sx={{ m: 2, border: '1px solid rgba(0, 0, 0, 0.04)', minWidth: 660 }}>
            <Grid container>
              <Grid item md={3} sx={{ borderRight: '1px solid rgba(0, 0, 0, 0.04)'}}> 
                {stepManager(completedStep, currentStep)}
              </Grid>
              <Grid item md={9}>
                <Box sx={{ minWidth: 'md', maxWidth: 'lg' }}>
                  <Box display="flex" justifyContent="flex-end">
                    <IconButton
                        edge="start"
                        color="inherit"
                        onClick={handleClose}
                        aria-label="close">
                    <CloseIcon/>
                    </IconButton>
                  </Box>
                  {renderSelectedStepComponent(currentStep)}
                </Box>
                <Grid item lg={12}>
                  <Box display="flex" justifyContent="flex-end">
                    <Button onClick={proceed} disabled={currentStep >= stepDefinations.length - 1}>Proceed</Button>
                    <Button onClick={back} disabled={currentStep <= 0}>Back</Button>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Dialog>
  </>
}

export default AddNewServiceDialog;

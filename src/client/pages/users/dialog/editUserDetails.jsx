import * as React from "react";
import {
  Dialog,
  Grid,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent
} from "@mui/material";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { errorMessage } from "@config/app-config";
const EditUserForms = React.lazy(() => import("./../forms/editUserForm"));
const EditUser = (props) => {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const [userData, setUserData] = React.useState({});
  const handleDelete = () => {};
  const handleClose = () => {
    props.onClose();
  };
  const handleNextStep = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  const handleStep = (selectedStep) => {
    setActiveStep(selectedStep);
  };
  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  const handleReset = () => {
    setActiveStep(0);
  };
  const onError = (data) => {};
  const steps = [
    {
      label: "Edit New User",
      description: ``
    },
    {
      label: "Edit Location & Roles",
      description: ""
    }
  ];
  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Grid container spacing={2}>
          <Grid item lg={3}>
            <Stepper activeStep={activeStep} orientation="vertical">
              {steps.map((step, index) => (
                <Step key={step.label}>
                  <StepLabel
                    onClick={() => handleStep(index)}
                    optional={<Typography variant="h6">{step.label}</Typography>}
                  ></StepLabel>
                  <StepContent>
                    {index === 0 && <img src={addNewUserImg} alt="dashboard-icon" height="154" />}
                    {index === 1 && <img src={addNewUserImg} alt="dashboard-icon" height="154" />}
                  </StepContent>
                </Step>
              ))}
            </Stepper>
          </Grid>
          <Grid item lg={9}>
            <DialogTitle
              id="responsive-dialog-title"
              sx={{
                backgroundColor: (theme) => theme.palette.primary.contrastText
              }}
            >
              <Typography variant="h6">Edit User Details</Typography>
            </DialogTitle>
            <hr></hr>
            {activeStep === 0 && (
              <>
                <EditUserForms
                  handleClose={handleClose}
                  close={props.close}
                  handleNextStep={handleNextStep}
                  getUsersList={props.getUsersList}
                  data={props.data}
                  setUserData={setUserData}
                />
              </>
            )}
            {activeStep === 1 && 
            <>
            <Typography variant="h6">{userData?.firstName} {""}{userData?.lastName}</Typography>
            <Typography>{`Employee ID: ${userData?.userId || errorMessage.notAvailable}`}</Typography>
            <Typography>{`Email: ${userData?.email || errorMessage.notAvailable}`}</Typography>
            <Typography>{`Phone: ${userData?.mobileNo || errorMessage.notAvailable}`}</Typography>
            </>
            }
          </Grid>
        </Grid>
      </Dialog>
    </div>
  );
};

export default EditUser;

import * as React from "react";
import { Dialog, Grid, DialogContent, Typography, Stepper, Step, StepLabel, StepContent } from "@mui/material";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { errorMessage } from "@config/app-config";
const AddNewUserForm = React.lazy(() => import("./../forms/addNewUserForm"));
export default function AddNewUserDialog(props) {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const [userData, setUserData] = React.useState({});
  const handleDelete = () => {};
  const handleClose = () => {
    props.close();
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
      label: "Create New User",
      description: ``
    },
    {
      label: "Assign Location & Roles",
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
            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
              <DialogTitle
                id="responsive-dialog-title"
                sx={{
                  backgroundColor: (theme) => theme.palette.primary.contrastText
                }}
              >
                <Typography variant="h6">{steps[activeStep]?.label}</Typography>
              </DialogTitle>
              <hr></hr>
              {activeStep === 0 && (
                <>
                  <AddNewUserForm
                    handleClose={handleClose}
                    close={props.close}
                    handleNextStep={handleNextStep}
                    getUsersList={props.getUsersList}
                    setUserData={setUserData}
                  />
                </>
              )}
              {activeStep === 1 && (
                <>
                  <Typography variant="h6">{userData?.firstName} {""}{userData?.lastName}</Typography>
                  <Typography>{`Employee ID: ${userData?.userId || errorMessage.notAvailable}`}</Typography>
                  <Typography>{`Email: ${userData?.email || errorMessage.notAvailable}`}</Typography>
                  <Typography>{`Phone: ${userData?.mobileNo || errorMessage.notAvailable}`}</Typography>
                </>
              )}
            </DialogContent>
          </Grid>
        </Grid>
      </Dialog>
    </div>
  );
}

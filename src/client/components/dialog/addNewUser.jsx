import * as React from "react";
import Select, {
  Button,
  Dialog,
  Grid,
  Box,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Paper
} from "@mui/material";

import DialogTitle from "@mui/material/DialogTitle";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
export default function AddNewUserDialog(props) {
  const steps = [
    {
      label: "Create User",
      description: ``
    },
    {
      label: "Assign Location & Roles",
      description: ""
    }
  ];
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const handleClose = () => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <Grid container spacing={2}>
            <Grid item lg={3}>
              <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel optional={index === 2 ? <Typography variant="caption">Last step</Typography> : null}>
                      {step.label}
                    </StepLabel>
                    <StepContent>
                      <Typography>{step.description}</Typography>
                      <Box sx={{ mb: 2 }}>
                        <div>
                          <Button variant="contained" onClick={handleNext} sx={{ mt: 1, mr: 1 }}>
                            {index === steps.length - 1 ? "Finish" : "Continue"}
                          </Button>
                          <Button disabled={index === 0} onClick={handleBack} sx={{ mt: 1, mr: 1 }}>
                            Back
                          </Button>
                        </div>
                      </Box>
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
                <Typography variant="h6">Create new User</Typography>
              </DialogTitle>
              <hr></hr>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
                  <Grid item lg={6}>
                    <TextField id="outlined-basic" label="First Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextField id="outlined-basic" label="Middle Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextField id="outlined-basic" label="Last Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextField id="outlined-basic" label="Email" variant="outlined" fullWidth sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextField id="outlined-basic" label="Email" variant="outlined" fullWidth sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item lg={6}>
                    <DatePicker label="Date of Birth" fullWidth />
                  </Grid>
                </Grid>
              </DialogContent>
              <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
                <Button
                  autoFocus
                  onClick={handleClose}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1
                  }}
                >
                  Cancel
                </Button>
                <Button
                  autoFocus
                  sx={{
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  Proceed
                </Button>
              </DialogActions>
            </Grid>
          </Grid>
        </Paper>
      </Dialog>
    </div>
  );
}

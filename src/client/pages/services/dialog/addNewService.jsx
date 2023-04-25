import * as React from "react";
import Select, {
  Button,
  Dialog,
  Autocomplete,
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
import AddOns from "@pages/services/main/AddOns";
import ComplimentaryService from "@pages/services/main/ComplimentaryService";
import SelectDropdown from "../../../components/select-dropdown";
import DialogTitle from "@mui/material/DialogTitle";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
export default function AddNewServiceDialog(props) {
  const { isOpen } = props;
  const steps = [
    {
      label: "Create Service",
      description: ``
    },
    {
      label: "Add-Ons",
      description: ""
    },
    {
      label: "Complimentary Service",
      description: ``
    },
    {
      label: "Confirm Service Details",
      description: ""
    }
  ];
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleStep = (selectedStep) => {
    setActiveStep(selectedStep);
    console.log(selectedStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const handleClose = () => {};

  const createServiceForm = () => {
    return (
      <>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Create Service
        </Typography>
        <hr></hr>
        <Grid container spacing={2} sx={{ marginBottom: "40px", marginTop: "16px" }}>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="First Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={12}>
            <TextField id="outlined-basic" label="Description" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Base Price" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Preparation Time" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Duration" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Cleanup Time" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={12}>
            <TextField id="outlined-basic" label="Instructions" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
        </Grid>
      </>
    );
  };

  const createAddsOn = () => {
    return (
      <>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Create Add ons for ‘The ultimate’{" "}
        </Typography>
        <hr></hr>
        <Autocomplete
          freeSolo
          sx={{
            marginLeft: "auto",
            minWidth: { lg: "376px", md: "50px", sm: "50px" },
            marginRight: "auto",
            marginTop: "16px"
          }}
          disableClearable
          options={[]}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search Add ons"
              InputProps={{
                ...params.InputProps,
                type: "search"
              }}
            />
          )}
        />
        <AddOns sx={{ marginTop: "16px" }} />
      </>
    );
  };
  const createComplimentaryService = () => {
    return (
      <>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Create Complimentary Service for ‘The ultimate’{" "}
        </Typography>
        <hr></hr>
        <ComplimentaryService sx={{ marginTop: "16px" }} />
      </>
    );
  };
  const confirmServiceDetails = () => {
    return (
      <>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">The Ultimate</Typography>
          <Typography variant="h6">$ 250</Typography>
        </Box>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          orem ipsum dolor sit amet, consectetur adipiscing elit. Sed convallis magna a neque rhoncus, id malesuada nunc
          molestie. Nullam ligula ex, bibendum eget semper at, mattis id justo. Aliquam
        </Typography>
        <hr></hr>
        <Grid container spacing={2} sx={{ marginTop: "16px" }}>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Service Group</Typography>
            <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>Body Treatment</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Duration</Typography>
            <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>50 Min</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Preparation Time</Typography>
            <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>15 Min</Typography>
          </Grid>
          <Grid item lg={3}>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Cleanup Time</Typography>
            <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>15 Min</Typography>
          </Grid>
          <Grid item lg={12}>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Add ons</Typography>
            <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>
              Oxygen Therapy, Collagen Biomatrix Mask, Extraction
            </Typography>
          </Grid>
          <Grid item lg={12}>
            <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Complimentary Service</Typography>
            <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>Music Healing</Typography>
          </Grid>
        </Grid>
      </>
    );
  };
  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={isOpen} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <Grid container spacing={2}>
            <Grid item lg={3}>
              <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel
                      onClick={() => handleStep(index)}
                      optional={
                        index === 0 ? (
                          <Typography variant="h6">Create Service</Typography>
                        ) : index === 1 ? (
                          <Typography variant="h6">Add-Ons</Typography>
                        ) : index === 2 ? (
                          <Typography variant="h6">Complimentary Service</Typography>
                        ) : index === 2 ? (
                          <Typography variant="h6">Confirm Service Details</Typography>
                        ) : null
                      }
                    ></StepLabel>
                    <StepContent>
                      <img src={addNewUserImg} alt="dashboard-icon" height="154" />
                    </StepContent>
                  </Step>
                ))}
              </Stepper>
            </Grid>
            <Grid item lg={9}>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                {activeStep === 0 && createServiceForm()}
                {activeStep === 1 && createAddsOn()}
                {activeStep === 2 && createComplimentaryService()}
                {activeStep === 3 && confirmServiceDetails()}
              </DialogContent>
              <DialogActions sx={{ display: "flex", justifyContent: "end" }}>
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

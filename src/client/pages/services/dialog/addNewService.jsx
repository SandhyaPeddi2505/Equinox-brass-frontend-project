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
import SelectDropdown from "../../../components/select-dropdown";
import DialogTitle from "@mui/material/DialogTitle";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
export default function AddNewServiceDialog(props) {
  const { isOpen } = props;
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

  const handleStep = (selectedStep) => {
    setActiveStep(selectedStep);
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
      <Dialog fullWidth maxWidth="lg" open={isOpen} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <Grid container spacing={2}>
            <Grid item lg={3}>
              <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel
                      onClick={() => handleStep(index)}
                      optional={index === 2 ? <Typography variant="caption">Last step</Typography> : null}
                    >
                      {step.label}
                    </StepLabel>
                    <StepContent>
                      <Typography>{step.description}</Typography>
                      {/* <Box sx={{ mb: 2 }}>
                        <div>
                          <Button variant="contained" onClick={handleNext} sx={{ mt: 1, mr: 1 }}>
                            {index === steps.length - 1 ? "Finish" : "Continue"}
                          </Button>
                          <Button disabled={index === 0} onClick={handleBack} sx={{ mt: 1, mr: 1 }}>
                            Back
                          </Button>
                        </div>
                      </Box> */}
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
                <Typography variant="h6">Create Service</Typography>
                {/* <Typography variant="h6">Create Add ons for ‘The ultimate’ </Typography> */}
                {/* <Typography variant="h6">Create Complimentary Service for ‘The ultimate’ </Typography> */}

                {/* <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="h6">The Ultimate</Typography>
                  <Typography variant="h6">$ 250</Typography>
                </Box>
                <Typography variant="body2">
                  orem ipsum dolor sit amet, consectetur adipiscing elit. Sed convallis magna a neque rhoncus, id
                  malesuada nunc molestie. Nullam ligula ex, bibendum eget semper at, mattis id justo. Aliquam
                </Typography> */}
              </DialogTitle>
              <hr></hr>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                {/* Start of Create Service */}

                <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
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
                    <TextField
                      id="outlined-basic"
                      label="Preparation Time"
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                    />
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

                {/* End of Create Service */}

                {/* Start of Create Add ons for  ‘The ultimate’  */}

                {/* <Autocomplete
                  freeSolo
                  id="free-solo-2-demo"
                  sx={{ marginLeft: "auto", minWidth: { lg: "376px", md: "50px", sm: "50px" }, marginRight: "auto" }}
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
                <Grid container spacing={2}>
                  <Grid item lg={4}></Grid>
                  <Grid item lg={4}></Grid>
                  <Grid item lg={4}></Grid>
                </Grid> */}

                {/* End of Create Add ons for  ‘The ultimate’  */}

                {/* Start of Create Complimentary Service for  ‘The ultimate’   */}

                {/* <Grid container spacing={2}>
                  <Grid item lg={4}></Grid>
                  <Grid item lg={4}></Grid>
                  <Grid item lg={4}></Grid>
                </Grid> */}

                {/* End of Create Complimentary Service for  ‘The ultimate’   */}

                {/* Start of The Ultimate   */}

                <Grid container spacing={2}>
                  <Grid item lg={3}>
                    <Typography sx={{ marginBottom: "12px", fontSize: "12px" }}>Service Group</Typography>
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>
                      Body Treatment
                    </Typography>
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
                    <Typography sx={{ fontWeight: "bold", marginBottom: "12px", fontSize: "12px" }}>
                      Music Healing
                    </Typography>
                  </Grid>
                </Grid>

                {/* End of The Ultimate   */}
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

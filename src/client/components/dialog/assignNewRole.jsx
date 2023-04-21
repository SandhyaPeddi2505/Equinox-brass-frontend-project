import * as React from "react";
import {
  Button,
  Dialog,
  Grid,
  List,
  ListItem,
  DialogActions,
  DialogContent,
  Paper,
  Typography,
  ListItemButton,
  Box,
  Chip,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  IconButton
} from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import DialogTitle from "@mui/material/DialogTitle";

export default function AssignNewRole(props) {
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

  const handleClose = () => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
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
              <Typography variant="h6">Peter Hane</Typography>
            </DialogTitle>
            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  backgroundColor: (theme) => theme.palette.primary.contrastText,
                  marginBottom: "12px"
                }}
              >
                <Typography>
                  User <span>ID 01 238</span>
                </Typography>
                <Typography>Email alien12@xyz.com</Typography>
                <Typography>Gender Male</Typography>
                <Typography>Date of Birth 15 Sep 1997</Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item lg={4}>
                  <Paper
                    variant="outlined"
                    sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, height: "100%" }}
                  >
                    <List>
                      <Typography
                        variant="h6"
                        sx={{
                          color: (theme) => theme.palette.header.contrastText,
                          borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                          fontWeight: "bold",
                          paddingLeft: "24px"
                        }}
                      >
                        Locations{" "}
                      </Typography>
                    </List>
                    <List
                      sx={{
                        display: "flex",
                        justifyContent: "space-around",
                        borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
                      }}
                    >
                      <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                        <ListItemButton
                          disablePadding
                          disableRipple
                          disableFocusRipple
                          sx={{
                            "&:hover": {
                              bgcolor: "transparent",
                              cursor: "pointer"
                            }
                          }}
                        >
                          Book a visit role
                        </ListItemButton>
                      </ListItem>
                      <ListItem sx={{ justifyContent: "end" }}>
                        <IconButton>
                          <DeleteOutlinedIcon></DeleteOutlinedIcon>
                        </IconButton>
                      </ListItem>
                    </List>

                    <List>
                      <ListItem>
                        <ListItemButton disablePadding>
                          <Button
                            type="submit"
                            sx={{
                              borderColor: (theme) => theme.palette.button.main,
                              borderRadius: "4px",
                              border: 1,
                              bgcolor: (theme) => theme.palette.button.contrastText,
                              color: (theme) => theme.palette.button.main,
                              borderWidth: "1px",
                              width: "100%"
                            }}
                          >
                            Add new location
                          </Button>
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                </Grid>
                <Grid item lg={8}>
                  <Paper
                    variant="outlined"
                    sx={{
                      padding: "24px",
                      height: "100%",
                      backgroundColor: (theme) => theme.palette.primary.contrastText
                    }}
                  >
                    <Box sx={{ display: "flex", marginBottom: "12px" }}>
                      <Typography sx={{ paddingRight: "8px" }}>Location Name</Typography>
                      <Typography sx={{ fontWeight: "bold" }}>Dallas Market Place</Typography>
                    </Box>
                    <Box sx={{ display: "flex", marginBottom: "12px" }}>
                      <Typography sx={{ paddingRight: "8px" }}>Address</Typography>
                      <Typography>2100 N Stemmons Fwy, Dallas, TX 75207, United States</Typography>
                    </Box>
                    <Typography sx={{ marginBottom: "12px" }}>Assigned Roles</Typography>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Chip label="Admin" />
                      <Chip label="Spa Manager" />
                      <Chip label="Practitioner" />
                      <Chip label="Role A" />
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ display: "flex", justifyContent: "end" }}>
              <Button
                autoFocus
                onClick={handleBack}
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleNext}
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
      </Dialog>
    </div>
  );
}

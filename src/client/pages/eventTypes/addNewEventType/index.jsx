import React, { useEffect, lazy, useState } from "react";
import {
  Button,
  Container,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  FormLabel,
  FormControlLabel,
  TextField,
  Typography,
  Switch,
  Radio,
  RadioGroup,
  FormControl
} from "@mui/material";
import { closeSnackBar } from "@redux/slices/global";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme, styled } from "@mui/material/styles";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addTypeDeteailsApiCall, fetchTypeDeteailsApiCall } from "@redux/slices/eventTypeSlice";

export default function AddNewEventTypeDialog(props) {
  const IOSSwitch = styled((props) => <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props}  />)(
    ({ theme }) => ({
      width: 42,
      height: 26,
      padding: 0,
      "& .MuiSwitch-switchBase": {
        padding: 0,
        margin: 2,
        transitionDuration: "300ms",
        "&.Mui-checked": {
          transform: "translateX(16px)",
          color: "#fff",
          "& + .MuiSwitch-track": {
            backgroundColor: "#4F7BD0",
            opacity: 1,
            border: 0
          },
          "&.Mui-disabled + .MuiSwitch-track": {
            opacity: 0.5
          }
        },
        "&.Mui-focusVisible .MuiSwitch-thumb": {
          color: "#33cf4d",
          border: "6px solid #fff"
        },
        "&.Mui-disabled .MuiSwitch-thumb": {
          color: theme.palette.mode === "light" ? theme.palette.grey[100] : theme.palette.grey[600]
        },
        "&.Mui-disabled + .MuiSwitch-track": {
          opacity: theme.palette.mode === "light" ? 0.7 : 0.3
        }
      },
      "& .MuiSwitch-thumb": {
        boxSizing: "border-box",
        width: 22,
        height: 22
      },
      "& .MuiSwitch-track": {
        borderRadius: 26 / 2,
        backgroundColor: theme.palette.mode === "light" ? "#E9E9EA" : "#39393D",
        opacity: 1,
        transition: theme.transitions.create(["background-color"], {
          duration: 500
        })
      }
    })
  );
  const { open, handleClose } = props;
  const dispatch = useDispatch();
  const theme = useTheme();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();
  const onSubmit = (data) => {
    const AddEventTypeObj = {
      basePrice: parseInt(data.basePrice),
      cleanUpTime: parseInt(data.cleanUpTime),
      description: data.description,
      displayName: data.display_name,
      duration: parseInt(data.duration),
      eventServiceType: data.event_service_type,
      instructions: data.instructions,
      maxClient: parseInt(data.maxClient),
      minClient: parseInt(data.minClient),
      name: data.name,
      prepTime: parseInt(data.prepTime),
      remarks: data.remarks,
      isActive: parseInt(data.status),
      orgClientId: 1,
      createdOn: "2023-01-29T00:00:00.000+00:00",
      modifiedOn: null,
      createdBy: 1,
      modifiedBy: null,
      eventCategory: null,
      eventSubCategory: null,
      evetClassification: null,
      eventCode: null,
      complimentaryEventTypeId: null
    };
    dispatch(addTypeDeteailsApiCall(AddEventTypeObj))
      .unwrap()
      .then((resp) => {
        dispatch(fetchTypeDeteailsApiCall());
        dispatch(
          closeSnackBar({
            open: true,
            message: "Record Added Successfully!",
            type: "success"
          })
        );
        handleClose();
      })
      .catch((err) => {
        dispatch(fetchTypeDeteailsApiCall());
      });
      reset()
  };

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography variant="h6">Create Event Type</Typography>
          </DialogTitle>
          <hr></hr>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Container sx={{ textAlign: "end" }}>
              <FormControlLabel control={<IOSSwitch sx={{ m: 1 }}  />} label="Active" />
              <Grid container spacing={3}>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="name"
                    control={control}
                    rules={{
                      required: " Name is required",
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: "Invalid Name" }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Name"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.name}
                        helperText={errors.name ? errors.name.message : null}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={6} md={4}>
                  <Controller
                    name="display_name"
                    control={control}
                    rules={{
                      required: "Display Name is required",
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: "Invalid Display Name" }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Display Name"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.display_name}
                        helperText={errors.display_name ? errors.display_name.message : null}
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={6} md={4}>
                  <Controller
                    name="basePrice"
                    control={control}
                    rules={{
                      required: "Base Price is required",
                      pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-999)" },
                      minLength: { value: 1, message: "Base Price must be at least 0 " },
                      maxLength: { value: 3, message: "Base Price cannot exceed 999 " }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Base Price"
                        variant="outlined"
                        type="number"
                        fullWidth
                        margin="normal"
                        error={!!errors.basePrice}
                        helperText={errors.basePrice ? errors.basePrice.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="minClient"
                    control={control}
                    rules={{
                      required: "Min Client is required",
                      pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-99)" },
                      minLength: { value: 1, message: "Min Client must be at least 0 " },
                      maxLength: { value: 2, message: "Min Client cannot exceed 99 " }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Minimum Clients"
                        variant="outlined"
                        fullWidth
                        type="number"
                        margin="normal"
                        error={!!errors.minClient}
                        helperText={errors.minClient ? errors.minClient.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="maxClient"
                    control={control}
                    rules={{
                      required: "Max Client is required",
                      pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-99)" },
                      minLength: { value: 1, message: "Max Client must be at least 0 " },
                      maxLength: { value: 2, message: "Max Client cannot exceed 99 " }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Maximum Clients"
                        variant="outlined"
                        fullWidth
                        type="number"
                        margin="normal"
                        error={!!errors.maxClient}
                        helperText={errors.maxClient ? errors.maxClient.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="event_service_type"
                    control={control}
                    rules={{
                      required: "Event Service Type is required",
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: "Invalid Event Service Type" }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Event Service Type"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.event_service_type}
                        helperText={errors.event_service_type ? errors.event_service_type.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="eventCategory"
                    control={control}
                    rules={{
                      required: "event Category is required",
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: "Invalid Event Category" }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Event Category"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.eventCategory}
                        helperText={errors.eventCategory ? errors.eventCategory.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="eventSubCategory"
                    control={control}
                    rules={{
                      required: "Event SubCategory is required",
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: "Invalid Event SubCategory" }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Event SubCategory"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.eventSubCategory}
                        helperText={errors.eventSubCategory ? errors.eventSubCategory.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="evetClassification"
                    control={control}
                    rules={{
                      required: " Event Classification is required",
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: "Invalid Event Classification" }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Event Classification"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        error={!!errors.evetClassification}
                        helperText={errors.evetClassification ? errors.evetClassification.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="prepTime"
                    control={control}
                    rules={{
                      required: "Preparation Time is required",
                      pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-99)" },
                      minLength: { value: 1, message: "Preparation Time must be at least 1 " },
                      maxLength: { value: 2, message: "Preparation Time cannot exceed 99 " }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Preparation Time"
                        variant="outlined"
                        fullWidth
                        type="number"
                        margin="normal"
                        error={!!errors.prepTime}
                        helperText={errors.prepTime ? errors.prepTime.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="duration"
                    control={control}
                    rules={{
                      required: "Duration is required",
                      pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-99)" },
                      minLength: { value: 1, message: "Duration must be at least 0 " },
                      maxLength: { value: 2, message: "Duration cannot exceed 99 " }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Duration"
                        variant="outlined"
                        type="number"
                        fullWidth
                        margin="normal"
                        error={!!errors.duration}
                        helperText={errors.duration ? errors.duration.message : null}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="cleanUpTime"
                    control={control}
                    rules={{
                      required: "Cleanup Time is required",
                      pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-99)" },
                      minLength: { value: 1, message: "Cleanup Time  must be at least 0 " },
                      maxLength: { value: 2, message: "Cleanup Time cannot exceed 99 " }
                    }}
                    defaultValue=""
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Cleanup Time"
                        variant="outlined"
                        fullWidth
                        type="number"
                        margin="normal"
                        error={!!errors.cleanUpTime}
                        helperText={errors.cleanUpTime ? errors.cleanUpTime.message : null}
                      />
                    )}
                  />
                </Grid>
              
                {/* <Grid item xs={6} md={1}>
                  <FormControl component="fieldset" error={!!errors.color}>
                    <FormLabel component="legend">Status</FormLabel>
                    <Controller
                      name="status"
                      control={control}
                      rules={{ required: "Please select a Status" }}
                      defaultValue=""
                      render={({ field }) => (
                        <RadioGroup {...field} sx={{ display: "flex" }}>
                          <FormControlLabel value={1} control={<Radio />} label="Active" />
                          <FormControlLabel value={0} control={<Radio />} label="Inactive" />
                        </RadioGroup>
                      )}
                    />
                    {errors.status && <p>{errors.status.message}</p>}
                  </FormControl>
                </Grid> */}
              </Grid>
            </Container>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "end" }}>
            <Button
              autoFocus
              onClick={handleClose}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              autoFocus
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText
              }}
            >
              Save Event 
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </div>
  );
}

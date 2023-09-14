import {
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  Grid,
  TextField,
  Typography
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { addTypeDeteailsApiCall, fetchTypeDeteailsApiCall } from "@redux/slices/eventTypeSlice";

import DialogTitle from "@mui/material/DialogTitle";
import { EVENT_TYPE_VALIDATION } from "@config/app-config";
import React from "react";
import { closeSnackBar } from "@redux/slices/global";
import { useDispatch } from "react-redux";
import { useTheme } from "@mui/material/styles";

export default function AddNewEventTypeDialog(props) {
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
      createdOn: null,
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
        setActive(true);
        handleClose();
      })
      .catch((err) => {
        dispatch(fetchTypeDeteailsApiCall());
      });
    reset();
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
          <Divider></Divider>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Container sx={{ textAlign: "end" }}>
              <Grid container spacing={3}>
                <Grid item xs={6} md={4}>
                  <Controller
                    name="name"
                    control={control}
                    rules={{
                      required: EVENT_TYPE_VALIDATION.name,
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: EVENT_TYPE_VALIDATION.namePattern }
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
                      required: EVENT_TYPE_VALIDATION.displayName,
                      pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: EVENT_TYPE_VALIDATION.displayNamePattern }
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
                      required: EVENT_TYPE_VALIDATION.basePrice,
                      pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.basePricePattern },
                      minLength: { value: 1, message: EVENT_TYPE_VALIDATION.basePriceMinLength },
                      maxLength: { value: 3, message: EVENT_TYPE_VALIDATION.basePriceMaxLength }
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
                      required: EVENT_TYPE_VALIDATION.minClient,
                      pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.minClientPattern },
                      minLength: { value: 1, message: EVENT_TYPE_VALIDATION.minClientMinLength },
                      maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.minClientMaxLength }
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
                      required: EVENT_TYPE_VALIDATION.maxClient,
                      pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.maxClientPattern },
                      minLength: { value: 1, message: EVENT_TYPE_VALIDATION.maxClientMinLength },
                      maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.maxClientMaxLength }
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
                      required: EVENT_TYPE_VALIDATION.event_service_type,
                      pattern: {
                        value: /[a-zA-Z]+([\s][a-zA-Z]+)*/,
                        message: EVENT_TYPE_VALIDATION.event_service_typePattern
                      }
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
                      required: EVENT_TYPE_VALIDATION.eventCategory,
                      pattern: {
                        value: /[a-zA-Z]+([\s][a-zA-Z]+)*/,
                        message: EVENT_TYPE_VALIDATION.eventCategoryPattern
                      }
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
                      required: EVENT_TYPE_VALIDATION.eventSubCategory,
                      pattern: {
                        value: /[a-zA-Z]+([\s][a-zA-Z]+)*/,
                        message: EVENT_TYPE_VALIDATION.eventSubCategoryPattern
                      }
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
                      required: EVENT_TYPE_VALIDATION.evetClassification,
                      pattern: {
                        value: /[a-zA-Z]+([\s][a-zA-Z]+)*/,
                        message: EVENT_TYPE_VALIDATION.evetClassificationPattern
                      }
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
                {/* for the future scope kept this code commented */}
                {/* <Grid item xs={6} md={4}>
                  <Controller
                    name="prepTime"
                    control={control}
                    rules={{
                      required: EVENT_TYPE_VALIDATION.prepTime,
                      pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.prepTimePattern },
                      minLength: { value: 1, message: EVENT_TYPE_VALIDATION.prepTimeMinLength },
                      maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.prepTimetMaxLength }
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
                </Grid> */}
                <Grid item xs={6} md={4}>
                  <Controller
                    name="duration"
                    control={control}
                    rules={{
                      required: EVENT_TYPE_VALIDATION.duration,
                      pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.durationPattern },
                      minLength: { value: 1, message: EVENT_TYPE_VALIDATION.durationMinLength },
                      maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.durationtMaxLength }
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
                      required: EVENT_TYPE_VALIDATION.cleanUpTime,
                      pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.cleanUpTimePattern },
                      minLength: { value: 1, message: EVENT_TYPE_VALIDATION.cleanUpTimeMinLength },
                      maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.cleanUpTimetMaxLength }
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

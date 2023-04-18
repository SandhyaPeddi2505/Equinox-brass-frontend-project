import * as React from "react";
import { Button, Container, Dialog, Grid, DialogActions, DialogContent, TextField, Typography } from "@mui/material";
import { closeSnackBar } from "@redux/slices/global";
import DialogTitle from "@mui/material/DialogTitle";
import { useForm, Controller } from "react-hook-form";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";
import { useDispatch, useSelector } from "react-redux";

import { fetchTypeDeteailsApiCall,editTypeDeteailsApiCall } from "@redux/slices/eventTypeSlice";

export default function EditEventTypeDialog(props) {
  const { editDialogopen, edithandleClose } = props;
  const dispatch = useDispatch();
  const eventTypesData = useSelector((state) => state.eventTypeReducer.idListing.data);

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    values: {
      name: eventTypesData.name,
      display_name: eventTypesData.displayName,
      event_service_type: eventTypesData.eventServiceType,
      description: eventTypesData.description,
      remarks: eventTypesData.remarks,
      instructions: eventTypesData.instructions,
      prepTime: eventTypesData.prepTime,
      cleanUpTime: eventTypesData.cleanUpTime,
      minClient: eventTypesData.minClient,
      maxClient: eventTypesData.maxClient,
      duration: eventTypesData.duration,
      basePrice: eventTypesData.basePrice,
      status: eventTypesData.isActive
    }
  });

  const onSubmit = (data) => {
    const EditEventTypeObj = {
      id:eventTypesData.id,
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

    dispatch(editTypeDeteailsApiCall(EditEventTypeObj))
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
        edithandleClose();
      })
      .catch((err) => {
        dispatch(fetchTypeDeteailsApiCall());
      });
  };
  return (
    <>
      {eventTypesData ? (
        <div>
          <Dialog
            fullWidth
            maxWidth="md"
            open={editDialogopen}
            onClose={edithandleClose}
            aria-labelledby="responsive-dialog-title"
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <DialogTitle
                id="responsive-dialog-title"
                sx={{
                  backgroundColor: (theme) => theme.palette.primary.contrastText
                }}
              >
                <Typography variant="h6">Edit Event Types</Typography>
              </DialogTitle>
              <hr></hr>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                <Container>
                  <Grid container spacing={3}>
                    <Grid item xs={6} md={4}>
                      <Controller
                        name="name"
                        control={control}
                        rules={{
                          required: "Event Type Name is required",
                          pattern: { value: /[a-zA-Z]+([\s][a-zA-Z]+)*/, message: "Invalid Event Type" }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Event Type Name"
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
                        name="description"
                        control={control}
                        rules={{
                          required: "Description is required",
                          minLength: { value: 10, message: "Description must be at least 10 characters long" },
                          maxLength: { value: 200, message: "Description cannot exceed 200 characters" }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Description"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.description}
                            helperText={errors.description ? errors.description.message : null}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={6} md={4}>
                      <Controller
                        name="remarks"
                        control={control}
                        rules={{
                          required: "Remarks is required",
                          minLength: { value: 5, message: "Remarks must be at least 5 characters long" },
                          maxLength: { value: 100, message: "Remarks cannot exceed 100 characters" }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Remarks"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.remarks}
                            helperText={errors.remarks ? errors.remarks.message : null}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={6} md={4}>
                      <Controller
                        name="instructions"
                        control={control}
                        rules={{
                          required: "Instructions is required",
                          minLength: { value: 5, message: "Instructions must be at least 5 characters long" },
                          maxLength: { value: 100, message: "Instructions cannot exceed 100 characters" }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Instructions"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            error={!!errors.instructions}
                            helperText={errors.instructions ? errors.instructions.message : null}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={6} md={4}>
                      <Controller
                        name="prepTime"
                        control={control}
                        rules={{
                          required: "Prep Time is required",
                          pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-99)" },
                          minLength: { value: 1, message: "Prep Time must be at least 1 " },
                          maxLength: { value: 2, message: "Prep Time cannot exceed 99 " }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Prep Time"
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
                        name="cleanUpTime"
                        control={control}
                        rules={{
                          required: "Clean UP Time is required",
                          pattern: { value: /^[0-9.]+$/, message: "Enter inbetween (0-99)" },
                          minLength: { value: 1, message: "Clean UP Time must be at least 0 " },
                          maxLength: { value: 2, message: "Clean UP Time cannot exceed 99 " }
                        }}
                        defaultValue=""
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Clean UP Time"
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
                            label="Min Client"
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
                            label="Max Client"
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
                            label="basePrice"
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
                      <FormControl component="fieldset" error={!!errors.color}>
                        <FormLabel component="legend">Status</FormLabel>
                        <Controller
                          name="status"
                          control={control}
                          rules={{ required: "Please select a Status" }}
                          defaultValue=""
                          render={({ field }) => (
                            <RadioGroup {...field}>
                              <FormControlLabel value={1} control={<Radio />} label="Active" />
                              <FormControlLabel value={0} control={<Radio />} label="Inactive" />
                            </RadioGroup>
                          )}
                        />
                        {errors.status && <p>{errors.status.message}</p>}
                      </FormControl>
                    </Grid>
                  </Grid>
                </Container>
              </DialogContent>
              <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
                <Button
                  autoFocus
                  onClick={edithandleClose}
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
                  Edit Event Type
                </Button>
              </DialogActions>
            </form>
          </Dialog>
        </div>
      ) : (
        ""
      )}
    </>
  );
}

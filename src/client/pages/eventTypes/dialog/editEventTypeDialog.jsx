import * as React from "react";
import {
  Button,
  Container,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  Divider
} from "@mui/material";
import { closeSnackBar } from "@redux/slices/global";
import DialogTitle from "@mui/material/DialogTitle";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { fetchTypeDeteailsApiCall, editTypeDeteailsApiCall } from "@redux/slices/eventTypeSlice";
import { EVENT_TYPE_VALIDATION } from "@config/app-config";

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
      id: eventTypesData.id,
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
              <Divider sx={{ ml: 2, mr: 2 }}></Divider>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                <Container>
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
                          required: EVENT_TYPE_VALIDATION.displayName,
                          pattern: {
                            value: /[a-zA-Z]+([\s][a-zA-Z]+)*/,
                            message: EVENT_TYPE_VALIDATION.displayNamePattern
                          }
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
                        name="description"
                        control={control}
                        rules={{
                          required: EVENT_TYPE_VALIDATION.description,
                          minLength: { value: 10, message: EVENT_TYPE_VALIDATION.descriptionMinLength },
                          maxLength: { value: 200, message: EVENT_TYPE_VALIDATION.descriptionMaxLength }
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
                          required: EVENT_TYPE_VALIDATION.remarks,
                          minLength: { value: 5, message: EVENT_TYPE_VALIDATION.remarksMinLength },
                          maxLength: { value: 100, message: EVENT_TYPE_VALIDATION.remarksMaxLength }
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
                          required: EVENT_TYPE_VALIDATION,
                          minLength: { value: 5, message: EVENT_TYPE_VALIDATION.instructionsMinLength },
                          maxLength: { value: 100, message: EVENT_TYPE_VALIDATION.instructionstMaxLength }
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
                          required: EVENT_TYPE_VALIDATION.prepTime,
                          pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.prepTimePattern },
                          minLength: { value: 1, message: EVENT_TYPE_VALIDATION.prepTimeMinLength },
                          maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.prepTimetMaxLength }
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
                          required: EVENT_TYPE_VALIDATION.cleanUpTime,
                          pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.cleanUpTimePattern },
                          minLength: { value: 1, message: EVENT_TYPE_VALIDATION.cleanUpTimeMinLength },
                          maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.cleanUpTimetMaxLength }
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
                          required: EVENT_TYPE_VALIDATION.minClient,
                          pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.minClientPattern },
                          minLength: { value: 1, message: EVENT_TYPE_VALIDATION.minClientMinLength },
                          maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.minClientMaxLength }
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
                          required: EVENT_TYPE_VALIDATION.maxClient,
                          pattern: { value: /^[0-9.]+$/, message: EVENT_TYPE_VALIDATION.maxClientPattern },
                          minLength: { value: 1, message: EVENT_TYPE_VALIDATION.maxClientMinLength },
                          maxLength: { value: 2, message: EVENT_TYPE_VALIDATION.maxClientMaxLength }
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

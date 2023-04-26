import React from "react";
import {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  Typography,
  TextField,
  Stepper,
  Step,
  StepLabel,
  StepContent
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { useDispatch } from "react-redux";
import { updateUser } from "@redux/slices/users";
import { genders, REGEX, errorMessage, successMessage } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
const editUserForm = (props) => {
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      firstName: props?.data?.firstName,
      lastName: props?.data?.lastName,
      middleName: props?.data?.middleName,
      email: props?.data?.email,
      mobileNo: props?.data?.mobileNo,
      gender: props?.data?.gender
    },
    values: {
      firstName: props?.data?.firstName,
      lastName: props?.data?.lastName,
      middleName: props?.data?.middleName,
      email: props?.data?.email,
      mobileNo: props?.data?.mobileNo,
      gender: props?.data?.gender
    }
  });
  const onSubmit = (data) => {
    const payload = {
      applicationId: 1,
      email: data?.email,
      firstName: data?.firstName,
      middleName: data?.middleName,
      lastName: data?.lastName,
      mobileNo: data?.mobileNo,
      gender: data?.gender,
      userId: props?.data?.userId
    };
    props.setUserData(payload)
    dispatch(updateUser(payload))
      .unwrap()
      .then((response) => {
        props.getUsersList();
        reset(
          {},
          {
            keepValues: true
          }
        );
        props.handleNextStep()
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        reset();
        props.onClose();
      });
  };

  const onError = (data) => {};
  return (
    <form onSubmit={handleSubmit(onSubmit, onError)}>
      <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
        <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
          <Grid item lg={6}>
            <Controller
              name="firstName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="First Name"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.firstName}
                  helperText={errors.firstName ? errors.firstName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="middleName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Middle Name"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.middleName}
                  helperText={errors.middleName ? errors.middleName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="lastName"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Last Name"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.lastName}
                  helperText={errors.lastName ? errors.lastName.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="email"
              control={control}
              rules={{
                required: errorMessage.Required,
                pattern: { value: REGEX.EMAIL, message: errorMessage.validEmail }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.email}
                  helperText={errors.email ? errors.email.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="mobileNo"
              control={control}
              rules={{
                required: errorMessage.Required,
                pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Mobile Number"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  error={!!errors.mobileNo}
                  helperText={errors.mobileNo ? errors.mobileNo.message : null}
                />
              )}
            />
          </Grid>
          <Grid item lg={6}>
            <Controller
              name="gender"
              control={control}
              rules={{
                required: errorMessage.Required
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  id="outlined-select-currency"
                  sx={{ minWidth: "100%", mt: 2 }}
                  select
                  error={!!errors.gender}
                  label={"Gender"}
                  value={String(field?.value)}
                  helperText={errors.gender ? errors.gender.message : null}
                >
                  {genders &&
                    genders.map((option) => (
                      <MenuItem key={option.key} value={option.value} sx={{ minWidth: "100%" }}>
                        {option.label}
                      </MenuItem>
                    ))}
                </TextField>
              )}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
        <Button
          autoFocus
          onClick={props.handleClose}
          sx={{
            borderColor: (theme) => theme.palette.button.main,
            color: (theme) => theme.palette.button.main
          }}
        >
          Cancel
        </Button>
        <Button
          autoFocus
          sx={{
            bgcolor: (theme) => theme.palette.button.main,
            color: (theme) => theme.palette.button.contrastText
          }}
          type="submit"
        >
          Proceed
        </Button>
      </DialogActions>
    </form>
  );
};

export default editUserForm;

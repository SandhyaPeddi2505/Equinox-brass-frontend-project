import * as React from "react";
import {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  Typography,
  List,
  ListItem,
  TextField,
  ListItemButton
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
const EditUser = (props)=> {
  const theme = useTheme();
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
  const handleDelete = () => {};

  const handleClose = () => {
    reset();
    props.onClose();
  };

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
    dispatch(updateUser(payload))
      .unwrap()
      .then((response) => {
        props.getUsersList()
        props.onClose();
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userUpdated,
            type: "success"
          })
        );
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
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Grid container spacing={2}>
          <Grid item lg={3}>
            <List>
              <ListItem>
                <ListItemButton disablePadding sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}>
                  <img src={addNewUserImg} alt="dashboard-icon" height="154" />
                </ListItemButton>
              </ListItem>
            </List>
            <List>
              <ListItem sx={{ color: (theme) => theme.palette.header.contrastText }}>
                <ListItemButton disablePadding sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}>
                  Assign Location & Roles
                </ListItemButton>
              </ListItem>
            </List>
          </Grid>
          <Grid item lg={9}>
            <DialogTitle
              id="responsive-dialog-title"
              sx={{
                backgroundColor: (theme) => theme.palette.primary.contrastText
              }}
            >
              <Typography variant="h6">Edit User Details</Typography>
            </DialogTitle>
            <hr></hr>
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
                  onClick={handleClose}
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
          </Grid>
        </Grid>
      </Dialog>
    </div>
  );
}

export default EditUser;

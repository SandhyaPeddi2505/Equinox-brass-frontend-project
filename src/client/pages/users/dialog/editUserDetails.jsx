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
  ListItemButton
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import TextFieldInput from "@components/textField";
import SelectDropdown from "@components/select-dropdown";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { useDispatch } from "react-redux";
import { updateUser } from "@redux/slices/users";
import { gender, REGEX, errorMessage } from "@config/app-config";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
export default function AddNewUserDialog(props) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const schema = yup.object().shape({
    firstName: yup.string().required(errorMessage.Required).default(props?.data?.firstName),
    middleName: yup.string().required(errorMessage.Required),
    lastName: yup.string().required(errorMessage.Required),
    email: yup.string().matches(REGEX.EMAIL, errorMessage.validEmail).required(errorMessage.Required),
    mobileNo: yup.string().matches(REGEX.PHONE_NUMBER, errorMessage.validPhoneNumber).required(errorMessage.Required),
    gender: yup.string().required(errorMessage.selectGender)
  });
  const { handleSubmit, control, reset } = useForm({
    resolver: yupResolver(schema),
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
      accessLocked: true,
      applicationId: 0,
      email: data.email,
      externalId: "123",
      firstName: data.firstName,
      middleName: data.middleName,
      lastName: data.lastName,
      userId: props?.data?.userId
    };
    dispatch(updateUser(payload))
      .unwrap()
      .then((response) => {
        props.getUsersList()
        .unwrap()
        .then((response)=>{
          props.onClose();
        })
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
                    <TextFieldInput isRequired type={"text"} id={"firstName"} label={"First Name"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput
                      isRequired
                      type={"text"}
                      id={"middleName"}
                      label={"Middle Name"}
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput isRequired type={"text"} id={"lastName"} label={"Last Name"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput isRequired id={"email"} type={"text"} label={"Email"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput
                      isRequired
                      id={"mobileNo"}
                      type={"number"}
                      label={"Mobile Number"}
                      control={control}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <SelectDropdown id={"gender"} label={"Gender"} control={control} options={gender} />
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

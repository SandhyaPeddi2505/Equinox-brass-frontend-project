import * as React from "react";
import Select, {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  List,
  ListItem,
  ListItemButton
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import TextFieldInput from "@components/textField";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useDispatch, useSelector } from "react-redux";
import { createUser } from "@redux/slices/users";
export default function AddNewUserDialog(props) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { handleSubmit, control, reset } = useForm({});
  const handleDelete = () => { };

  const handleClose = () => { };
  const onSubmit = (data) => {
    const payload = {
        accessLocked: true,
        applicationId: 0,
        email: data.email,
        externalId: "123",
        firstName: data.firstName,
        middleName:data.middleName,
        lastName: data.lastName,
        userId: 0
    }
    dispatch(createUser(payload))
    .unwrap()
    .then((response) => {
        // setUserList(response);
        console.log(response);
    }
    );
    console.log(payload, "Payload");
  }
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
              <Typography variant="h6">Create new User</Typography>
            </DialogTitle>
            <hr></hr>
            <form onSubmit={handleSubmit(onSubmit)}>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
                  <Grid item lg={6}>
                    <TextFieldInput isRequired type={"text"} id={"firstName"} label={"First Name"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput isRequired type={"text"} id={"middleName"} label={"Middle Name"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput isRequired type={"text"} id={"lastName"} label={"Last Name"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput isRequired id={"email"} type={"text"} label={"Email"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <TextFieldInput isRequired id={"mobileNo"} type={"number"} label={"Mobile Number"} control={control} />
                  </Grid>
                  <Grid item lg={6}>
                    <Controller
                      name={"dob"}
                      control={control}
                      render={({ field: { value, ...rest }, fieldState: { error } }) => (
                        <DatePicker
                          name={"dob"}
                          sx={{ width: "100%" }}
                          label="Date of Birth"
                          {...rest}
                        />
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
                {/* <Button
                  autoFocus
                  sx={{
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText
                  }}
                  // type="submit"
                >
                  Proceed
                </Button> */}
                <Button
                  type="submit"
                  // variant="contained"
                  // size="large"
                  sx={{
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText
                  }}
                >Proceed</Button>
              </DialogActions>
            </form>
          </Grid>
        </Grid>
      </Dialog>
    </div>
  );
}

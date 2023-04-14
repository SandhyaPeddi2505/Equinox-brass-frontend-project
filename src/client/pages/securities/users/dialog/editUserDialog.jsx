import React, { lazy, useState } from "react";
import { useDispatch } from "react-redux";
import { Box, Grid, Container, FormGroup, Checkbox, FormControlLabel } from "@mui/material";
import TextFieldInput from "@components/textField";
import { useForm, Controller } from "react-hook-form";
import { errorMessage, successMessage } from "@config/app-config";
import { updateUser, userList } from "@redux/slices/users.slice";
import { showSnackBar } from "@redux/slices/global";

// Import components
const DialogPopup = lazy(() => import("@components/dialog"));

//  Global variables
const EditUserDialog = ({ isOpen, onClose, data }) => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      userId: data.userId,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      externalId: data.externalId,
      accessLocked: data.accessLocked
    },
    values: {
      userId: data.userId,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      externalId: data.externalId,
      accessLocked: data.accessLocked
    }
  });
  const onSubmit = (data) => {
    setLoading(true);
    dispatch(updateUser(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userUpdated,
            type: "success"
          })
        );
        dispatch(userList());
        reset();
        setLoading(false);
        onClose();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(userList());
        reset();
        setLoading(false);
        onClose();
      });
  };
  return (
    <DialogPopup
      fullScreen
      title="Update User"
      open={isOpen}
      actions={[{ text: "Save", onClick: handleSubmit(onSubmit), loading: isLoading }]}
      onClose={onClose}
    >
      <Box component="div" sx={{ mt: 6, textAlign: "center" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Container>
            <Grid container spacing={1}>
              <input type="hidden" id={"userId"} hidden />
              <Grid item xs={8} md={6}>
                <TextFieldInput isRequired id={"firstName"} label={"First Name"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <TextFieldInput type={"text"} isRequired id={"lastName"} label={"Last Name"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <TextFieldInput type={"text"} isRequired id={"email"} label={"Email"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <TextFieldInput type={"text"} isRequired id={"externalId"} label={"External Id"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <Controller
                  name={"accessLocked"}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <FormGroup onChange={onChange} value={value}>
                      <FormControlLabel control={<Checkbox checked={value} />} label="Access Locked" />
                    </FormGroup>
                  )}
                  rules={{
                    required: { value: false, message: errorMessage.Required }
                  }}
                />
              </Grid>
            </Grid>
          </Container>
        </form>
      </Box>
    </DialogPopup>
  );
};

export default EditUserDialog;

import React, { useEffect } from "react";
import { TextField, Button, Box, Grid, Container, Backdrop, CircularProgress } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { errorMessage, REDUX_KEYS } from "@config/app-config";
import { updateRegisterMember, clearRegisterUser } from "@redux/slices/registerMember";
import { showSnackBar } from "@redux/slices/global";
import { useDispatch, useSelector } from "react-redux";
import get from "lodash.get";
import BodyHeader from "@components/layout/header/bodyHeader";

const RegisterMember = () => {
  const dispatch = useDispatch();
  const registerMember = useSelector((store) => store[REDUX_KEYS.REGISTER_MEMBER]);
  const { user } = registerMember;
  const { handleSubmit, control } = useForm({
    defaultValues: {
      barCode: get(user, "Barcode") || "",
      lastName: get(user, "LastName") || "",
      email: get(user, "Email") || "",
      password: ""
    }
  });

  useEffect(() => {
    return () => {
      dispatch(clearRegisterUser());
    };
  }, [dispatch]);

  useEffect(() => {
    if (get(registerMember, "success.IsSuccess")) {
      dispatch(
        showSnackBar({
          open: true,
          message: "Member Registered Successfully!",
          type: "success"
        })
      );
    }
  }, [dispatch, registerMember]);

  const onSubmit = (data) => {
    dispatch(updateRegisterMember(data));
  };

  // FOR RENERING FORM FIELDS
  const getFormField = (id, label, pattern, type) => {
    return (
      <Controller
        name={id}
        control={control}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <TextField
            fullWidth
            label={label}
            value={value}
            onChange={onChange}
            type={type}
            error={!!error}
            helperText={error ? error.message : null}
          />
        )}
        rules={{
          required: { value: true, message: errorMessage.Required },
          pattern: { value: pattern?.value, message: pattern?.message }
        }}
      />
    );
  };

  return (
    <>
      <BodyHeader heading="Register Member" sx={{ color: (theme) => theme.primary.contrastText }} />
      <Box component="div" sx={{ mt: 12, textAlign: "center" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Container maxWidth="md">
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                {getFormField("barCode", "Barcode ID*", {}, "text")}
              </Grid>
              <Grid item xs={12} md={6}>
                {getFormField(
                  "lastName",
                  "Last Name*",
                  { value: /^[A-Za-z]+$/i, message: errorMessage.validLastName },
                  "text"
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                {getFormField(
                  "email",
                  "Email*",
                  {
                    value: /^[A-Za-z0-9_!#$%&'*+/=?`{|}~^.-]+@[A-Za-z0-9.-]+$/,
                    message: errorMessage.validEmail
                  },
                  "email"
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                {getFormField(
                  "password",
                  "Password*",
                  {
                    value: /^(?=.*[0-9])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
                    message: errorMessage.validPassword
                  },
                  "password"
                )}
              </Grid>
            </Grid>
          </Container>

          <Box component="div">
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                bgcolor: (theme) => theme.palette.primary.main,
                color: (theme) => theme.palette.primary.contrastText
              }}
            >
              Register
            </Button>
            <Backdrop open={get(registerMember, "loading")}>
              <CircularProgress />
            </Backdrop>
          </Box>
        </form>
      </Box>
    </>
  );
};

export default RegisterMember;

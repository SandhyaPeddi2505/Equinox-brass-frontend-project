import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Button, Box, Grid, Container } from "@mui/material";
import TextFieldInput from "@components/textField";
import SelectDropdown from "../../../components/select-dropdown";
import BodyHeader from "@components/layout/header/bodyHeader";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import FormGroup from "@mui/material/FormGroup";
import Checkbox from "@mui/material/Checkbox";
import { errorMessage } from "@config/app-config";

const CreateMember = () => {
  const { handleSubmit, control } = useForm();
  const onSubmit = (data) => {
    localStorage.setItem("Data", JSON.stringify([data]));
  };

  const prefixes = [
    { key: "1", value: "mr", label: "Mr" },
    { key: "2", value: "mrs", label: "Mrs" },
    { key: "3", value: "ms", label: "Miss" }
  ];
  return (
    <>
      <BodyHeader heading="Register Member" sx={{ color: (theme) => theme.primary.contrastText }} />
      <Box component="div" sx={{ mt: 12, textAlign: "center" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Container maxWidth="md">
            <Grid container spacing={4}>
              <Grid item xs={3} md={2}>
                <SelectDropdown id={"prefix"} control={control} options={prefixes} label="Prefix" />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextFieldInput type={"text"} id={"fname"} label={"firstName"} control={control} />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextFieldInput type={"text"} id={"mname"} label={"middleName"} control={control} />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextFieldInput type={"text"} id={"lname"} label={"lastName"} control={control} />
              </Grid>
              <Grid item xs={8} md={4}>
                <TextFieldInput type={"text"} id={"address"} label={"Address"} control={control} multiline={true} />
              </Grid>
              <Grid item xs={8} md={4}>
                <TextFieldInput type={"number"} id={"phone"} label={"Phone Number"} control={control} />
              </Grid>
              <Grid item xs={6} md={3}>
                <TextFieldInput type={"number"} id={"zipcode"} label={"Zip Code"} control={control} />
              </Grid>
              <Grid item xs={8} md={4}>
                <Controller
                  name={"date-picker"}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <DatePicker label="Date of Birth" onChange={onChange} />
                  )}
                />
              </Grid>

              <Grid item xs={8} md={4}>
                <Controller
                  name={"radio-button"}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <RadioGroup
                      row
                      id="radio=button"
                      aria-labelledby="demo-controlled-radio-buttons-group"
                      name="controlled-radio-buttons-group"
                      value={value}
                      onChange={onChange}
                    >
                      <FormControlLabel value="female" control={<Radio id="radio=button1" />} label="Female" />
                      <FormControlLabel
                        // sx={{ width: "50%" }}
                        value="male"
                        control={<Radio id="radio=button2" />}
                        label="Male"
                      />
                    </RadioGroup>
                  )}
                />
              </Grid>
              <Grid item xs={6} md={3}>
                <Controller
                  name={"checkbox"}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <FormGroup onChange={onChange} value={value}>
                      <FormControlLabel control={<Checkbox />} label="I agree to the terms and conditions" />
                    </FormGroup>
                  )}
                  rules={{
                    required: { value: true, message: errorMessage.Required }
                  }}
                />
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
          </Box>
        </form>
      </Box>
    </>
  );
};

export default CreateMember;

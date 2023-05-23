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
import { errorMessage, sampleCrudRoutes } from "@config/app-config";
import { useDispatch } from "react-redux";
import { createMemberData } from "@redux/slices/sampleCRUD";
import { useNavigate } from "react-router-dom";
import { showSnackBar } from "@redux/slices/global";
import FormLabel from "@mui/material/FormLabel";
const CreateMember = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { handleSubmit, control } = useForm();
  const onSubmit = (data) => {
    dispatch(createMemberData(data));
    dispatch(
      showSnackBar({
        open: true,
        message: "Member Registered Successfully!",
        type: "success"
      })
    );
    navigate("/sample-crud/main-list");
  };

  const prefixes = [
    { key: "1", value: "mr", label: "Mr" },
    { key: "2", value: "mrs", label: "Mrs" },
    { key: "3", value: "ms", label: "Miss" }
  ];
  return (
    <>
      <BodyHeader heading="Register Member" sx={{ color: (theme) => theme.primary.contrastText }} />
      <Box component="div" sx={{ mt: 6, textAlign: "center" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Container>
            <Grid container spacing={3}>
              <Grid item xs={3} md={2}>
                <SelectDropdown id={"prefix"} control={control} options={prefixes} label="Prefix" />
              </Grid>
              <Grid item xs={6} md={4}>
                <TextFieldInput type={"text"} isRequired id={"first_name"} label={"First Name"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <TextFieldInput type={"text"} id={"mname"} label={"Middle Name"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <TextFieldInput type={"text"} isRequired id={"last_name"} label={"Last Name"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <TextFieldInput type={"text"} id={"address"} label={"Address"} control={control} multiline={true} />
              </Grid>
              <Grid item xs={8} md={6}>
                <TextFieldInput type={"number"} id={"phone"} label={"Phone Number"} control={control} />
              </Grid>
              <Grid item xs={6} md={6}>
                <TextFieldInput type={"number"} id={"zipcode"} label={"Zip Code"} control={control} />
              </Grid>
              <Grid item xs={8} md={6}>
                <Controller
                  name={"dob"}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <DatePicker sx={{ width: "100%" }} label="Date of Birth" onChange={onChange} />
                  )}
                />
              </Grid>

              <Grid item xs={8} md={6}>
                <Controller
                  name={"radio-button"}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <>
                      <FormLabel sx={{ float: "left" }} id="demo-radio-buttons-group-label">
                        Gender
                      </FormLabel>
                      <RadioGroup
                        row
                        id="radio=button"
                        aria-labelledby="demo-controlled-radio-buttons-group"
                        name="controlled-radio-buttons-group"
                        value={value}
                        onChange={onChange}
                        sx={{ p: 2 }}
                      >
                        <FormControlLabel value="female" control={<Radio id="radio=button1" />} label="Female" />
                        <FormControlLabel value="male" control={<Radio id="radio=button2" />} label="Male" />
                        <FormControlLabel value="other" control={<Radio id="radio=button2" />} label="Other" />
                      </RadioGroup>
                    </>
                  )}
                />
              </Grid>
              {/* <Grid item xs={6} md={3}></Grid> */}
              <Grid item xs={6} md={6}>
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
                mr: 2,
                bgcolor: (theme) => theme.palette.primary.main,
                color: (theme) => theme.palette.primary.contrastText
              }}
            >
              Register
            </Button>
            <Button
              type="button"
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                ml: 2,
                bgcolor: "grey",
                color: "black"
              }}
              onClick={() => navigate(sampleCrudRoutes.mainPage)}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </Box>
    </>
  );
};

export default CreateMember;

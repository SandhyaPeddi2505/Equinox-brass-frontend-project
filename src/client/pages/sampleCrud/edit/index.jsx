import React, { useEffect } from "react";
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
import { errorMessage, rootPageRoutes, sampleCrudMssage, prefixes } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateMemberData } from "@redux/slices/sampleCRUD";
import { showSnackBar } from "@redux/slices/global";
import FormLabel from "@mui/material/FormLabel";
import { getDateTime, getDateUtc } from "@utils/date";

const SampleCrudEdit = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { handleSubmit, control, reset } = useForm();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("rowData")) || {};
    if (Object.keys(data).length) {
      reset({ ...data, dob: getDateTime(data.dob) });
    }
  }, []);

  const onSubmit = (data) => {
    dispatch(updateMemberData(data));
    dispatch(
      showSnackBar({
        open: true,
        message: sampleCrudMssage.memberSuccess,
        type: "success"
      })
    );
    navigate(rootPageRoutes.SampleCrudEdit + "/main-list");
  };

  return (
    <>
      <BodyHeader heading="Edit Member Details" sx={{ color: (theme) => theme.primary.contrastText }} />
      <Box component="div" sx={{ mt: 6, textAlign: "center" }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Container>
            <Grid container spacing={4}>
              <Grid item xs={3} md={2}>
                <SelectDropdown id={"prefix"} control={control} options={prefixes} label="Prefix" />
              </Grid>
              <Grid item xs={6} md={4}>
                <TextFieldInput type={"text"} id={"first_name"} label={"First Name"} control={control} />
              </Grid>
              <Grid item xs={6} md={6}>
                <TextFieldInput type={"text"} id={"mname"} label={"Middle Name"} control={control} />
              </Grid>
              <Grid item xs={6} md={6}>
                <TextFieldInput type={"text"} id={"last_name"} label={"Last Name"} control={control} />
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
                  render={({ field: { value, ...rest }, fieldState: { error } }) => (
                    <DatePicker
                      value={getDateUtc(value)}
                      name={"dob"}
                      sx={{ width: "100%" }}
                      label="Date of Birth"
                      {...rest}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={8} md={6}>
                <Controller
                  name={"radio-button"}
                  control={control}
                  render={({ field: { value, ...rest }, fieldState: { error } }) => (
                    <>
                      <FormLabel sx={{ float: "left" }}>Gender</FormLabel>
                      <RadioGroup row {...rest} value={String(value)} sx={{ p: 2 }}>
                        <FormControlLabel value="female" control={<Radio />} label="Female" />
                        <FormControlLabel value="male" control={<Radio />} label="Male" />
                        <FormControlLabel value="other" control={<Radio />} label="Other" />
                      </RadioGroup>
                    </>
                  )}
                />
              </Grid>
              <Grid item xs={6} md={5}>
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
                color: (theme) => theme.palette.primary.contrastText,
                textTransform: "capitalize"
              }}
            >
              Update
            </Button>
            <Button
              type="button"
              variant="contained"
              size="large"
              sx={{
                textTransform: "capitalize",
                mt: 2,
                ml: 2,
                bgcolor: "grey",
                color: "black"
              }}
              onClick={() => navigate("/sample-crud/main-list")}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </Box>
    </>
  );
};

export default SampleCrudEdit;

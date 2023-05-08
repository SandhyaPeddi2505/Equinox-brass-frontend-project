import React, { lazy, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Grid,
  Container,
  FormGroup,
  Checkbox,
  FormControlLabel,
  Button,
  Autocomplete,
  TextField
} from "@mui/material";
import TextFieldInput from "@components/textField";
import { useForm, Controller } from "react-hook-form";
import { errorMessage, successMessage } from "@config/app-config";
import { createUser, userList } from "@redux/slices/users.slice";
import { showSnackBar } from "@redux/slices/global";
import { timeSlots } from "@utils/countDownTimer";
import { locales } from "@translations";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import sicon from "@assets/images/svg/sicon.svg";
import siconselected from "@assets/images/svg/siconselected.svg";
// Import components
const DialogPopup = lazy(() => import("@components/dialog"));

//  Global variables
const CreateAvaiablityDialog = ({ isOpen, onClose }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const { handleSubmit, control, reset } = useForm({
    defaultValues: { firstName: "", lastName: "", email: "", externalId: "", accessLocked: false }
  });
  const handleClose = () => {
    onClose();
  };
  const [isStartTimeSet, setStartTime] = useState(false);
  const [isEndTimeSet, setEndTime] = useState(false);
  const onSubmit = (data) => {
    setLoading(true);
    // dispatch(createUser(data))
    //   .unwrap()
    //   .then((resp) => {
    //     dispatch(
    //       showSnackBar({
    //         open: true,
    //         message: successMessage.userCreated,
    //         type: "success"
    //       })
    //     );
    //     dispatch(userList());
    //     reset();
    //     setLoading(false);
    //     onClose();
    //   })
    //   .catch((err) => {
    //     dispatch(
    //       showSnackBar({
    //         open: true,
    //         message: err.message,
    //         type: "error"
    //       })
    //     );
    //     dispatch(userList());
    //     reset();
    //     setLoading(false);
    //     onClose();
    //   });
  };
  const label = { inputProps: { "aria-label": "Checkbox demo" } };

  const daysCheckBoxes = [
    { name: "mondayCheckBox", icon: sicon, iconChecked: siconselected, readOnly: true },
    { name: "tuesdayCheckBox", icon: sicon, iconChecked: siconselected, readOnly: false },
    { name: "wednesdayCheckBox", icon: sicon, iconChecked: siconselected, readOnly: false },
    { name: "thurdayCheckBox", icon: sicon, iconChecked: siconselected, readOnly: false },
    { name: "fridayCheckBox", icon: sicon, iconChecked: siconselected, readOnly: false },
    { name: "saturdayCheckBox", icon: sicon, iconChecked: siconselected, readOnly: false },
    { name: "sundayCheckBox", icon: sicon, iconChecked: siconselected, readOnly: false }
  ];

  const [daysCheckBoxesData, setDaysCheckBoxesData] = useState(daysCheckBoxes);

  useState(() => {
    console.log("CHnaged", daysCheckBoxesData);
  }, [daysCheckBoxesData]);

  const handleRepeatClick = (type) => {
    if (type === "workWeek")
      setDaysCheckBoxesData((daysCheckBoxesData) =>
        daysCheckBoxesData.map((dayCheckBox) => {
          return ["saturdayCheckBox", "sundayCheckBox"].includes(dayCheckBox.name)
            ? { ...dayCheckBox, readOnly: true }
            : dayCheckBox;
        })
      );
    else if (type === "daily")
      setDaysCheckBoxesData((daysCheckBoxesData) =>
        daysCheckBoxesData.map((dayCheckBox) => {
          return { ...dayCheckBox, readOnly: true };
        })
      );
  };

  return (
    <DialogPopup
      fullWidth
      maxWidth="md"
      open={isOpen}
      onClose={handleClose}
      loading={isLoading}
      aria-labelledby="responsive-dialog-title"
      title="Add Availability"
    >
      <Box component="div" sx={{ mt: 6 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={1} sx={{ textAlign: "center" }}>
            <Grid item xs={6} md={4}>
              <Button
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  },
                  marginBottom: "12px"
                }}
              >
                Repeat On
              </Button>
            </Grid>
            <Grid item xs={6} md={4}>
              <Button
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  },
                  marginBottom: "12px"
                }}
                onClick={() => handleRepeatClick("workWeek")}
              >
                Repeat Work Week
              </Button>
            </Grid>
            <Grid item xs={6} md={4}>
              <Button
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.contrastText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  },
                  marginBottom: "12px"
                }}
                onClick={() => handleRepeatClick("daily")}
              >
                Repeat Daily
              </Button>
            </Grid>
          </Grid>

          <Grid container spacing={1} sx={{ textAlign: "center" }}>
            {daysCheckBoxesData.map((dayCheckBox, idx) => {
              return (
                <Controller
                  key={idx}
                  name={dayCheckBox.name}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    // <FormGroup onChange={onChange} value={value}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          icon={<img src={dayCheckBox.icon} />}
                          checkedIcon={<img src={dayCheckBox.iconChecked} />}
                          disabled={dayCheckBox.readOnly}
                        />
                      }
                      {...label}
                    />
                    // </FormGroup>
                  )}
                />
              );
            })}
          </Grid>
          {/* <Grid container spacing={1}>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
              <Controller
                control={control}
                name={"startTime"}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    freeSolo
                    options={timeSlots}
                    onChange={(event, values) => {
                      onChange(values);
                      values ? setStartTime(true) : setStartTime(false);
                    }}
                    value={value}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={locales[language].START_TIME}
                        variant="outlined"
                        onChange={onChange}
                        sx={{ width: 180, marginRight: "12px" }}
                      />
                    )}
                  />
                )}
              />

              <Controller
                control={control}
                name={"endTime"}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    freeSolo
                    options={timeSlots}
                    onChange={(event, values) => {
                      onChange(values);
                      values ? setEndTime(true) : setEndTime(false);
                    }}
                    value={value}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={locales[language].END_TIME}
                        variant="outlined"
                        onChange={onChange}
                        sx={{ width: 180, marginRight: "12px" }}
                      />
                    )}
                  />
                )}
              />
            </Box>
          </Grid> */}
        </form>
      </Box>
    </DialogPopup>
  );
};

export default CreateAvaiablityDialog;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Typography, TextField, Grid, Box, InputLabel, Select, MenuItem, FormControl, Button } from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { createServiceDetails } from "@redux/slices/serviceDetails";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { useForm, Controller } from "react-hook-form";
import { locales } from "@translations";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import InputAdornment from "@mui/material/InputAdornment";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const AddNewServiceForm = ({ serviceGroup, handleClose, setLoading }) => {
  const [groupId, setGroupId] = useState(0);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: "",
      serviceGroupId: "",
      description: "",
      serviceType: "regular",
      basePrice: null,
      serviceCode: "",
      isPricingByLocation: null,
      duration: null,
      preparationTime: null,
      cleanUpTime: null,
      instructions: "",
      locationDefault: null,
      addOns: null,
      complementaryServices: null
    }
  });

  const handleChange = (event) => {
    setGroupId(event.target.value);
  };

  const onSubmit = (data) => {
    setLoading(true);
    dispatch(createServiceDetails(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_CREATED,
            type: "success"
          })
        );
        dispatch(getServiceGroups());
        reset();
        setLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(getServiceGroups());
        setLoading(false);
      });
  };

  return (
    <>
      <Box sx={{ m: 2 }}>
        <Typography variant="h6" sx={{ marginBottom: "8px" }}>
          {locales[language].CREATE_SERVICE}
        </Typography>
        <hr></hr>

        <FormGroup>
          <FormControlLabel control={<Checkbox />} label={locales[language].ADDON_SERVICES} />
        </FormGroup>
        <Grid container spacing={2} sx={{ marginBottom: "20px", marginTop: "8px" }}>
          <Grid item lg={6}>
            <Controller
              name="serviceGroupId"
              control={control}
              rules={{ required: "Group Required" }}
              render={({ field: { onChange, value } }) => (
                <FormControl sx={{ width: "100%" }}>
                  <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_GROUP}</InputLabel>
                  <Select
                    labelId="serviceGroupId-helper-label"
                    value={groupId}
                    label={locales[language].SERVICE_GROUP}
                    onChange={(value) => {
                      onChange(value);
                      handleChange(value);
                    }}
                  >
                    <MenuItem value={0}>
                      <em>None</em>
                    </MenuItem>
                    {serviceGroup?.map((item) => {
                      return <MenuItem value={item?.id}>{item?.name}</MenuItem>;
                    })}
                  </Select>
                </FormControl>
              )}
            />
            {errors.serviceGroupId && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].GROUP_REQUIRE}
              </Typography>
            )}
          </Grid>
          <Grid item lg={6}>
            <TextField
              label={locales[language].NAME}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              {...register("name", { required: true })}
            />
            {errors.name && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].NAME_REQUIRE}
              </Typography>
            )}
          </Grid>
          <Grid item lg={12}>
            <TextField
              label={locales[language].DESCRIPTION}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              {...register("description", { required: true })}
            />
            {errors.description && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].DESCRIPTION_REQUIRE}
              </Typography>
            )}
          </Grid>
          <Grid item lg={6}>
            <TextField
              label={locales[language].BASE_PRICE}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AttachMoneyIcon />
                  </InputAdornment>
                )
              }}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              {...register("basePrice", { required: true, min: 0 })}
            />
            {errors.basePrice && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].BASEPRICE_REQUIRE}
              </Typography>
            )}
          </Grid>
          <Grid item lg={6}>
            <TextField
              label={locales[language].PREPARATION_TIME}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <AccessTimeIcon />
                  </InputAdornment>
                )
              }}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              {...register("preparationTime", { required: true, min: 0 })}
            />
            {errors.preparationTime && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].PREPARATION_REQUIRE}
              </Typography>
            )}
          </Grid>
          <Grid item lg={6}>
            <TextField
              label={locales[language].DURATION}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <AccessTimeIcon />
                  </InputAdornment>
                )
              }}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              {...register("duration", { required: true, min: 0 })}
            />
            {errors.duration && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].DURATION_REQUIRE}
              </Typography>
            )}
          </Grid>
          <Grid item lg={6}>
            <TextField
              label={locales[language].CLEANUP_TIME}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <AccessTimeIcon />
                  </InputAdornment>
                )
              }}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              {...register("cleanUpTime", { required: true, min: 0 })}
            />
            {errors.cleanUpTime && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].CLEANUP_TIME_REQUIRED}
              </Typography>
            )}
          </Grid>
          <Grid item lg={12}>
            <TextField
              label={locales[language].INSTRUCTIONS}
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
              {...register("instructions", { required: true })}
            />
            {errors.instructions && (
              <Typography sx={{ color: (theme) => theme.palette.error.main }}>
                {locales[language].INSTRUCTION_REQUIRED}
              </Typography>
            )}
          </Grid>
          <Grid item lg={12}>
            <Button
              autoFocus
              onClick={handleClose}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main,
                border: 1
              }}
            >
              {locales[language].CANCEL}
            </Button>
            <Button
              autoFocus
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
              onClick={handleSubmit(onSubmit)}
            >
              {locales[language].SAVE_CHANGES}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddNewServiceForm;

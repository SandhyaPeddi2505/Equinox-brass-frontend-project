import { Box, Divider, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography } from "@mui/material";
import React, { useState } from "react";

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import Checkbox from "@mui/material/Checkbox";
import { Controller } from "react-hook-form";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import InputAdornment from "@mui/material/InputAdornment";
import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const AddNewServiceForm = ({ serviceGroup, control, errors, register }) => {
  const [groupId, setGroupId] = useState(0);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const handleChange = (event) => {
    setGroupId(event.target.value);
  };

  return (
    <>
      <Box>
        <Typography sx={ServiceStyles().stepperTitle}>{locales[language].CREATE_SERVICE}</Typography>
        <Divider></Divider>
        <FormGroup>
          <FormControlLabel
            control={
              <Controller
                name="serviceType"
                control={control}
                render={({ field: props }) => (
                  <Checkbox {...props} checked={props.value} onChange={(e) => props.onChange(e.target.checked)} />
                )}
              />
            }
            label={locales[language].ADDONS}
          />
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
                      return <MenuItem value={item?.serviceGroupId}>{item?.serviceGroupName}</MenuItem>;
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
                endAdornment: (
                  <InputAdornment position="end">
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
        </Grid>
      </Box>
    </>
  );
};

export default AddNewServiceForm;

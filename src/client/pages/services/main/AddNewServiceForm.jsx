import React from "react";
import { useSelector } from "react-redux";
import { Box, Divider, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography, Switch } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import Checkbox from "@mui/material/Checkbox";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { Controller } from "react-hook-form";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import InputAdornment from "@mui/material/InputAdornment";

import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";

const AddNewServiceForm = ({ serviceGroup, control, errors, register, setIsAddOn, isAddOn, groupId, setGroupId, subServiceGroupCheckbox }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleChange = (event) => {
    setGroupId(event.target.value);
  };
  return (
    <>
      <Box>
        <FormGroup>
          {!subServiceGroupCheckbox && (
            <FormControlLabel
              control={
                <Controller
                  name="serviceType"
                  control={control}
                  value={isAddOn}
                  render={({ field: props }) => (
                    <Checkbox
                      {...props}
                      onChange={(e) => {
                        props.onChange(e.target.checked);
                        setIsAddOn(e.target.checked);
                      }}
                      checked={isAddOn}
                      sx={ServiceStyles().checkBoxStyle}
                    />
                  )}
                />
              }
              label={locales[language].ADDONSERVICE}
            />
          )}
        </FormGroup>
        <Grid container spacing={2} sx={{ marginBottom: "20px", marginTop: "8px" }}>
          <Grid item lg={6} md={6} mb={2}>
            <Controller
              name="serviceGroupId"
              control={control}
              defaultValue={groupId}
              rules={{ required: "Group Required" }}
              render={({ field: { onChange, value } }) => (
                <FormControl sx={{ width: "100%" }}>
                  <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_GROUP}</InputLabel>
                  <Select
                    disabled={subServiceGroupCheckbox}
                    labelId="serviceGroupId-helper-label"
                    value={groupId}
                    label={locales[language].SERVICE_GROUP}
                    onChange={(value) => {
                      onChange(value);
                      handleChange(value);
                    }}
                    MenuProps={CommonStyleConstants().selectDropDownBG}
                  >
                    {serviceGroup?.map((item) => {
                      return (
                        <MenuItem
                          key={item?.serviceGroupId}
                          value={item?.serviceGroupId}
                          selected={item?.serviceGroupId === groupId}
                          sx={CommonStyleConstants().selectListItem}
                        >
                          {item?.serviceGroupName}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </FormControl>
              )}
            />
            {errors.serviceGroupId && (
              <Typography sx={ServiceStyles().errorMessage}>{locales[language].GROUP_REQUIRE}</Typography>
            )}
          </Grid>
          <Grid item lg={6} md={6} mb={2}>
            <TextField
              label={locales[language].NAME}
              variant="outlined"
              fullWidth
              {...register("name", { required: true })}
            />
            {errors.name && <Typography sx={ServiceStyles().errorMessage}>{locales[language].NAME_REQUIRE}</Typography>}
          </Grid>
          <Grid item lg={12} md={12} mb={2}>
            <TextField
              label={locales[language].DESCRIPTION}
              variant="outlined"
              fullWidth
              {...register("description")}
            />
          </Grid>
          {!subServiceGroupCheckbox && (
            <>
            <Grid item lg={6} md={6} mb={2}>
                <TextField
                  label={locales[language].SKU}
                  variant="outlined"
                  fullWidth
                  {...register("eventCode", { required: true, min: 0 })}
                />
                {errors.eventCode && (
                  <Typography sx={ServiceStyles().errorMessage}>{locales[language].SKU_REQUIRE}</Typography>
                )}
              </Grid>
              <Grid item lg={6} md={6} mb={2}>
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
                  {...register("basePrice", { required: true, min: 0 })}
                />
                {errors.basePrice && (
                  <Typography sx={ServiceStyles().errorMessage}>{locales[language].BASEPRICE_REQUIRE}</Typography>
                )}
              </Grid>
              <Grid item lg={6} md={6} mb={2}>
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
                  {...register("preparationTime", { required: true, min: 0 })}
                />
                {errors.preparationTime && (
                  <Typography sx={ServiceStyles().errorMessage}>{locales[language].PREPARATION_REQUIRE}</Typography>
                )}
              </Grid>
              <Grid item lg={6} md={6} mb={2}>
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
                  {...register("duration", { required: true, min: 0 })}
                />
                {errors.duration && (
                  <Typography sx={ServiceStyles().errorMessage}>{locales[language].DURATION_REQUIRE}</Typography>
                )}
              </Grid>
              <Grid item lg={6} md={6} mb={2}>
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
                  {...register("cleanUpTime", { required: true, min: 0 })}
                />
                {errors.cleanUpTime && (
                  <Typography sx={ServiceStyles().errorMessage}>{locales[language].CLEANUP_TIME_REQUIRED}</Typography>
                )}
              </Grid>
              <Grid item lg={12} md={12} mb={2}>
                <TextField
                  label={locales[language].INSTRUCTIONS}
                  variant="outlined"
                  fullWidth
                  {...register("instructions")}
                />
              </Grid>
            </>
          )}
        </Grid>
      </Box>
    </>
  );
};

export default AddNewServiceForm;

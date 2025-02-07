import {
  Box,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
  Typography
} from "@mui/material";
import { REGEX } from "@config/app-config";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PercentIcon from "@mui/icons-material/Percent";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import Checkbox from "@mui/material/Checkbox";
import CloseIcon from "@mui/icons-material/Close";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { Controller } from "react-hook-form";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import InputAdornment from "@mui/material/InputAdornment";
import React from "react";
import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const AddNewServiceForm = ({
  serviceGroup,
  control,
  errors,
  handleClose,
  register,
  setIsAddOn,
  isAddOn,
  groupId,
  showSwitchBtn,
  setSubServiceGroupCheckbox,
  setGroupId,
  subServiceGroupCheckbox,
  selectedGroupId
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleChange = (event) => {
    setGroupId(event.target.value);
  };

  return (
    <Box>
      <Box sx={ServiceStyles().createServiceHeaderBox}>
        <Typography sx={ServiceStyles().createServiceTitle}>{locales[language].CREATE_SERVICE}</Typography>
        <Box>
          {showSwitchBtn && (
            <FormControlLabel
              sx={ServiceStyles().createServiceSwitchText}
              onChange={(e) => setSubServiceGroupCheckbox(e.target.checked)}
              value="end"
              control={<Switch color="primary" sx={ServiceStyles().switchBtnStyle} />}
              label="Create as sub service group"
              labelPlacement="end"
            />
          )}
          <IconButton onClick={handleClose} aria-label="close" sx={ServiceStyles().createServiceIconClose}>
            <CloseIcon sx={ServiceStyles().createServiceClose} />
          </IconButton>
        </Box>
      </Box>
      <Divider sx={ServiceStyles().createServiceDivider}></Divider>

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
                    disableRipple
                    disableElevation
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
            label={
              <span style={{ fontWeight: "600", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}>
                {locales[language].ADDONSERVICE}
              </span>
            }
          />
        )}
      </FormGroup>
      <Grid container spacing={2} sx={{ marginBottom: "20px", marginTop: "-2px" }}>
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
                  value={groupId === 0 ? selectedGroupId : groupId}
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
          <TextField label={locales[language].DESCRIPTION} variant="outlined" fullWidth {...register("description")} />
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
            {/* for the future scope kept this code commented */}
            {/* <Grid item lg={6} md={6} mb={2}>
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
            </Grid> */}
            {/* <Grid item lg={6} md={6} mb={2}>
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
            </Grid> */}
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
                onKeyDown={(event) => {
                  const key = event.key;
                  if (key === "Backspace" || key === "Delete") {
                    return;
                  }
                  if (!REGEX.ONLY_NUMBER.test(key)) {
                    event.preventDefault();
                  }
                }}
              />
              {errors.duration && (
                <Typography sx={ServiceStyles().errorMessage}>{locales[language].DURATION_REQUIRE}</Typography>
              )}
            </Grid>
            {!isAddOn && (
              <>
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
                    {...register("cleanUpTime", { required: false, min: 0 })}
                    onKeyDown={(event) => {
                      const key = event.key;
                      if (key === "Backspace" || key === "Delete") {
                        return;
                      }
                      if (!REGEX.ONLY_NUMBER.test(key)) {
                        event.preventDefault();
                      }
                    }}
                  />
                  {errors.cleanUpTime && (
                    <Typography sx={ServiceStyles().errorMessage}>{locales[language].CLEANUP_TIME_REQUIRED}</Typography>
                  )}
                </Grid>
                <Grid item lg={6} md={6} mb={2}></Grid>
                <Grid item lg={12} md={12} mb={2}>
                  <Grid container spacing={2}>
                    <Grid item lg={4} md={4} mb={2}>
                      <TextField
                        label={locales[language].GRATUITY_US}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <PercentIcon />
                            </InputAdornment>
                          )
                        }}
                        variant="outlined"
                        fullWidth
                        defaultValue={20}
                        {...register("gratuityUS", { min: 0 })}
                        onKeyDown={(event) => {
                          const key = event.key;
                          if (key === "Backspace" || key === "Delete" || key === "ArrowLeft" || key === "ArrowRight") {
                            return;
                          }
                          if (REGEX.ONLY_NUMBER.test(key) || (key === "." && !event.target.value.includes("."))) {
                            return;
                          }
                          event.preventDefault();
                        }}
                      />
                    </Grid>
                    <Grid item lg={4} md={4} mb={2}>
                      <TextField
                        label={locales[language].GRATUITY_CAN}
                        variant="outlined"
                        fullWidth
                        defaultValue={20}
                        {...register("gratuityCA", { min: 0 })}
                        onKeyDown={(event) => {
                          const key = event.key;
                          if (key === "Backspace" || key === "Delete" || key === "ArrowLeft" || key === "ArrowRight") {
                            return;
                          }
                          if (REGEX.ONLY_NUMBER.test(key) || (key === "." && !event.target.value.includes("."))) {
                            return;
                          }

                          event.preventDefault();
                        }}
                      />
                    </Grid>
                    <Grid item lg={4} md={4} mb={2}>
                      <TextField
                        label={locales[language].GRATUITY_UK}
                        variant="outlined"
                        fullWidth
                        defaultValue={12.5}
                        {...register("gratuityUK", { min: 0 })}
                        onKeyDown={(event) => {
                          const key = event.key;
                          if (key === "Backspace" || key === "Delete" || key === "ArrowLeft" || key === "ArrowRight") {
                            return;
                          }
                          if (REGEX.ONLY_NUMBER.test(key) || (key === "." && !event.target.value.includes("."))) {
                            return;
                          }
                          event.preventDefault();
                        }}
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </>
            )}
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
  );
};

export default AddNewServiceForm;

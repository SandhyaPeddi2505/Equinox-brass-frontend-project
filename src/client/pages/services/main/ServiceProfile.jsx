import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Grid, TextField, FormControl, InputLabel, Select, MenuItem, Checkbox } from "@mui/material";
import { experimentalStyled as styled } from "@mui/material/styles";
import { useForm, Controller } from "react-hook-form";
import FormControlLabel from "@mui/material/FormControlLabel";
import { updateServiceDetails, getServiceDetailsById } from "@redux/slices/serviceDetails";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import ServiceStyles from "./ServicesStyleConstants";
import {getCachedUser} from "@config/msal-auth.js";

const ServiceProfile = ({
  Profile,
  ServiceType,
  ServiceGroupName,
  EditMode,
  formRef,
  selectedGroupId,
  serviceGroupData,
  selectedServiceId
}) => {
  console.log("🖖 ~ file: ServiceProfile.jsx:23 ~ Profile:", Profile);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [groupId, setGroupId] = useState(selectedGroupId);
  const [selectedServiceType, setSelectedServiceType] = useState(ServiceType);
  const [addOnsVal, setAddOnsVal] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (selectedGroupId) {
      setGroupId(selectedGroupId);
    }
  }, [selectedGroupId]);

  const { register, control, handleSubmit } = useForm({
    initialValues: {
      name: "",
      serviceGroupId: 0,
      description: "",
      serviceType: "regular",
      basePrice: 0,
      eventCode: "",
      isPricingByLocation: null,
      duration: 0,
      prepTime: 0,
      cleanupTime: 0,
      instructions: "",
      locationDefault: null,
      addOns: null,
      complementaryServices: null
    }
  });

  const Item = styled(Grid)(({ theme }) => ({
    backgroundColor: "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(3),
    textAlign: "left",
    color: theme.palette.text.secondary
  }));

  const profileData = [
    {
      id: "serviceGroup",
      key: locales[language].SERVICE_GROUP_NAME,
      value: ServiceGroupName || "to be fetched from parent"
    },
    { id: "basePrice", key: locales[language].BEST_PRICE, value: Profile?.basePrice },
    { id: "eventCode", key: locales[language].SERVICE_CODE, value: Profile?.eventCode },
    { id: "duration", key: locales[language].DURATION, value: Profile?.duration },
    { id: "prepTime", key: locales[language].PREPARATION_TIME, value: Profile?.prepTime },
    { id: "cleanupTime", key: locales[language].CLEAN_UP_TIME, value: Profile?.cleanupTime },
    {
      id: "pricingByLocation",
      key: locales[language].PRICING_BY_LOCATION
    },
    { id: "serviceType", key: locales[language].SERVICE_TYPE }
  ];

  const renderItem = (editMode, { id, key, value }) => {
    const renderItemById = (id) => {
      switch (id) {
        case "serviceGroup":
          return groupDropdown();
        case "serviceType":
          return (
            <FormControlLabel
              fullWidth
              control={<Checkbox checked={value} />}
              label={locales[language].ADDON_SERVICES}
            />
          );
        case "pricingByLocation":
          return (
            <FormControlLabel
              fullWidth
              control={<Checkbox checked={value} />}
              label={locales[language].PRICING_BY_LOCATION}
            />
          );
        default:
          return <TextField {...register(id)} id={id} label={key} variant="outlined" fullWidth defaultValue={value} />;
      }
    };

    return editMode ? (
      <Item>{renderItemById(id)}</Item>
    ) : (
      <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
        <Typography sx={ServiceStyles().profileTitle}>{key}</Typography>
        <Typography sx={ServiceStyles().profileContent}>{value}</Typography>
      </Item>
    );
  };

  const onSubmit = (obj) => {
    obj.id = selectedServiceId;
    obj.name = Profile?.name;
    obj.eventGroupId = groupId;
    obj.createdBy = getCachedUser().username;
    obj.basePrice = parseInt(obj.basePrice);
    obj.cleanupTime = parseInt(obj.cleanupTime);
    obj.duration = parseInt(obj.duration);
    obj.prepTime = parseInt(obj.prepTime);

    setLoading(true);
    dispatch(updateServiceDetails(obj))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_UPDATED,
            type: "success"
          })
        );
        dispatch(getServiceDetailsById());
        // reset();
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
        dispatch(getServiceDetailsById());
        setLoading(false);
      });
  };

  const groupDropdown = () => {
    const handleChange = (event) => {
      setGroupId(event.target.value);
    };

    return (
      <Controller
        name="serviceGroupId"
        control={control}
        // rules={{ required: "Group Required" }}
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
              {serviceGroupData?.map((item) => {
                return <MenuItem value={item?.serviceGroupId}>{item?.serviceGroupName}</MenuItem>;
              })}
            </Select>
          </FormControl>
        )}
      />
    );
  };

  const serviceDropdown = () => {
    const handleChange = (event) => {
      setSelectedServiceType(event.target.value);
    };

    const serviceTypeData = [
      { id: "addon", name: "Add On" },
      { id: "regular", name: "Regular" }
    ];

    return (
      <Controller
        name="serviceType"
        control={control}
        rules={{ required: "Group Required" }}
        render={({ field: { onChange, value } }) => (
          <FormControl sx={{ width: "100%" }}>
            <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_TYPE}</InputLabel>
            <Select
              labelId="serviceGroupId-helper-label"
              value={selectedServiceType}
              label={locales[language].SERVICE_TYPE}
              onChange={(value) => {
                onChange(value);
                handleChange(value);
              }}
            >
              <MenuItem value={0}>
                <em>None</em>
              </MenuItem>
              {serviceTypeData?.map((item) => {
                return <MenuItem value={item?.id}>{item?.name}</MenuItem>;
              })}
            </Select>
          </FormControl>
        )}
      />
    );
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <form ref={formRef} onSubmit={handleSubmit(onSubmit)}>
        <Grid container p={0} spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
          {profileData.map((serviceDetail, index) => {
            return (
              <Grid xs={2} sm={4} md={4} key={index} p={0}>
                {renderItem(EditMode, serviceDetail)}
              </Grid>
            );
          })}
        </Grid>
        {EditMode ? (
          <TextField
            {...register("instructions")}
            id="instructions"
            label="Instructions"
            variant="outlined"
            fullWidth
            value={Profile?.instructions}
          />
        ) : (
          <Typography sx={{ marginBottom: "36px", fontSize: "12px", fontWeight: "bold" }}>
            {Profile?.instructions}
          </Typography>
        )}
      </form>
    </Box>
  );
};

export default ServiceProfile;

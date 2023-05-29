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
import { getCachedUser } from "@config/msal-auth.js";
import TextFieldInput from "@components/textField";

const ServiceProfile = ({
  Profile,
  ServiceType,
  selectedGroupName,
  EditModeAttr,
  formRef,
  selectedGroupId,
  serviceGroupData,
  selectedServiceId
}) => {

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [groupId, setGroupId] = useState(selectedGroupId);
  const [selectedServiceType, setSelectedServiceType] = useState();
  const [selectedPricingByLoc, setSelectedPricingByLoc] = useState();
  const [addOnsVal, setAddOnsVal] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (selectedGroupId) {
      setGroupId(selectedGroupId);
    }

    setSelectedServiceType(ServiceType?.toUpperCase());

    if (Profile?.isPricingByLocation !== undefined)
      setSelectedPricingByLoc(Profile?.isPricingByLocation ? "yes" : "no");
  }, [selectedGroupId, ServiceType, Profile]);

  const { register, control, handleSubmit } = useForm({
    values: {
      id: Profile?.id,
      name: Profile?.name,
      description: Profile?.description,
      // serviceGroupId: Profile?.eventGroupId,
      isActive: true,
      orgClientId: Profile?.orgClientId,
      eventServiceType: selectedServiceType,

      basePrice: Profile?.basePrice,
      eventCode: Profile?.eventCode,
      duration: Profile?.duration,
      prepTime: Profile?.prepTime,
      cleanupTime: Profile?.cleanupTime,
      instructions: Profile?.instructions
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
      value: selectedGroupName || "NA"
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
          return groupDropdown1();
        case "serviceType":
          return (
            <FormControlLabel
              fullWidth
              control={<Checkbox checked={value} onChange={() => handleChecked(1)} />}
              label={locales[language].ADDON_SERVICES}
            />
          );
        case "pricingByLocation":
          return (
            <FormControlLabel
              fullWidth
              control={<Checkbox checked={value} onChange={() => handleChecked(2)} />}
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

  // const [pricingChecked, setPricingChecked] = useState(false);
  // const [addOnsChecked, setAddOnsChecked] = useState(false);

  const onSubmit = (obj) => {
    obj.id = selectedServiceId;
    obj.eventGroupId = groupId;
    // obj.createdBy = getCachedUser().username;
    obj.basePrice = parseInt(obj.basePrice);
    obj.prepTime = parseInt(obj.prepTime);

    obj.isPricingByLocation = selectedPricingByLoc == "true" ? true : false;
    // obj.eventServiceType = selectedServiceType;
    // obj.cleanupTime = parseInt(obj.cleanupTime);
    // obj.duration = parseInt(obj.duration);
    // obj.eventServiceType = addOnsChecked ? "ADDON" : "REGULAR";
    // obj.isPricingByLocation = pricingChecked;

    // return;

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
        dispatch(getServiceDetailsById(selectedServiceId));
        setLoading(false);
        EditModeAttr.fn(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(getServiceDetailsById(selectedServiceId));
        setLoading(false);
        EditModeAttr.fn(false);
      });
  };

  const groupDropdown1 = () => {
    const handleChange = (event) => {
      setGroupId(event.target.value);
    };

    return (
      <Controller
        name="serviceGroupId"
        control={control}
        render={({ field: { onChange, value } }) => (
          <FormControl sx={{ width: "100%" }}>
            <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_GROUP}</InputLabel>
            <Select
              labelId="serviceGroupId-helper-label"
              value={groupId}
              label={locales[language].SERVICE_GROUP}
              onChange={(e) => {
                setGroupId(e.target.value);
                // onChange(value);
                // handleChange(value);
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

  const priceByLocDropdown = () => {
    // const handleChange = (event) => {
    //   setSelectedPricingByLoc(event.target.value);
    // };

    const priceByLocData = [
      { id: "yes", name: "Yes" },
      { id: "no", name: "No" }
    ];

    return (
      <Controller
        name="isPricingByLocation"
        control={control}
        // rules={{ required: "Group Required" }}
        render={({ field: { onChange, value } }) => (
          <FormControl sx={{ width: "100%" }}>
            <InputLabel>{locales[language].PRICING_BY_LOCATION}</InputLabel>
            <Select
              labelId="serviceGroupId-helper-label"
              value={selectedPricingByLoc}
              label={locales[language].SERVICE_TYPE}
              onChange={(e) => {
                // onChange(value);
                setSelectedPricingByLoc(e.target.value);
              }}
            >
              <MenuItem value={0}>
                <em>None</em>
              </MenuItem>
              {priceByLocData?.map((item, idx) => {
                return (
                  <MenuItem key={idx} value={item?.id}>
                    {item?.name}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
        )}
      />
    );
  };

  const serviceDropdown = () => {
    // const handleChange = (event) => {
    //   setSelectedPricingByLoc(event.target.value);
    // };

    const serviceTypeData = [
      { id: "ADDON", name: "Add On" },
      { id: "REGULAR", name: "Regular" }
    ];

    return (
      <Controller
        name="isPricingByLocation1"
        control={control}
        // rules={{ required: "Group Required" }}
        render={({ field: { onChange, value } }) => (
          <FormControl sx={{ width: "100%" }}>
            <InputLabel>{locales[language].SERVICE_CODE}</InputLabel>
            <Select
              labelId="serviceGroupId-helper-label"
              value={selectedServiceType}
              label={locales[language].SERVICE_CODE}
              onChange={(e) => {
                // onChange(value);
                setSelectedServiceType(e.target.value);
              }}
            >
              <MenuItem value={0}>
                <em>None</em>
              </MenuItem>
              {serviceTypeData?.map((item, idx) => {
                return (
                  <MenuItem key={idx} value={item?.id}>
                    {item?.name}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
        )}
      />
    );
  };

  // const serviceDropdown = () => {
  //   // const handleChange = (event) => {
  //   //   setSelectedServiceType(event.target.value);
  //   // };

  //   const serviceTypeData = [
  //     { id: "ADDON", name: "Add On" },
  //     { id: "REGULAR", name: "Regular" }
  //   ];

  //   return (
  //     <Controller
  //       name="eventServiceType"
  //       control={control}
  //       // rules={{ required: "Group Required" }}
  //       render={({ field: { onChange, value } }) => (
  //         <FormControl sx={{ width: "100%" }}>
  //           <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_TYPE}</InputLabel>
  //           <Select
  //             labelId="serviceGroupId-helper-label"
  //             value={selectedServiceType}
  //             label={locales[language].SERVICE_TYPE}
  //             onChange={(e) => {
  //               setSelectedServiceType(e.target.value);
  //             }}
  //           >
  //             <MenuItem value={0}>
  //               <em>None</em>
  //             </MenuItem>
  //             {serviceTypeData?.map((item, idx) => {
  //               return (
  //                 <MenuItem key={idx} value={item?.id}>
  //                   {item?.name}
  //                 </MenuItem>
  //               );
  //             })}
  //           </Select>
  //         </FormControl>
  //       )}
  //     />
  //   );
  // };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <form ref={formRef} onSubmit={handleSubmit(onSubmit)}>
        {EditModeAttr.state ? (
          <Grid container p={0} spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
            <Grid md={4} p={0}>
              <Item>
                <TextFieldInput
                  isRequired
                  id="name"
                  label={locales[language].NAME}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid md={8} p={0}>
              <Item>
                <TextFieldInput
                  isRequired
                  id="description"
                  label={locales[language].DESCRIPTION}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <Controller
                  name="serviceGroupId"
                  id="serviceGroupId"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <FormControl sx={{ width: "100%" }}>
                      <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_GROUP_NAME}</InputLabel>
                      <Select
                        labelId="serviceGroupId-helper-label"
                        value={groupId}
                        label={locales[language].SERVICE_GROUP_NAME}
                        onChange={(e) => {
                          setGroupId(e.target.value);
                        }}
                      >
                        <MenuItem value={0}>
                          <em>None</em>
                        </MenuItem>
                        {serviceGroupData?.map((item, idx) => {
                          return (
                            <MenuItem key={idx} value={item?.serviceGroupId}>
                              {item?.serviceGroupName}
                            </MenuItem>
                          );
                        })}
                      </Select>
                    </FormControl>
                  )}
                />
              </Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>{serviceDropdown()}</Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <TextFieldInput
                  isRequired
                  id="basePrice"
                  defaultValue={Profile?.basePrice}
                  label={locales[language].BASE_PRICE}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <TextFieldInput
                  isRequired
                  id="eventCode"
                  label={locales[language].SERVICE_CODE}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>{priceByLocDropdown()}</Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <TextFieldInput
                  isRequired
                  id="duration"
                  label={locales[language].DURATION}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <TextFieldInput
                  isRequired
                  id="prepTime"
                  label={locales[language].PREPARATION_TIME}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <TextFieldInput
                  isRequired
                  id="cleanupTime"
                  label={locales[language].CLEANUP_TIME}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            {/* <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <FormControlLabel
                  fullWidth
                  control={<Checkbox checked={pricingChecked} onChange={(e) => setPricingChecked(!pricingChecked)} />}
                  label={locales[language].PRICING_BY_LOCATION}
                />
              </Item>
            </Grid> */}
            
            
            {/* <Grid xs={2} sm={4} md={4} p={0}>
              <Item>
                <FormControlLabel
                  fullWidth
                  control={<Checkbox checked={addOnsChecked} onChange={() => setAddOnsChecked(!addOnsChecked)} />}
                  label={locales[language].ADDON_SERVICES}
                />
              </Item>
            </Grid> */}
            <Grid xs={12} sm={12} md={12} p={0}>
              <Item>
                <TextField
                isRequired
                  {...register("instructions")}
                  id="instructions"
                  label="Instructions"
                  variant="outlined"
                  fullWidth
                />
              </Item>
            </Grid>
          </Grid>
        ) : (
          <>
            <Grid container p={0} spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
              <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].SERVICE_GROUP_NAME}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{selectedGroupName || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].BASE_PRICE}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.basePrice || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].SERVICE_CODE}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.eventCode || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].DURATION}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.duration || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].PREPARATION_TIME}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.prepTime || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].CLEANUP_TIME}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.cleanupTime || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].INSTRUCTIONS}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.instructions}</Typography>
                </Item>
              </Grid>
            </Grid>
            {/* <Typography sx={{ marginBottom: "36px", fontSize: "12px", fontWeight: "bold" }}>
              {Profile?.instructions}
            </Typography> */}
          </>
        )}
      </form>
    </Box>
  );
};

export default ServiceProfile;

import { Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import React, { useEffect, useState } from "react";
import { getServiceDetailsById, updateServiceDetails } from "@redux/slices/serviceDetails";
import { useDispatch, useSelector } from "react-redux";

import AddNewServiceDialog from "../dialog/addNewService";
import CommonStyleConstants from "@components/CommonStyleConstants";
import InputAdornment from "@mui/material/InputAdornment";
import PercentIcon from "@mui/icons-material/Percent";
import PropTypes from "prop-types";
import { SERVICE_TYPES } from "@config/app-config";
import ServiceStyles from "./ServicesStyleConstants";
import TextFieldInput from "@components/textField";
import { locales } from "@translations";
import { setServiceCurrentState } from "@redux/slices/services.slice";
import { showSnackBar } from "@redux/slices/global";
import { experimentalStyled as styled } from "@mui/material/styles";

const ServiceProfile = ({
  Profile,
  ServiceType,
  selectedGroupName,
  EditModeAttr,
  formRef,
  selectedGroupId,
  serviceGroupData,
  selectedServiceData,
  selectedServiceId,
  setIsAddOn,
  isAddOn,
  setRefreshParent,
  setNewlyAddedServiceId,
  setRecodeAddedSuccessfully,
  setNewRecordDetails,
  setSelectedGroupId,
  setGroupData,
  setDataForGroupDetails,
  setIsLoading,
  servicesListData,
  subServiceGroupCheckbox,
  setSubServiceGroupCheckbox,
  serviceGrpCheck,
  setRefreshServiceGroup
}) => {
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [open, setOpen] = useState(false);
  const [groupId, setGroupId] = useState(selectedGroupId);
  const [eventServiceType, setEventServiceType] = useState(Profile?.eventServiceType);
  const [selectedPricingByLoc, setSelectedPricingByLoc] = useState();
  const dispatch = useDispatch();
  const selectedLocationId = localStorage.getItem("selectedSpaLocation");
  useEffect(() => {
    if (selectedGroupId) {
      setGroupId(selectedGroupId);
    }

    setEventServiceType(ServiceType?.toUpperCase());

    if (Profile?.isPricingByLocation !== undefined) setSelectedPricingByLoc(Profile?.isPricingByLocation);
  }, [selectedGroupId, ServiceType, Profile]);

  const masterServiceGroupData = (serviceId) => {
    let serviceData;
    function getServiceDetails(item) {
      item.services.forEach((eachService) => {
        if (eachService?.serviceId === serviceId) {
          serviceData = { ...eachService };
          return "";
        } else if (eachService?.services?.length) {
          getServiceDetails(eachService);
        }
      });
    }
    serviceGroupData.forEach((item) => {
      if (item?.services?.length) {
        getServiceDetails(item);
      }
    });
    return serviceData;
  };

  const { register, control, handleSubmit } = useForm({
    values: {
      id: Profile?.id,
      name: Profile?.name,
      description: Profile?.description,
      isActive: true,
      orgClientId: Profile?.orgClientId,
      eventServiceType: Profile?.eventServiceType,
      displayName: Profile?.displayName,
      maxClient: Profile?.maxClient,
      minClient: Profile?.minClient,
      createdBy,
      modifiedBy: createdBy,
      basePrice: Profile?.basePrice,
      eventCode: Profile?.eventCode,
      duration: Profile?.duration,
      prepTime: Profile?.prepTime,
      cleanupTime: Profile?.cleanupTime,
      instructions: Profile?.instructions,
      isServiceGroup: serviceGrpCheck,
      showInMemberApp: Profile?.showInMemberApp,
      gratuityUS: Profile?.gratuityUS || 20,
      gratuityCA: Profile?.gratuityCA || 20,
      gratuityUK: Profile?.gratuityUK || 12.5
    }
  });

  const Item = styled(Grid)(({ theme }) => ({
    backgroundColor: "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(3),
    textAlign: "left",
    color: theme.palette.text.secondary
  }));

  const onSubmit = (obj) => {
    obj.id = selectedServiceId;
    obj.eventGroupId = groupId;
    obj.createdBy = createdBy;
    obj.basePrice = parseInt(obj.basePrice);
    obj.prepTime = parseInt(obj.prepTime);
    // obj.isPricingByLocation = selectedPricingByLoc;
    obj.isPricingByLocation = null;
    obj.addOnEventTypeIds = null;
    obj.complementoryEventTypeIds = null;
    obj.eventServiceType = eventServiceType;
    obj.parentServiceId = Profile?.parentServiceId || 0;
    obj.displayName = obj.name;
    const duration = parseInt(obj.duration);
    if (obj.eventServiceType === SERVICE_TYPES.ADDONS) {
      delete obj.gratuityCA;
      delete obj.gratuityUS;
      delete obj.gratuityUK;
    }

    /* commenting as per Brass-1049
    if (!serviceGrpCheck && duration < 15 && eventServiceType === SERVICE_TYPES.REGULAR) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].DURATION_TIME,
          type: "error"
        })
      );
      return;
    } */
    // WHEN SERVICE TYPE CHANGED, ALL PREVIOUS LINKED ADDON & COMPL SERVICES SHOULD BE UNLINKED
    // if (ServiceType !== obj.eventServiceType) {
    //   obj.addOnEventTypeIds = [];
    //   obj.complementoryEventTypeIds = [];
    // }

    dispatch(updateServiceDetails(obj))
      .unwrap()
      .then((resp) => {
        dispatch(setServiceCurrentState({ state: "profile.updated", data: { groupId } }));

        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_UPDATED,
            type: "success"
          })
        );
        dispatch(getServiceDetailsById(selectedServiceId));
        EditModeAttr.fn(false);
        EditModeAttr.setSelectedServiceData({ id: obj.id, name: obj.name });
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
        EditModeAttr.fn(false);
        EditModeAttr.setSelectedServiceData({ id: obj.id, name: obj.name });
      });
  };

  const priceByLocDropdown = () => {
    const priceByLocData = [
      { id: true, name: locales[language].YES },
      { id: false, name: locales[language].NO }
    ];

    return (
      <Controller
        name="isPricingByLocation"
        control={control}
        render={({ field: { onChange, value } }) => (
          <FormControl sx={{ width: "100%" }}>
            <InputLabel>{locales[language].PRICING_BY_LOCATION}</InputLabel>
            <Select
              labelId="serviceGroupId-helper-label"
              value={selectedPricingByLoc}
              label={locales[language].PRICING_BY_LOCATION}
              onChange={(e) => {
                setSelectedPricingByLoc(e.target.value);
              }}
              MenuProps={CommonStyleConstants().selectDropDownBG}
            >
              {priceByLocData?.map((item, idx) => {
                return (
                  <MenuItem key={idx} value={item?.id} sx={CommonStyleConstants().selectListItem}>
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
    const serviceTypeData = [
      { id: "ADDON", name: locales[language].ADDON.toUpperCase() },
      { id: "REGULAR", name: locales[language].REGULAR.toUpperCase() }
    ];

    return (
      <Controller
        name="eventServiceType"
        control={control}
        render={({ field: { onChange, value } }) => (
          <FormControl sx={{ width: "100%" }}>
            <InputLabel>{locales[language].SERVICE_TYPE}</InputLabel>
            <Select
              labelId="serviceGroupId-helper-label"
              value={eventServiceType}
              label={locales[language].SERVICE_CODE}
              onChange={(e) => setEventServiceType(e.target.value)}
              MenuProps={CommonStyleConstants().selectDropDownBG}
            >
              {serviceTypeData?.map((item, idx) => {
                return (
                  <MenuItem key={idx} value={item?.id} sx={CommonStyleConstants().selectListItem}>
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
  const handleClose = () => {
    setOpen(!open);
    setSubServiceGroupCheckbox(false);
  };

  const isSubService =
    servicesListData.length > 0 &&
    servicesListData.some((s) => {
      return s.serviceId === Profile.parentServiceId;
    });

  return (
    <Box sx={{ flexGrow: 1, marginTop: "15px" }}>
      <form data-testid="profile-form" ref={formRef} onSubmit={handleSubmit(onSubmit)}>
        {EditModeAttr.state ? (
          <Grid container p={0} spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
            <Grid item md={4} p={0} sx={{ padding: 0 }}>
              <Item sx={{ padding: "16px" }}>
                <TextFieldInput
                  isRequired
                  id="name"
                  label={locales[language].SERVICE_NAME}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid item md={8} p={0} sx={{ padding: 0 }}>
              <Item sx={{ padding: "16px" }}>
                <TextFieldInput
                  id="description"
                  label={locales[language].DESCRIPTION}
                  variant="outlined"
                  fullWidth
                  sx={{ mb: 2 }}
                  control={control}
                />
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} p={0} sx={{ padding: 0 }}>
              <Item sx={{ padding: "16px" }}>
                <Controller
                  name="serviceGroupId"
                  id="serviceGroupId"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <FormControl sx={{ width: "100%" }}>
                      <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_GROUP_NAME}</InputLabel>
                      <Select
                        disabled={serviceGrpCheck}
                        labelId="serviceGroupId-helper-label"
                        value={groupId}
                        label={locales[language].SERVICE_GROUP_NAME}
                        onChange={(e) => {
                          setGroupId(e.target.value);
                        }}
                        MenuProps={CommonStyleConstants().selectDropDownBG}
                      >
                        {serviceGroupData?.map((item, idx) => {
                          return (
                            <MenuItem key={idx} value={item?.serviceGroupId} sx={CommonStyleConstants().selectListItem}>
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
            {serviceGrpCheck ? (
              ""
            ) : (
              <>
                <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                  <Item sx={{ padding: "16px" }}>{serviceDropdown()}</Item>
                </Grid>
                {/* for the future scope we will kept this code commented */}
                {/* <Grid xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                  <Item sx={{ padding: "16px" }}>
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
                </Grid> */}
                <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                  <Item sx={{ padding: "16px" }}>
                    <TextFieldInput
                      isRequired
                      id="eventCode"
                      label={`${locales[language].SERVICE_CODE} (${locales[language].SKU})`}
                      variant="outlined"
                      fullWidth
                      sx={{ mb: 2 }}
                      control={control}
                    />
                  </Item>
                </Grid>
                {/* for the future scope we will kept this code commented */}
                {/* <Grid xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                  <Item sx={{ padding: "16px" }}>{priceByLocDropdown()}</Item>
                </Grid> */}
                <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                  <Item sx={{ padding: "16px" }}>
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
                {/* <Grid xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                  <Item sx={{ padding: "16px" }}>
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
                </Grid> */}
                {eventServiceType === SERVICE_TYPES.REGULAR && (
                  <>
                    <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                      <Item sx={{ padding: "16px" }}>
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
                    <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}></Grid>
                    <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                      <Item sx={{ padding: "16px" }}>
                        <TextFieldInput
                          id="gratuityUS"
                          defaultValue={20}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <PercentIcon />
                              </InputAdornment>
                            )
                          }}
                          label={locales[language].GRATUITY_US}
                          variant="outlined"
                          fullWidth
                          sx={{ mb: 2 }}
                          control={control}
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
                      </Item>
                    </Grid>
                    <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                      <Item sx={{ padding: "16px" }}>
                        <TextFieldInput
                          id="gratuityCA"
                          defaultValue={20}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <PercentIcon />
                              </InputAdornment>
                            )
                          }}
                          label={locales[language].GRATUITY_CAN}
                          variant="outlined"
                          fullWidth
                          sx={{ mb: 2 }}
                          control={control}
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
                      </Item>
                    </Grid>
                    <Grid item xs={2} sm={4} md={4} sx={{ padding: 0 }}>
                      <Item sx={{ padding: "16px" }}>
                        <TextFieldInput
                          id="gratuityUK"
                          defaultValue={12.5}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <PercentIcon />
                              </InputAdornment>
                            )
                          }}
                          label={locales[language].GRATUITY_UK}
                          variant="outlined"
                          fullWidth
                          sx={{ mb: 2 }}
                          control={control}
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
                      </Item>
                    </Grid>
                  </>
                )}
                <Grid item xs={12} sm={12} md={12} sx={{ padding: 0 }}>
                  <Item sx={{ padding: "16px" }}>
                    <TextField
                      {...register("instructions")}
                      id="instructions"
                      label="Instructions"
                      variant="outlined"
                      fullWidth
                    />
                  </Item>
                </Grid>
              </>
            )}
          </Grid>
        ) : (
          <>
            <Grid container p={0} spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
              <Grid item xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].SERVICE_GROUP_NAME}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{selectedGroupName || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid item xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].SERVICE_TYPE}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>
                    {selectedServiceData?.isServiceGroup ? "NA" : eventServiceType}
                  </Typography>
                </Item>
              </Grid>
              {/* for the future scope we will kept this code commented */}
              {/* <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].BASE_PRICE}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>
                    {Profile?.basePrice
                      ? `${getCurrencyByLocationId(selectedLocationId)}`.concat(Profile?.basePrice)
                      : "NA"}
                  </Typography>
                </Item>
              </Grid> */}
              <Grid item xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>
                    {locales[language].SERVICE_CODE} ({locales[language].SKU})
                  </Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.eventCode || "NA"}</Typography>
                </Item>
              </Grid>
              {/* for the future scope kept this code commented */}
              {/* <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].PRICING_BY_LOCATION}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>
                    {selectedServiceData?.isServiceGroup ? "NA" : Profile?.isPricingByLocation ? "Yes" : "No"}
                  </Typography>
                </Item>
              </Grid> */}
              <Grid item xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].DURATION}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.duration || "NA"}</Typography>
                </Item>
              </Grid>
              <Grid item xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].MASTER_SERVICE}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>
                    {selectedServiceData?.parentServiceId
                      ? masterServiceGroupData(selectedServiceData?.parentServiceId)?.displayName
                      : "NA"}
                  </Typography>
                </Item>
              </Grid>
              {/* for the future scope kept this code commented */}
              {/* <Grid xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].PREPARATION_TIME}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.prepTime || "NA"}</Typography>
                </Item>
              </Grid> */}
              {selectedServiceData?.eventServiceType === SERVICE_TYPES.REGULAR && (
                <>
                  <Grid item xs={2} sm={4} md={4} p={0}>
                    <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                      <Typography sx={ServiceStyles().profileTitle}>{locales[language].CLEANUP_TIME}</Typography>
                      <Typography sx={ServiceStyles().profileContent}>{Profile?.cleanupTime || "NA"}</Typography>
                    </Item>
                  </Grid>
                  <Grid item xs={2} sm={4} md={4} p={0}>
                    <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                      <Typography sx={ServiceStyles().profileTitle}>{locales[language].GRATUITY_US}</Typography>
                      <Typography sx={ServiceStyles().profileContent}>
                        {Profile?.gratuityUS ? `${Profile?.gratuityUS} %` : ""}
                      </Typography>
                    </Item>
                  </Grid>
                  <Grid item xs={2} sm={4} md={4} p={0}>
                    <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                      <Typography sx={ServiceStyles().profileTitle}>{locales[language].GRATUITY_CAN}</Typography>
                      <Typography sx={ServiceStyles().profileContent}>
                        {Profile?.gratuityCA ? `${Profile?.gratuityCA} %` : ""}
                      </Typography>
                    </Item>
                  </Grid>
                  <Grid item xs={2} sm={4} md={4} p={0}>
                    <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                      <Typography sx={ServiceStyles().profileTitle}>{locales[language].GRATUITY_UK}</Typography>
                      <Typography sx={ServiceStyles().profileContent}>
                        {Profile?.gratuityUK ? `${Profile?.gratuityUK} %` : ""}
                      </Typography>
                    </Item>
                  </Grid>
                </>
              )}
              <Grid item xs={2} sm={4} md={4} p={0}>
                <Item sx={{ paddingTop: "32px", paddingBottom: "0" }}>
                  <Typography sx={ServiceStyles().profileTitle}>{locales[language].INSTRUCTIONS}</Typography>
                  <Typography sx={ServiceStyles().profileContent}>{Profile?.instructions}</Typography>
                </Item>
              </Grid>
            </Grid>
            {Profile.isServiceGroup && (
              <Box sx={{ textAlign: "end" }}>
                <Button sx={ServiceStyles().addSubServiceButton} onClick={handleClose}>
                  {locales[language].ADD_SUB_SERVICE}
                </Button>
              </Box>
            )}
          </>
        )}
      </form>
      <AddNewServiceDialog
        open={open}
        handleClose={handleClose}
        selectedGroupId={selectedGroupId}
        isAddOn={isAddOn}
        setIsAddOn={setIsAddOn}
        serviceGroup={serviceGroupData}
        setRefreshParent={setRefreshParent}
        setNewlyAddedServiceId={setNewlyAddedServiceId}
        setRecodeAddedSuccessfully={setRecodeAddedSuccessfully}
        setNewRecordDetails={setNewRecordDetails}
        selectedServiceId={selectedServiceId}
        setSelectedGroupId={setSelectedGroupId}
        setGroupData={setGroupData}
        setIsLoading={setIsLoading}
        setDataForGroupDetails={setDataForGroupDetails}
        subServiceGroupCheckbox={subServiceGroupCheckbox}
        setSubServiceGroupCheckbox={setSubServiceGroupCheckbox}
        isSubService={isSubService}
        setRefreshServiceGroup={setRefreshServiceGroup}
      />
    </Box>
  );
};

ServiceProfile.propTypes = {
  Profile: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    description: PropTypes.string,
    isActive: PropTypes.bool,
    orgClientId: PropTypes.number,
    eventServiceType: PropTypes.string,
    displayName: PropTypes.string,
    maxClient: PropTypes.number,
    minClient: PropTypes.number,
    createdBy: PropTypes.number,
    modifiedBy: PropTypes.number,
    basePrice: PropTypes.number,
    eventCode: PropTypes.string,
    duration: PropTypes.number,
    prepTime: PropTypes.number,
    cleanupTime: PropTypes.number,
    instructions: PropTypes.string,
    isServiceGroup: PropTypes.bool,
    showInMemberApp: PropTypes.bool,
    gratuityUS: PropTypes.number,
    gratuityCA: PropTypes.number,
    gratuityUK: PropTypes.number,
    parentServiceId: PropTypes.number,
    isPricingByLocation: PropTypes.bool
  }),
  ServiceType: PropTypes.string,
  selectedGroupName: PropTypes.string,
  EditModeAttr: PropTypes.object,
  formRef: PropTypes.object,
  selectedGroupId: PropTypes.number,
  serviceGroupData: PropTypes.array,
  selectedServiceData: PropTypes.object,
  selectedServiceId: PropTypes.number,
  setIsAddOn: PropTypes.func,
  isAddOn: PropTypes.bool,
  setRefreshParent: PropTypes.func,
  setNewlyAddedServiceId: PropTypes.func,
  setRecodeAddedSuccessfully: PropTypes.func,
  setNewRecordDetails: PropTypes.func,
  setSelectedGroupId: PropTypes.func,
  setGroupData: PropTypes.func,
  setDataForGroupDetails: PropTypes.func,
  setIsLoading: PropTypes.func,
  servicesListData: PropTypes.array,
  subServiceGroupCheckbox: PropTypes.bool,
  setSubServiceGroupCheckbox: PropTypes.func,
  serviceGrpCheck: PropTypes.bool,
  setRefreshServiceGroup: PropTypes.func
};

export default ServiceProfile;

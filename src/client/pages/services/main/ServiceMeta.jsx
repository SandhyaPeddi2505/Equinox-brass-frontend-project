import { Box, Chip, CircularProgress, IconButton, Paper, Switch, Tab, Typography } from "@mui/material";
import { REDUX_KEYS, SERVICE_TYPES } from "@config/app-config";
import React, { useEffect, useRef, useState } from "react";
import { addServicesData, setServiceCurrentState } from "@redux/slices/services.slice";
import { deleteServiceDetails, getServiceDetailsById, updateServiceDetails } from "@redux/slices/serviceDetails";
import { useDispatch, useSelector } from "react-redux";

import CloseIcon from "@mui/icons-material/Close";
import ConfirmDialog from "@components/dialog/confirmDialog";
import DeleteAction from "@assets/images/svg/deleteAction.svg";
import DoneIcon from "@mui/icons-material/Done";
import EditAction from "@assets/images/svg/editAction.svg";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import GroupwiseCheckBoxes from "@pages/services/common/groupwiseCheckbox";
import ServiceProfile from "./ServiceProfile";
import ServiceStyles from "../ServicesStyleConstants";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Table from "@pages/services/table";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";

const ServiceMeta = ({
  selectedService,
  serviceGroupData,
  selectedGroupName,
  setSelectedServiceData,
  setstatus,
  isAddOn,
  setIsAddOn,
  selectedGroupId,
  serviceGroup,
  setRefreshParent,
  setNewlyAddedServiceId,
  setRecodeAddedSuccessfully,
  setNewRecordDetails,
  setSelectedGroupId,
  setGroupData,
  setDataForGroupDetails,
  setIsLoading,
  disableGroupsFields,
  servicesListData,
  subServiceGroupCheckbox,
  setSubServiceGroupCheckbox,
  setRefreshServiceGroup
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isOpen, setIsOpen] = useState(false);
  const formRef = useRef();
  const [activeTab, setActiveTab] = useState();
  const [editModeOn, setEditModeOn] = useState(false);
  // USED THIS STATE TO CHECK IF CURRENT GROUP HAS SERVICES DATA OR NOT
  const [hasServicesData, setHasServicesData] = useState();
  const [updatedAddOnServiceIds, setUpdatedAddOnServiceIds] = useState([]);
  const [updatedComplementryServiceIds, setUpdatedComplementryServiceIds] = useState([]);
  const dispatch = useDispatch();

  const serviceDetailsData = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const serviceDetails = serviceDetailsData.data;
  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    if (selectedService?.serviceId) {
      dispatch(fetchLocationDetails(selectedService?.serviceId));
      dispatch(getServiceDetailsById(selectedService?.serviceId)).then((resp) => {
        if (!resp.payload) setHasServicesData(false);
        else setHasServicesData(true);
      });
    } else {
      setHasServicesData(false);
    }
    setEditModeOn(false);
    setActiveTab(1);
  }, [selectedService?.serviceId]);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const deleteService = () => {
    setIsOpen(true);
  };

  const handleClickClose = (row) => {
    setIsOpen(!isOpen);
  };

  const saveAddOnsData = (addOnIds) => {
    const data = {
      serviceType: "ADDON",
      eventTypeId: selectedService.serviceId,
      addOnEventTypeID: addOnIds,
      createdOn: "",
      modifiedOn: "",
      createdBy: "",
      modifiedBy: ""
    };

    dispatch(addServicesData(data))
      .unwrap()
      .then((resp) => {
        setUpdatedAddOnServiceIds(addOnIds);
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].ADDON_SERVICES.concat(
              " ",
              locales[language].SAVED,
              " ",
              locales[language].SUCCESSFULLY
            ),
            type: "success"
          })
        );
        // THIS GLOBAL STATUS USED TO STOP LOADER IN GROUPWISECHKBOX
        dispatch(setServiceCurrentState({ state: "service.mapped", data: {} }));
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

  const saveCompleData = (compleIDs) => {
    const data = {
      serviceType: "REGULAR",
      eventTypeId: selectedService.serviceId,
      addOnEventTypeID: compleIDs,
      createdOn: "",
      modifiedOn: "",
      createdBy: "",
      modifiedBy: ""
    };

    dispatch(addServicesData(data))
      .unwrap()
      .then((resp) => {
        setUpdatedComplementryServiceIds(compleIDs);
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].COMPLIMENTARY.concat(
              " ",
              locales[language].SERVICES,
              " ",
              locales[language].SAVED,
              " ",
              locales[language].SUCCESSFULLY
            ),
            type: "success"
          })
        );
        // THIS GLOBAL STATUS USED TO STOP LOADER IN GROUPWISECHKBOX
        dispatch(setServiceCurrentState({ state: "service.mapped", data: {} }));
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

  const isRegular = serviceDetails?.eventServiceType?.toUpperCase() === SERVICE_TYPES.REGULAR;
  const serviceTypeCase = serviceDetails?.eventServiceType?.toLowerCase();
  const handleDelete = (id) => {
    dispatch(deleteServiceDetails(id))
      .unwrap()
      .then((resp) => {
        setstatus(true);
        dispatch(setServiceCurrentState({ state: "service.deleted", data: {} }));
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE.concat(
              " ",
              locales[language].DELETED,
              " ",
              locales[language].SUCCESSFULLY
            ),
            type: "success"
          })
        );

        handleClickClose();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        handleClickClose();
        dispatch(getServiceDetailsById(serviceDetails.id));
      });
  };
  const navigations = useSelector((state) => state.navigationMenus);

  const createdBy = navigations?.data?.userId;
  const handleChangeValue = (e) => {
    const payload = {
      id: serviceDetails.id,
      eventGroupId: serviceDetails.eventGroupId,
      parentServiceId: serviceDetails?.parentServiceId,
      name: serviceDetails?.name,
      duration: serviceDetails?.duration,
      description: serviceDetails?.description,
      displayName: serviceDetails?.displayName,
      orgClientId: serviceDetails?.orgClientId,
      isActive: serviceDetails?.isActive,
      createdBy: serviceDetails?.createdBy,
      modifiedBy: createdBy,
      eventServiceType: serviceDetails?.eventServiceType,
      remarks: null,
      instructions: serviceDetails?.instructions,
      eventCategory: null,
      eventSubCategory: null,
      evetClassification: null,
      eventCode: serviceDetails?.eventCode || null,
      prepTime: serviceDetails?.prepTime,
      cleanupTime: serviceDetails?.cleanupTime,
      basePrice: serviceDetails?.basePrice,
      minClient: null,
      maxClient: null,
      showInMemberApp: e.target.checked,
      addOnEventTypeIds: serviceDetails?.addOnEventTypeID,
      complementoryEventTypeIds: serviceDetails?.complementoryEventTypeIds,
      isServiceGroup: serviceDetails?.isServiceGroup
    };
    dispatch(updateServiceDetails(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_UPDATED,
            type: "success"
          })
        );
        dispatch(getServiceDetailsById(serviceDetails.id));
        setSelectedServiceData({ id: serviceDetails.id, name: serviceDetails.name });
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(getServiceDetailsById(serviceDetails.id));
        setSelectedServiceData({ id: serviceDetails.id, name: serviceDetails.name });
      });
  };
  const showDeleteButton = serviceDetails?.services?.length === 0;
  return (
    <>
      <Box sx={ServiceStyles().parentBoxMeta}>
        <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
          {serviceDetails?.eventServiceType && selectedService?.serviceId ? (
            <>
              <Box sx={ServiceStyles().listItemParentBox}>
                <Typography sx={ServiceStyles().groupServiceName}>
                  {serviceDetails?.name}
                  {selectedService?.isServiceGroup ? (
                    " "
                  ) : (
                    <Chip label={serviceTypeCase} sx={ServiceStyles().groupServiceChip} />
                  )}
                </Typography>
                <Box display="flex" justifyContent="flex-end">
                  {!editModeOn && (
                    <>
                      <FormGroup>
                        <FormControlLabel
                          control={
                            <Switch
                              sx={{
                                width: 50,
                                marginRight: "12px",
                                ".Mui-checked": {
                                  ".MuiSwitch-thumb": {
                                    color: "#8C71DF"
                                  },
                                  ".MuiSwitch-track": {
                                    backgroundColor: "rgba(132, 133, 143, 0.8)"
                                  }
                                }
                              }}
                              onChange={handleChangeValue}
                              defaultChecked={serviceDetails?.showInMemberApp}
                            />
                          }
                          label={locales[language].SHOW_IN_MEMBER_APP}
                          sx={{
                            ".MuiFormControlLabel-label": {
                              color: "#2C2E48",
                              fontSize: 12,
                              fontWeight: "400"
                            }
                          }}
                        />
                      </FormGroup>
                    </>
                  )}
                  {activeTab === 1 &&
                    (editModeOn ? (
                      <>
                        <IconButton
                          edge="start"
                          color="inherit"
                          onClick={() => formRef.current.requestSubmit()}
                          className="iconButton doneIcon"
                          aria-label="save"
                          disableRipple
                          disableElevation
                          sx={ServiceStyles().transparentHover}
                        >
                          <DoneIcon />
                        </IconButton>
                        <IconButton
                          edge="start"
                          color="inherit"
                          onClick={() => setEditModeOn(false)}
                          className="iconButton cancelIcon"
                          aria-label="cancel"
                          disableRipple
                          disableElevation
                          sx={ServiceStyles().transparentHover}
                        >
                          <CloseIcon />
                        </IconButton>
                      </>
                    ) : (
                      <IconButton
                        edge="start"
                        color="inherit"
                        onClick={() => setEditModeOn(true)}
                        className="iconButton"
                        aria-label="edit"
                        disableRipple
                        disableElevation
                        sx={ServiceStyles().transparentHover}
                      >
                        <img src={EditAction} />
                      </IconButton>
                    ))}

                  {!editModeOn && showDeleteButton && (
                    <IconButton
                      edge="start"
                      color="inherit"
                      onClick={() => deleteService()}
                      className="iconButton"
                      aria-label="delete"
                      disableRipple
                      disableElevation
                      sx={ServiceStyles().transparentHover}
                    >
                      <img src={DeleteAction} />
                    </IconButton>
                  )}
                </Box>
              </Box>
              <Box sx={ServiceStyles().listItemParentBox}>
                <Typography sx={ServiceStyles().groupServiceDesc}>{serviceDetails?.description}</Typography>
              </Box>
              <Box sx={{ width: "100%", height: "inherit", typography: "body1", px: 1 }}>
                <TabContext value={activeTab}>
                  <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                    <TabList onChange={handleChange}>
                      <Tab label={locales[language].PROFILE} value={1} sx={ServiceStyles().tabStyle} />
                      {
                        <Tab
                          label={locales[language].LOCATION_DEFAULT}
                          value={2}
                          sx={ServiceStyles().tabStyle}
                          disabled={selectedService?.isServiceGroup}
                        />
                      }
                      {isRegular && (
                        <Tab
                          label={locales[language].ADDONS}
                          value={3}
                          sx={ServiceStyles().tabStyle}
                          disabled={selectedService?.isServiceGroup}
                        />
                      )}
                      {isRegular && (
                        <Tab
                          label={locales[language].COMPLIMENTARY}
                          value={4}
                          sx={ServiceStyles().tabStyle}
                          disabled={selectedService?.isServiceGroup}
                        />
                      )}
                    </TabList>
                  </Box>
                  <TabPanel value={1}>
                    <ServiceProfile
                      serviceGrpCheck={selectedService?.isServiceGroup ? true : false}
                      selectedServiceData={selectedService}
                      Profile={serviceDetails}
                      ServiceType={serviceDetails?.eventServiceType}
                      EditModeAttr={{
                        state: editModeOn,
                        fn: setEditModeOn,
                        setSelectedServiceData
                      }}
                      selectedGroupId={selectedGroupId}
                      selectedGroupName={selectedGroupName}
                      serviceGroupData={serviceGroupData?.data}
                      formRef={formRef}
                      selectedServiceId={selectedService?.serviceId}
                      isAddOn={isAddOn}
                      setIsAddOn={setIsAddOn}
                      serviceGroup={serviceGroup?.data}
                      setRefreshParent={setRefreshParent}
                      setNewlyAddedServiceId={setNewlyAddedServiceId}
                      setRecodeAddedSuccessfully={setRecodeAddedSuccessfully}
                      setNewRecordDetails={setNewRecordDetails}
                      setSelectedGroupId={setSelectedGroupId}
                      setGroupData={setGroupData}
                      setDataForGroupDetails={setDataForGroupDetails}
                      setIsLoading={setIsLoading}
                      servicesListData={servicesListData}
                      subServiceGroupCheckbox={subServiceGroupCheckbox}
                      setSubServiceGroupCheckbox={setSubServiceGroupCheckbox}
                      setRefreshServiceGroup={setRefreshServiceGroup}
                    />
                  </TabPanel>
                  {locationDetailsData && (
                    <TabPanel value={2}>
                      <Table selectedService={selectedService} locationDetailsData={locationDetailsData} />
                    </TabPanel>
                  )}
                  {isRegular && (
                    <TabPanel value={3}>
                      <GroupwiseCheckBoxes
                        saveCheckBoxData={saveAddOnsData}
                        type={SERVICE_TYPES.ADDONS}
                        currentDataID={selectedService?.serviceId}
                        selectedDataIDs={
                          updatedAddOnServiceIds?.length ? updatedAddOnServiceIds : serviceDetails?.addOnEventTypeIds
                        }
                        alterSelectedTabIds={
                          updatedComplementryServiceIds?.length
                            ? updatedComplementryServiceIds
                            : serviceDetails?.complementoryEventTypeIds
                        }
                        editable={true}
                      />
                    </TabPanel>
                  )}
                  {isRegular && (
                    <TabPanel value={4}>
                      <GroupwiseCheckBoxes
                        saveCheckBoxData={saveCompleData}
                        type={SERVICE_TYPES.ADDONS}
                        currentDataID={selectedService?.serviceId}
                        selectedDataIDs={
                          updatedComplementryServiceIds?.length
                            ? updatedComplementryServiceIds
                            : serviceDetails?.complementoryEventTypeIds
                        }
                        alterSelectedTabIds={
                          updatedAddOnServiceIds?.length ? updatedAddOnServiceIds : serviceDetails?.addOnEventTypeIds
                        }
                        editable={true}
                      />
                    </TabPanel>
                  )}
                </TabContext>
              </Box>
            </>
          ) : (
            <Box>
              <Typography variant="h5" mt="25px" align="center">
                {hasServicesData ? (
                  <CircularProgress color="inherit" size={16} />
                ) : (
                  locales[language].SERVICES_NOT_FOUND
                )}
              </Typography>
            </Box>
          )}
        </Paper>
      </Box>
      <ConfirmDialog
        open={isOpen}
        onClose={handleClickClose}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        onSave={() => handleDelete(serviceDetails?.id)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_THIS.concat(" ", locales[language].SERVICE)}?
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default ServiceMeta;

import React, { useEffect, useState, useRef } from "react";
import { Box, Chip, Paper, Typography, Tab, IconButton } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { REDUX_KEYS, SERVICE_TYPES } from "@config/app-config";
import ServiceProfile from "./ServiceProfile";
import ServiceStyles from "../ServicesStyleConstants";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import { getServiceDetailsById, deleteServiceDetails } from "@redux/slices/serviceDetails";
import GroupwiseCheckBoxes from "@pages/services/common/groupwiseCheckbox";
import { addServicesData, setCommonFormEditState } from "@redux/slices/services.slice";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import Table from "@pages/services/table";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import { size } from "lodash";
import EditAction from "@assets/images/svg/editAction.svg";
import DeleteAction from "@assets/images/svg/deleteAction.svg";
import ConfirmDialog from "@components/dialog/confirmDialog";

const ServiceMeta = ({
  selectedService,
  selectedGroupId,
  serviceGroupData,
  selectedGroupName,
  setRefreshList,
  setSelectedServiceData,
  setstatus
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isOpen, setIsOpen] = useState(false);
  const formRef = useRef();
  const [activeTab, setActiveTab] = useState(1);
  const [editModeOn, setEditModeOn] = useState(false);
  // USED THIS STATE TO CHECK IF CURRENT GROUP HAS SERVICES DATA OR NOT
  const [hasServicesData, setHasServicesData] = useState();
  const dispatch = useDispatch();

  const serviceDetailsData = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const serviceDetails = serviceDetailsData.data;

  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  useEffect(() => {
    if (selectedService && selectedService?.serviceId) {
      dispatch(fetchLocationDetails(selectedService?.serviceId));
      dispatch(getServiceDetailsById(selectedService?.serviceId)).then((resp) => {
        if (!resp.payload) setHasServicesData(false);
        else setHasServicesData(true);
      });
    }
    setEditModeOn(false);
  }, [selectedService?.serviceId, selectedGroupId]);

  // useEffect(() => {
  //   // setRefreshList(true)
  //   console.log("🖖 ~ file: ServiceMeta.jsx:51 called from meta ~ useEffect ~ setRefreshList:");

  // }, [editModeOn]);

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
    // IF NO ANY SERVICE SELECTED, SHOW ALERT
    if (!size(addOnIds)) {
      dispatch(showSnackBar({ open: true, message: locales[language].ATLEAST_ONE_SERVICE, type: "error" }));
      return;
    }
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
    if (!size(compleIDs)) {
      dispatch(showSnackBar({ open: true, message: locales[language].ATLEAST_ONE_SERVICE, type: "error" }));
      return;
    }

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
  const handleDelete = (id) => {
    dispatch(deleteServiceDetails(id))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_DETAILS_DELETE,
            type: "success"
          })
        );
        setstatus(true);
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
      });
  };

  return (
    <>
      <Box sx={ServiceStyles().parentBoxMeta}>
        <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
          {serviceDetails?.eventServiceType && selectedService?.serviceId ? (
            <>
              <Box sx={ServiceStyles().listItemParentBox}>
                <Typography sx={{ fontWeight: "bold" }}>
                  {serviceDetails?.name}
                  <Chip label={serviceDetails?.eventServiceType} sx={{ ml: 1 }} />
                </Typography>
                <Box display="flex" justifyContent="flex-end" width="69px">
                  {activeTab === 1 &&
                    (editModeOn ? (
                      <>
                        <IconButton
                          edge="start"
                          color="inherit"
                          onClick={() => formRef.current.requestSubmit()}
                          className="iconButton doneIcon"
                          aria-label="save"
                        >
                          <DoneIcon />
                        </IconButton>
                        <IconButton
                          edge="start"
                          color="inherit"
                          onClick={() => setEditModeOn(false)}
                          className="iconButton cancelIcon"
                          aria-label="cancel"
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
                      >
                        <img src={EditAction} />
                      </IconButton>
                    ))}

                  {!editModeOn && (
                    <IconButton
                      edge="start"
                      color="inherit"
                      onClick={() => deleteService()}
                      className="iconButton"
                      aria-label="delete"
                    >
                      <img src={DeleteAction} />
                    </IconButton>
                  )}
                </Box>
              </Box>
              <Box sx={ServiceStyles().listItemParentBox}>
                <Typography sx={{ fontSize: "12px" }}>{serviceDetails?.description}</Typography>
              </Box>
              <Box sx={{ width: "100%", height: "inherit", typography: "body1", px: 1 }}>
                <TabContext value={activeTab}>
                  <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                    <TabList onChange={handleChange}>
                      <Tab label={locales[language].PROFILE} value={1} sx={ServiceStyles().tabStyle} />
                      {<Tab label={locales[language].LOCATION_DEFAULT} value={2} sx={ServiceStyles().tabStyle} />}
                      {isRegular && <Tab label={locales[language].ADDONS} value={3} sx={ServiceStyles().tabStyle} />}
                      {isRegular && (
                        <Tab label={locales[language].COMPLIMENTARY} value={4} sx={ServiceStyles().tabStyle} />
                      )}
                    </TabList>
                  </Box>
                  <TabPanel value={1}>
                    <ServiceProfile
                      Profile={serviceDetails}
                      ServiceType={serviceDetails?.eventServiceType}
                      EditModeAttr={{
                        state: editModeOn,
                        fn: setEditModeOn,
                        listFn: setRefreshList,
                        setSelectedServiceData
                      }}
                      selectedGroupId={selectedGroupId}
                      selectedGroupName={selectedGroupName}
                      serviceGroupData={serviceGroupData?.data}
                      formRef={formRef}
                      selectedServiceId={selectedService?.serviceId}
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
                        selectedDataIDs={serviceDetails?.addOnEventTypeIds}
                        editable={true}
                      />
                    </TabPanel>
                  )}
                  {isRegular && (
                    <TabPanel value={4}>
                      <GroupwiseCheckBoxes
                        saveCheckBoxData={saveCompleData}
                        type={SERVICE_TYPES.REGULAR}
                        currentDataID={selectedService?.serviceId}
                        selectedDataIDs={serviceDetails?.complementoryEventTypeIds}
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
                {hasServicesData ? locales[language].LOADING_DATA : locales[language].SERVICES_NOT_FOUND}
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
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default ServiceMeta;

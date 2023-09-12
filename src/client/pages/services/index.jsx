import "./index.scss";

import React, { lazy, useEffect, useState, useRef } from "react";
import { setServicesData } from "@redux/slices/services.slice";
import { useDispatch, useSelector } from "react-redux";

import AddNewServiceDialog from "./dialog/addNewService";
import Backdrop from "@components/loader";
import { Box, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Grid from "@mui/material/Grid";
import { REDUX_KEYS } from "@config/app-config";
import ServiceGroup from "./main/serviceGroup";
import ServiceMeta from "./main/ServiceMeta";
import ServicesList from "./main/ServicesList";
import { find as _find } from "lodash";
import { emitter } from "@utils/emitter";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import { getServiceDetailsById } from "@redux/slices/serviceDetails";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { locales } from "@translations";
import serviceManagerStyle from "./ServicesStyleConstants";
import { showSnackBar } from "@redux/slices/global";
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));

const Services = (props) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const serviceCurrentState = useSelector((state) => state[REDUX_KEYS.SERVICES].serviceCurrentState);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [selectedGroupName, setSelectedGroupName] = useState();
  const [selectedServiceData, setSelectedServiceData] = useState();
  const [selectedService, setSelectedService] = useState();
  const [serviceGroup, setServiceGroup] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshServiceGroup, setRefreshServiceGroup] = useState(false);
  const [refreshParent, setRefreshParent] = useState(false);
  const [refreshKey, setRefreshKey] = useState();
  const [newlyAddedServiceId, setNewlyAddedServiceId] = useState(0);
  const [statusDel, setStatusDel] = useState(false);
  const [recodeAddedSuccessfully, setRecodeAddedSuccessfully] = useState(false);
  const [newRecordDetails, setNewRecordDetails] = useState();
  const [isAddOn, setIsAddOn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [groupData, setGroupData] = useState();
  const [disableGroupsFields, setDisableGroupFields] = useState(true);
  const [subServiceGroupCheckbox, setSubServiceGroupCheckbox] = useState(false);

  const setDataForGroupDetails = (groupID = "") => {
    setIsLoading(true);
    dispatch(getServiceGroups(groupID))
      .unwrap()
      .then((resp) => {
        dispatch(setServicesData(resp.data));
        setServiceGroup(groupID ? { data: [resp.data] } : resp);
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
  };
  useEffect(() => {
    const btnAttr = {
      pageHeader: locales[language].SERVICES,
      isVisible: false
    };
    emitter.setHeaderButtonAttr(btnAttr);
  }, []);
  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    // Component Load fetch data
    setDataForGroupDetails();
  }, [refreshServiceGroup]);

  useEffect(() => {
    // Update on isOpen Change
    setIsAddOn(false);
  }, [isOpen]);

  useEffect(() => {
    setRefreshKey(Math.random());
    return () => {
      setRefreshParent(false);
    };
  }, [refreshParent]);

  useEffect(() => {
    if (selectedService && selectedService?.serviceId) {
      // dispatch(fetchLocationDetails(selectedService?.serviceId));
    }
  }, [selectedService]);

  useEffect(() => {}, [serviceDetails]);

  useEffect(() => {
    const initialSelectedService = selectedGroupId && getAllServicesByGroupId(selectedGroupId);
    const _selectedService = initialSelectedService && initialSelectedService?.length && initialSelectedService[0];
    setSelectedService(_selectedService);
    newlyAddedServiceId && setNewlyAddedServiceId(0);
  }, [selectedGroupId]);

  const [listData, setListData] = useState();

  useEffect(() => {
    if (serviceGroup?.data) {
      if (["profile.updated", "service.deleted", "service.mapped"].includes(serviceCurrentState.state)) {
        const serviceGrpObj = _find(serviceGroup.data, { serviceGroupId: selectedGroupId });
        setListData(serviceGrpObj?.services);
        setSelectedService(serviceGrpObj?.services?.[0]);
      } else {
        setSelectedGroupId(serviceGroup?.data[0]?.serviceGroupId);
        setSelectedGroupName(serviceGroup?.data[0]?.serviceGroupName);
        setListData(serviceGroup?.data[0]?.services);
      }
    }
  }, [serviceGroup]);

  const handleClose = () => {
    setIsOpen(false);
    setSubServiceGroupCheckbox(false);
  };

  const handleSelectedService = (e) => {
    if (selectedService.serviceId !== e.serviceId) {
      // dispatch(getServiceDetailsById(e?.serviceId));
      setSelectedService(e);
    }
  };

  const getSelectedGroupId = (groupId) => {
    setSelectedGroupId(groupId);
  };

  const getSelectedGroupName = (groupName) => {
    setSelectedGroupName(groupName);
  };

  // WHEN SERVICE PROFILE UPDATED, GET LIST DATA AGAIN
  useEffect(() => {
    if (["profile.updated", "service.deleted", "service.mapped"].includes(serviceCurrentState.state)) {
      setDataForGroupDetails();
    }
  }, [serviceCurrentState]);

  const getAllServicesByGroupId = (currentGroupID = selectedGroupId) => {
    const listDt =
      serviceGroup &&
      serviceGroup?.data?.length &&
      serviceGroup?.data?.find((item) => item?.serviceGroupId === currentGroupID)?.services;

    setListData(listDt);
    return listDt;
  };

  useEffect(() => {
    let data = [];
    groupData?.map((item) => {
      if (item?.serviceGroupId === selectedGroupId) {
        data = [...item?.services];
      }
    });
    data?.length && setListData(data);
  }, [groupData]);

  const handleInfoPopupModalClose = () => {
    setRecodeAddedSuccessfully(false);
    setSubServiceGroupCheckbox(false);
  };

  useEffect(() => {
    if (statusDel === true) {
      setIsLoading(true);
      dispatch(getServiceGroups())
        .unwrap()
        .then((resp) => {
          resp?.data?.map((serviceGroup) => {
            if (serviceGroup?.serviceGroupId === selectedGroupId) {
              if (serviceGroup?.services?.length) {
                setSelectedService(serviceGroup?.services[0]);
              }
            }
          });
          setIsLoading(false);
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
          setIsLoading(false);
        });
      setStatusDel(false);
    }
  }, [statusDel]);
  return (
    <>
      {serviceGroup && serviceGroup?.data && (
        <ServiceGroup
          serviceData={serviceGroup?.data}
          getSelectedGroupId={getSelectedGroupId}
          getSelectedGroupName={getSelectedGroupName}
          setRefreshServiceGroup={setRefreshServiceGroup}
          setSelectedGroupId={setSelectedGroupId}
          selectedGroupId={selectedGroupId}
        />
      )}
      {!isLoading ? (
        <>
          {serviceGroup && serviceGroup.data?.length ? (
            <Box sx={serviceManagerStyle().serviceManagerMidSection}>
              <ServicesList
                servicesListData={listData}
                openAddNewService={setIsOpen}
                setSelectedService={handleSelectedService}
                selectedService={selectedService}
                setSelectedGroupName={setSelectedGroupName}
                updatedServiceData={selectedServiceData}
                setRefreshServiceGroup={setRefreshServiceGroup}
                newlyAddedServiceId={newlyAddedServiceId}
                selectedGroupId={selectedGroupId}
                setNewlyAddedServiceId={setNewlyAddedServiceId}
                disableGroupsFields={disableGroupsFields}
                setDisableGroupFields={setDisableGroupFields}
              />
              <ServiceMeta
                selectedService={selectedService}
                selectedGroupId={selectedGroupId}
                serviceGroupData={serviceGroup}
                selectedGroupName={selectedGroupName}
                setSelectedServiceData={setSelectedServiceData}
                setstatus={setStatusDel}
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
                disableGroupsFields={disableGroupsFields}
                servicesListData={listData}
                subServiceGroupCheckbox={subServiceGroupCheckbox}
                setSubServiceGroupCheckbox={setSubServiceGroupCheckbox}
                setRefreshServiceGroup={setRefreshServiceGroup}
              ></ServiceMeta>
            </Box>
          ) : null}
        </>
      ) : (
        <Backdrop open={isLoading} />
      )}
      <AddNewServiceDialog
        open={isOpen}
        handleClose={handleClose}
        selectedGroupId={selectedGroupId}
        serviceGroup={serviceGroup?.data}
        setRefreshParent={setRefreshParent}
        setNewlyAddedServiceId={setNewlyAddedServiceId}
        setRecodeAddedSuccessfully={setRecodeAddedSuccessfully}
        setNewRecordDetails={setNewRecordDetails}
        isAddOn={isAddOn}
        setIsAddOn={setIsAddOn}
        setGroupData={setGroupData}
        setSelectedGroupId={setSelectedGroupId}
        setDataForGroupDetails={setDataForGroupDetails}
        setIsLoading={setIsAddOn}
        subServiceGroupCheckbox={subServiceGroupCheckbox}
        setSubServiceGroupCheckbox={setSubServiceGroupCheckbox}
        setRefreshServiceGroup={setRefreshServiceGroup}
      ></AddNewServiceDialog>
      <ConfirmDialog
        open={recodeAddedSuccessfully}
        onClose={handleInfoPopupModalClose}
        btnTxt={locales[language].OKAY}
        showSave={true}
        showCancel={false}
        onSave={() => setRecodeAddedSuccessfully(false)}
        buttonAlign="center"
        sx={serviceManagerStyle().successDialogServices}
      >
        <Box component="div" sx={serviceManagerStyle().successDialogServicesWidth}>
          <Grid container>
            <Grid item xs={12} sx={serviceManagerStyle().centerAlign}>
              <CheckCircleIcon sx={{ color: "#5DCFB3", fontSize: 60 }}></CheckCircleIcon>
            </Grid>
            <Grid item xs={12} sx={serviceManagerStyle().centerAlign}>
              <Typography sx={serviceManagerStyle().awesomeText}>{locales[language].AWESOME}</Typography>
            </Grid>
            <Grid item xs={12} sx={serviceManagerStyle().centerAlign}>
              <Typography sx={serviceManagerStyle().creationServiceText}>
                {locales[language].SERVICE_CREATED}
              </Typography>
            </Grid>
            <Grid item xs={12} sx={serviceManagerStyle().centerAlign}>
              <Typography sx={serviceManagerStyle().newRecordSuccess}>{newRecordDetails?.displayName}</Typography>
            </Grid>
            <Grid item xs={12} sx={serviceManagerStyle().centerAlign}>
              <Typography sx={serviceManagerStyle().newRecordDetails}>
                {newRecordDetails?.addOnEventTypeIds?.length > 0
                  ? ` + ${newRecordDetails?.addOnEventTypeIds?.length + " " + locales[language].ADDONS} `
                  : ""}
                {newRecordDetails?.complementoryEventTypeIds?.length > 0
                  ? ` + ${newRecordDetails?.complementoryEventTypeIds?.length + " " + locales[language].COMPLIMENTARY}`
                  : ""}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default Services;

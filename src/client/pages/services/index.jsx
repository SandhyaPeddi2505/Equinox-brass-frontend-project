import React, { useEffect, useState, lazy } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { getServiceDetailsById } from "@redux/slices/serviceDetails";
import { REDUX_KEYS } from "@config/app-config";
import ServiceGroup from "./main/serviceGroup";
import ServicesList from "./main/ServicesList";
import ServiceMeta from "./main/ServiceMeta";
import AddNewServiceDialog from "./dialog/addNewService";
import serciceManagerStyle from "./ServicesStyleConstants";
import { Box } from "@mui/material";
import Grid from "@mui/material/Grid";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { setServicesData, getServicesData } from "@redux/slices/services.slice";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import "./index.scss";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import { find as _find } from "lodash";

const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));

const Services = (props) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const serviceCurrentState = useSelector((state) => state[REDUX_KEYS.SERVICES].serviceCurrentState);
  const serviceGroupData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [selectedGroupName, setSelectedGroupName] = useState();
  const [selectedServiceData, setSelectedServiceData] = useState();
  const [selectedService, setSelectedService] = useState();
  const [serviceGroup, setServiceGroup] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshServiceGroup, setRefreshServiceGroup] = useState(false);
  const [selectedServiceGroup, setSelectedServiceGroup] = useState({});
  const [refreshParent, setRefreshParent] = useState(false);
  const [refreshKey, setRefreshKey] = useState();
  const [newlyAddedServiceId, setNewlyAddedServiceId] = useState(0);
  const [statusDel, setStatusDel] = useState(false);
  const [recodeAddedSuccessfully, setRecodeAddedSuccessfully] = useState(false);
  const [newRecordDetails, setNewRecordDetails] = useState();

  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  const setDataForGroupDetails = (groupID = "") => {
    dispatch(getServiceGroups(groupID))
      .unwrap()
      .then((resp) => {
        setServiceGroup(groupID ? { data: [resp.data] } : resp);
        setSelectedServiceGroup(resp?.data[0]?.services);
      })
      .catch((err) => console.log(err));
    // dispatch(fetchLocationTax());

    // NOTE: NOT REQUIRED, CODE IS REPETATIVE
    // setSelectedGroupId(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupId);
    // setSelectedGroupName(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupName);
  };

  useEffect(() => {
    // Component Load fetch data
    setDataForGroupDetails();
  }, [refreshServiceGroup]);

  useEffect(() => {
    dispatch(getServicesData())
      .unwrap()
      .then((resp) => {
        dispatch(setServicesData(resp.data));
      });
  }, []);

  useEffect(() => {
    // Update on isOpen Change
  }, [isOpen]);

  useEffect(() => {
    setRefreshKey(Math.random());
    return () => {
      setRefreshParent(false);
    };
  }, [refreshParent]);

  useEffect(() => {
    if (selectedService) {
      dispatch(getServiceDetailsById(selectedService?.serviceId));
    }
    if (selectedService && selectedService?.serviceId) {
      dispatch(fetchLocationDetails(selectedService?.serviceId));
    }
  }, [selectedService]);

  useEffect(() => {}, [serviceDetails]);

  useEffect(() => {
    const initialSelectedService = selectedGroupId && getAllServicesByGroupId(selectedGroupId);
    setSelectedService(initialSelectedService && initialSelectedService?.length && initialSelectedService[0]);
    setNewlyAddedServiceId(0);
  }, [selectedGroupId]);

  const [listData, setListData] = useState();

  useEffect(() => {
    if (serviceGroup?.data) {
      if (serviceCurrentState.state === "profile.updated") {
        const serviceGrpObj = _find(serviceGroup.data, { serviceGroupId: selectedGroupId });
        setListData(serviceGrpObj.services);
        setSelectedService(serviceGrpObj.services?.[0]);
      } else {
        setSelectedGroupId(serviceGroup.data[0].serviceGroupId);
        setSelectedGroupName(serviceGroup.data[0].serviceGroupName);
        setListData(serviceGroup.data[0].services);
      }
    }
  }, [serviceGroup]);
  // }, [serviceGroup && serviceGroup?.data?.length]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSelectedService = (e) => {
    dispatch(getServiceDetailsById(e?.serviceId));
    setSelectedService(e);
  };

  const getSelectedGroupId = (groupId) => {
    setSelectedGroupId(groupId);
  };

  const getSelectedGroupName = (groupName) => {
    setSelectedGroupName(groupName);
  };

  const [refreshList, setRefreshList] = useState(false);

  useEffect(() => {
    if (refreshList) setDataForGroupDetails();

    setRefreshList(false);
    // getAllServicesByGroupId();
    console.log("refresh list now", refreshList);
  }, [refreshList]);

  useEffect(() => {
    console.log("serviceCurrentState", serviceCurrentState);
    if (serviceCurrentState.state === "profile.updated") {
      console.log("inside serviceCurrentState");
      // getAllServicesByGroupId();
      // setDataForGroupDetails(serviceCurrentState.data.groupId);
      setDataForGroupDetails();
    }
  }, [serviceCurrentState]);

  useEffect(() => {}, [listData]);

  const getAllServicesByGroupId = (currentGroupID = selectedGroupId) => {
    const listDt =
      serviceGroup &&
      serviceGroup?.data?.length &&
      serviceGroup?.data?.find((item) => item.serviceGroupId === currentGroupID)?.services;

    setListData(listDt);
    return listDt;
  };

  const demo = (data) => {
    serviceGroup.data?.map((item) => {
      if (item.serviceGroupId === data) {
        setSelectedServiceGroup(item);
      }
    });
  };

  const handleInfoPopupModalClose = () => {
    setRecodeAddedSuccessfully(false);
  };

  useEffect(() => {
    if (statusDel === true) {
      dispatch(getServiceGroups())
        .unwrap()
        .then((resp) => {
          resp.map((data) => {
            if (data.serviceGroupId === selectedGroupId) {
              setServiceGroup(data);
              setSelectedServiceGroup(data?.services);
            }
          });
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
          demo={demo}
        />
      )}
      {/* {serviceGroup && serviceGroup.data?.length ? ( */}
      <Box sx={serciceManagerStyle().serviceManagerMidSection}>
        <ServicesList
          // servicesListData={getAllServicesByGroupId(selectedGroupId)}
          servicesListData={listData}
          openAddNewService={setIsOpen}
          setSelectedService={handleSelectedService}
          selectedService={selectedService}
          setSelectedGroupName={setSelectedGroupName}
          updatedServiceData={selectedServiceData}
          setRefreshServiceGroup={setRefreshServiceGroup}
          newlyAddedServiceId={newlyAddedServiceId}
        />
        <ServiceMeta
          selectedService={selectedService}
          selectedGroupId={selectedGroupId}
          serviceGroupData={serviceGroup}
          selectedGroupName={selectedGroupName}
          setRefreshList={setRefreshList}
          setSelectedServiceData={setSelectedServiceData}
          setstatus={setStatusDel}
        ></ServiceMeta>
      </Box>
      {/* ) : null} */}
      <AddNewServiceDialog
        open={isOpen}
        handleClose={handleClose}
        serviceGroup={serviceGroup?.data}
        setRefreshParent={setRefreshParent}
        setNewlyAddedServiceId={setNewlyAddedServiceId}
        setRecodeAddedSuccessfully={setRecodeAddedSuccessfully}
        setNewRecordDetails={setNewRecordDetails}
      ></AddNewServiceDialog>
      <ConfirmDialog
        open={recodeAddedSuccessfully}
        onClose={handleInfoPopupModalClose}
        btnTxt={locales[language].OKAY}
        showCancel={false}
        onSave={() => setRecodeAddedSuccessfully(false)}
        buttonAlign="center"
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sx={serciceManagerStyle().centerAlign}>
              <CheckCircleIcon sx={{ color: "#5DCFB3", fontSize: 60 }}></CheckCircleIcon>
            </Grid>
            <Grid item xs={12} sx={serciceManagerStyle().centerAlign}>
              <h2>{locales[language].AWESOME}</h2>
            </Grid>
            <Grid item xs={12} sx={serciceManagerStyle().centerAlign}>
              <h3>{locales[language].SERVICE_CREATED}</h3>
            </Grid>
            <Grid item xs={12} sx={serciceManagerStyle().centerAlign}>
              <h4>{newRecordDetails?.displayName}</h4>
            </Grid>
            <Grid item xs={12} sx={serciceManagerStyle().centerAlign}>
              <h4>
                {newRecordDetails?.addOnEventTypeIds?.length > 0
                  ? ` + ${newRecordDetails?.addOnEventTypeIds?.length + " " + locales[language].ADDONS} `
                  : ""}
                {newRecordDetails?.complementoryEventTypeIds?.length > 0
                  ? ` + ${newRecordDetails?.complementoryEventTypeIds?.length + " " + locales[language].COMPLIMENTARY}`
                  : ""}
              </h4>
            </Grid>
          </Grid>
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default Services;

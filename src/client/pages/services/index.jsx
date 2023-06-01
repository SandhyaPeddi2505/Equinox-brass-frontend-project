import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { getServiceDetailsById } from "@redux/slices/serviceDetails";
import { REDUX_KEYS } from "@config/app-config";
import { fetchLocationTax } from "@redux/slices/locationDefultSlice";
import ServiceGroup from "./main/serviceGroup";
import ServicesList from "./main/ServicesList";
import ServiceMeta from "./main/ServiceMeta";
import AddNewServiceDialog from "./dialog/addNewService";
import serciceManagerStyle from "./ServicesStyleConstants";
import { setServicesData, getServicesData } from "@redux/slices/services.slice";
import "./index.scss";

const Services = (props) => {
  const dispatch = useDispatch();
  const serviceGroupData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [selectedGroupName, setSelectedGroupName] = useState();
  const [selectedService, setSelectedService] = useState();
  const [serviceGroup, setServiceGroup] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshServiceGroup, setRefreshServiceGroup] = useState(false);
  const [selectedServiceGroup, setSelectedServiceGroup] = useState({});

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).addOnsData.data;

  const setDataForGroupDetails = () => {
    dispatch(getServiceGroups())
      .unwrap()
      .then((resp) => {
        setServiceGroup(resp);
        setSelectedServiceGroup(resp?.data[0]?.services);
      })
      .catch((err) => console.log(err));
    dispatch(fetchLocationTax());
    setSelectedGroupId(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupId);
    setSelectedGroupName(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupName);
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
    if (selectedService) {
      dispatch(getServiceDetailsById(selectedService?.serviceId));
    }
  }, [selectedService]);

  useEffect(() => {}, [serviceDetails]);

  useEffect(() => {
    const initialSelectedService = selectedGroupId && getAllServicesByGroupId(selectedGroupId);
    setSelectedService(initialSelectedService && initialSelectedService?.length && initialSelectedService[0]);
  }, [selectedGroupId]);

  const [listData, setListData] = useState();

  useEffect(() => {
    console.log("🖖 ~ file: index.jsx:77 ~ useEffect ~ serviceGroup:", serviceGroup);
    if (serviceGroup?.data?.length) {
      setSelectedGroupId(serviceGroup.data[0].serviceGroupId);
      setSelectedGroupName(serviceGroup.data[0].serviceGroupName);
      // serviceGroup?.data?.find((item) => item.serviceGroupId === currentGroupID)?.services;
      setListData(serviceGroup.data[0].services);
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
    if(refreshList) setDataForGroupDetails();

    setRefreshList(false);
    // getAllServicesByGroupId();
    console.log("refresh list now", refreshList);
  }, [refreshList]);

  useEffect(() => {
    console.log("🖖 ~ file: index.jsx:108 ~ Services ~ listData:",refreshList, listData);
  }, [listData]);

  const getAllServicesByGroupId = (currentGroupID = selectedGroupId) => {
    const listDt =
      serviceGroup &&
      serviceGroup?.data?.length &&
      serviceGroup?.data?.find((item) => item.serviceGroupId === currentGroupID)?.services;

    setListData(listDt);
    console.log("🖖 ~ file: index.jsx:119 ~ called function getAllServicesByGroupId:", listData);
    return listDt;
  };

  const demo = (data) => {
    serviceGroup.data?.map((item) => {
      if (item.serviceGroupId === data) {
        setSelectedServiceGroup(item);
      }
    });
  };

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
      {serviceGroup && serviceGroup.data?.length ? (
        <Box sx={serciceManagerStyle().serviceManagerMidSection}>
          <ServicesList
            // servicesListData={getAllServicesByGroupId(selectedGroupId)}
            servicesListData={listData}
            openAddNewService={setIsOpen}
            setSelectedService={handleSelectedService}
            selectedService={selectedService}
            selectedGroupId={selectedGroupId}
          />
          <ServiceMeta
            selectedService={selectedService}
            selectedGroupId={selectedGroupId}
            serviceGroupData={serviceGroup}
            selectedGroupName={selectedGroupName}
            setRefreshList={setRefreshList}
          ></ServiceMeta>
        </Box>
      ) : null}
      <AddNewServiceDialog
        open={isOpen}
        handleClose={handleClose}
        serviceGroup={serviceGroup?.data}
      ></AddNewServiceDialog>
    </>
  );
};

export default Services;

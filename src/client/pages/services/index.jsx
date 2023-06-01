import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { getServiceDetailsById } from "@redux/slices/serviceDetails";
import { REDUX_KEYS } from "@config/app-config";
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
  const [selectedServiceData, setSelectedServiceData] = useState();
  const [selectedService, setSelectedService] = useState();
  const [serviceGroup, setServiceGroup] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshServiceGroup, setRefreshServiceGroup] = useState(false);
  const [selectedServiceGroup, setSelectedServiceGroup] = useState({});

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).addOnsData.data;

  useEffect(() => {
    // Component Load fetch data
    dispatch(getServiceGroups())
      .unwrap()
      .then((resp) => {
        setServiceGroup(resp);
        setSelectedServiceGroup(resp?.data[0]?.services);
      })
      .catch((err) => {
        console.log(err);
      });
    setSelectedGroupId(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupId);
    setSelectedGroupName(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupName);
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

  useEffect(() => {
    if (serviceGroup?.data?.length) {
      setSelectedGroupId(serviceGroup.data[0].serviceGroupId);
      setSelectedGroupName(serviceGroup.data[0].serviceGroupName);
    }
  }, [serviceGroup && serviceGroup?.data?.length]);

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

  const getAllServicesByGroupId = (getAllServicesByGroupId) => {
    return (
      serviceGroup &&
      serviceGroup?.data?.length &&
      serviceGroup?.data?.find((item) => item.serviceGroupId === getAllServicesByGroupId)?.services
    );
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
            servicesListData={getAllServicesByGroupId(selectedGroupId)}
            openAddNewService={setIsOpen}
            setSelectedService={handleSelectedService}
            selectedService={selectedService}
            selectedGroupId={selectedGroupId}
            setSelectedGroupName={setSelectedGroupName}
            updatedServiceData={selectedServiceData}
          />
          <ServiceMeta
            selectedService={selectedService}
            selectedGroupId={selectedGroupId}
            serviceGroupData={serviceGroup}
            selectedGroupName={selectedGroupName}
            setSelectedServiceData={setSelectedServiceData}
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

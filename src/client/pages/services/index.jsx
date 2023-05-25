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
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [selectedService, setSelectedService] = useState();
  const [serviceGroup, setServiceGroup] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshServiceGroup, setRefreshServiceGroup] = useState(false);

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).addOnsData.data;

  useEffect(() => {
    // Component Load fetch data
    dispatch(getServiceGroups())
      .unwrap()
      .then((resp) => {
        setServiceGroup(resp);
        // setServiceGroup(tmpData);
      })
      .catch((err) => {
        console.log(err);
      });
    dispatch(fetchLocationTax());
    setSelectedGroupId(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupId);
    
  }, [refreshServiceGroup]);

  useEffect(() => {

    dispatch(getServicesData())
      .unwrap()
      .then((resp) => {
        // dispatch(setServicesData(tmpData.data));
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
    const initialSelectedService = getAllServicesByGroupId(selectedGroupId);
    setSelectedService(initialSelectedService && initialSelectedService?.length && initialSelectedService[0]);
  }, [selectedGroupId]);

  useEffect(() => {
    if (serviceGroup?.data?.length) {
      setSelectedGroupId(serviceGroup.data[0].serviceGroupId);
    }
  }, [serviceGroup]);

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

  const getAllServicesByGroupId = (getAllServicesByGroupId) => {

    if (serviceGroup && serviceGroup.data?.length) {
      const a = serviceGroup.data.find((item) => item.serviceGroupId === getAllServicesByGroupId);
    }
    return (
      // serviceGroup && serviceGroup?.length && serviceGroup.find((item) => item.id === getAllServicesByGroupId)?.services
      serviceGroup &&
      serviceGroup.data?.length &&
      serviceGroup.data.find((item) => item.serviceGroupId === getAllServicesByGroupId)?.services
    );
  };

  return (
    <>
      {serviceGroup && serviceGroup.data?.length && (
        <ServiceGroup
          serviceData={serviceGroup?.data}
          getSelectedGroupId={getSelectedGroupId}
          setRefreshServiceGroup={setRefreshServiceGroup}
        />
      )}
      {serviceGroup && serviceGroup.data?.length ? (
        <Box sx={serciceManagerStyle().serviceManagerMidSection}>
          <ServicesList
            servicesListData={getAllServicesByGroupId(selectedGroupId)}
            openAddNewService={setIsOpen}
            setSelectedService={handleSelectedService}
            selectedService={selectedService}
          />
          <ServiceMeta
            selectedService={selectedService}
            selectedGroupId={selectedGroupId}
            serviceGroupData={serviceGroup}
          ></ServiceMeta>
        </Box>
      ) : null}
      <AddNewServiceDialog open={isOpen} handleClose={handleClose} serviceGroup={serviceGroup}></AddNewServiceDialog>
    </>
  );
};

export default Services;

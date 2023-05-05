import React, { useState,useEffect } from "react";
import { Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { REDUX_KEYS } from "@config/app-config";
import { fetchLocationTax } from "@redux/slices/locationDefultSlice";
import ServiceMeta from "./main/ServiceMeta";
import ServicesList from "./main/ServicesList";
import ServiceGroup from "./main/serviceGroup";
import AddNewServiceDialog from "./dialog/addNewService";
import serciceManagerStyle from "./ServicesStyleConstants";
import "./index.scss";

const Services = (props) => {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const [selectedService, setSelectedService] = useState(serviceData?.data?.[0]?.services?.[0])
  const [isOpen, setIsOpen] = useState(false)

  const fetchData = {
    fnGetServiceGroups: async () => {
      await dispatch(getServiceGroups());
    },
    fnGetLocationTax: async () => {
      await dispatch(fetchLocationTax());
    } 
  };

  useEffect(() => { //Component Load fetch data
    fetchData.fnGetServiceGroups().then(fetchData.fnGetLocationTax())
  }, []);

  useEffect(() => {//Update on isOpen Change
  }, [isOpen])

  useEffect(() => {//Update on selectedService Change
  }, [selectedService])

  useEffect(() => {
    setSelectedService(serviceData?.data?.[0]?.services?.[0])
  }, serviceData?.data?.[0]?.services)
  
  const handleClose = () => {
    setIsOpen(false)
  }

  const handleSelectedService = (e) => {
    setSelectedService(e);
  };

  return (
    <>
      <ServiceGroup/>
      <Box sx={serciceManagerStyle().serviceManagerMidSection}>
        <ServicesList 
          servicesListData={serviceData?.data?.[0]?.services} 
          openAddNewService={setIsOpen}
          setSelectedService={handleSelectedService}
          selectedService={selectedService}
        />
        <ServiceMeta selectedService={selectedService}></ServiceMeta>
      </Box>
      <AddNewServiceDialog open={isOpen} handleClose={handleClose}></AddNewServiceDialog>
    </>
  );
};

export default Services;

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
  const [selectedService, setSelectedService] = useState();
  const [serviceGroup, setServiceGroup] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshServiceGroup, setRefreshServiceGroup] = useState(false);
  const [selectedServiceGroup, setSelectedServiceGroup] = useState({});

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).addOnsData.data;

  console.log("✅ selectedServiceGroup    ", selectedServiceGroup);
  console.log("✅ e///////////   ", serviceGroup);

  useEffect(() => {
    // Component Load fetch data
    dispatch(getServiceGroups())
      .unwrap()
      .then((resp) => {
        setServiceGroup(resp);
      })
      .catch((err) => {
        console.log(err);
      });
    dispatch(fetchLocationTax());
    setSelectedGroupId(serviceGroup && serviceGroup?.data.length && serviceGroup.data[0].serviceGroupId);
  }, [refreshServiceGroup]);
  useEffect(() => {
    dispatch(setServicesData(servicesData));
  }, [servicesData]);

  useEffect(() => {
    // Update on isOpen Change
  }, [isOpen]);

  useEffect(() => {
    dispatch(getServiceDetailsById(selectedService?.id));
  }, [selectedService]);

  useEffect(() => {}, [serviceDetails]);

  useEffect(() => {
    const initialSelectedService =
      selectedServiceGroup && selectedServiceGroup?.services?.length && selectedServiceGroup?.services[0];
    console.log({ initialSelectedService });
    setSelectedService(initialSelectedService);
  }, [selectedGroupId]);

  useEffect(() => {
    setSelectedGroupId(serviceGroup && serviceGroup.length && serviceGroup[0].id);
  }, [serviceGroup && serviceGroup?.length]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSelectedService = (e) => {
    dispatch(getServiceDetailsById(e?.id));
    setSelectedService(e);
  };

  const getSelectedGroupId = (groupId) => {
    setSelectedGroupId(groupId);
  };

  const getAllServicesByGroupId = (getAllServicesByGroupId) => {
    return (
      serviceGroup && serviceGroup?.length && serviceGroup.find((item) => item.id === getAllServicesByGroupId)?.services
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
          setRefreshServiceGroup={setRefreshServiceGroup}
          demo={demo}
        />
      )}
      {serviceGroup && serviceGroup?.data?.length ? (
        <Box sx={serciceManagerStyle().serviceManagerMidSection}>
          <ServicesList
            servicesListData={selectedServiceGroup?.services} //getAllServicesByGroupId(selectedGroupId)
            openAddNewService={setIsOpen}
            setSelectedService={handleSelectedService}
            selectedService={selectedService}
          />
          <ServiceMeta
            selectedService={selectedService}
            selectedGroupId={selectedGroupId}
            serviceGroupData={serviceGroup?.data}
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

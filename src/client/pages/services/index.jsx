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
  // const { serviceGroup } = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [selectedService, setSelectedService] = useState();
  const [serviceGroup, setServiceGroup] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [refreshServiceGroup, setRefreshServiceGroup] = useState(false);

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).addOnsData.data;
  console.log("🖖 ~ file: index.jsx:27 ~ Services ~ servicesData:", servicesData);

  const tmpData = {
    status: "Success",
    data: [
      {
        serviceGroupId: 7,
        serviceGroupName: "Gym",
        description: "Gym",
        displayName: "Gym",
        orgClientId: null,
        services: [
          {
            serviceId: 2,
            serviceName: "Chiro Massage 1",
            displayName: "Chiro Massage 1 Display",
            eventServiceType: "addOn",
            addOnIds: [],
            complemIDs: []
          },
          {
            serviceId: 3,
            serviceName: "BodyMass",
            displayName: "BodyMass Display",
            eventServiceType: "regular",
            addOnIds: [],
            complemIDs: []
          }
        ],
        createdOn: "2023-05-22T15:27:52.494+00:00",
        modifiedOn: null,
        createdBy: "Pilates.tuser1est@equinox.com",
        modifiedBy: null,
        colorCode: null,
        iconURL: "specialities",
        isActive: true
      },
      {
        serviceGroupId: 2,
        serviceGroupName: "Skincare",
        description: "Skincare descrption st",
        displayName: "Skincare displayname ts",
        orgClientId: 0,
        services: [],
        createdOn: "2023-05-19T12:43:24.994+00:00",
        modifiedOn: "2023-05-23T06:53:29.144+00:00",
        createdBy: "testqa",
        modifiedBy: "Testqa",
        colorCode: "black",
        iconURL: "TestQA",
        isActive: true
      },
      {
        serviceGroupId: 24,
        serviceGroupName: "Body Waxing Service",
        description: "Body Waxing Service Desc",
        displayName: "Body Waxing Display",
        orgClientId: 0,
        services: [
          {
            serviceId: 3,
            serviceName: "Chiro Massage",
            displayName: "Chiro Massage Display",
            eventServiceType: "addOn"
          }
        ],
        createdOn: "2023-05-23T11:06:32.364+00:00",
        modifiedOn: null,
        createdBy: "1",
        modifiedBy: null,
        colorCode: "white",
        iconURL: "c://Images/icon_1.png",
        isActive: true
      },
      {
        serviceGroupId: 27,
        serviceGroupName: "Body scrub Service",
        description: "Body Waxing Service Desc",
        displayName: "Body Waxing Display",
        orgClientId: 0,
        services: [],
        createdOn: "2023-05-23T12:34:52.468+00:00",
        modifiedOn: null,
        createdBy: "1",
        modifiedBy: null,
        colorCode: "white",
        iconURL: "c://Images/icon_1.png",
        isActive: true
      },
      {
        serviceGroupId: 28,
        serviceGroupName: "Body Mass Service",
        description: "Body weight loss Service Desc",
        displayName: "Body weight Display",
        orgClientId: 0,
        services: [
          {
            serviceId: 6,
            serviceName: "Chiro trainning",
            displayName: "Chiro Massage Display"
          }
        ],
        createdOn: "2023-05-23T13:21:33.603+00:00",
        modifiedOn: null,
        createdBy: "1",
        modifiedBy: null,
        colorCode: "white",
        iconURL: "c://Images/icon_1.png",
        isActive: true
      },
      {
        serviceGroupId: 29,
        serviceGroupName: "Body Service",
        description: "Body  Service Desc",
        displayName: "Body  Display",
        orgClientId: 0,
        services: [
          {
            serviceId: 8,
            serviceName: "Zumba ",
            displayName: "Zumba Massage Display"
          }
        ],
        createdOn: "2023-05-23T15:30:17.110+00:00",
        modifiedOn: null,
        createdBy: "1",
        modifiedBy: null,
        colorCode: "white",
        iconURL: "c://Images/icon_1.png",
        isActive: true
      },
      {
        serviceGroupId: 30,
        serviceGroupName: "check Mass Service",
        description: "check weight loss Service Desc",
        displayName: "check weight Display",
        orgClientId: 0,
        services: [
          {
            serviceId: 9,
            serviceName: "Dance ",
            displayName: "Dance Massage Display"
          }
        ],
        createdOn: "2023-05-23T16:14:57.956+00:00",
        modifiedOn: null,
        createdBy: "1",
        modifiedBy: null,
        colorCode: "white",
        iconURL: "c://Images/icon_1.png",
        isActive: true
      },
      {
        serviceGroupId: 31,
        serviceGroupName: "spa",
        description: "spa",
        displayName: "spa",
        orgClientId: 0,
        services: [],
        createdOn: "2023-05-23T16:59:40.442+00:00",
        modifiedOn: "2023-05-23T17:00:04.718+00:00",
        createdBy: "Pilates.tuser1est@equinox.com",
        modifiedBy: "Pilates.tuser1est@equinox.com",
        colorCode: null,
        iconURL: "bodywork",
        isActive: true
      },
      {
        serviceGroupId: 32,
        serviceGroupName: "Body Data Mass Service",
        description: "Body  Service Desc",
        displayName: "Body  Display",
        orgClientId: 0,
        services: [
          {
            serviceId: 10,
            serviceName: "BodyMass ",
            displayName: "BodyMass Massage Display"
          }
        ],
        createdOn: "2023-05-23T17:18:36.665+00:00",
        modifiedOn: null,
        createdBy: "1",
        modifiedBy: null,
        colorCode: "white",
        iconURL: "c://Images/icon_1.png",
        isActive: true
      },
      {
        serviceGroupId: 33,
        serviceGroupName: "Rahul Arbat",
        description: "testttt",
        displayName: "Rahul Arbat",
        orgClientId: 0,
        services: [],
        createdOn: "2023-05-24T07:56:54.971+00:00",
        modifiedOn: "2023-05-24T07:57:02.311+00:00",
        createdBy: "Rahul.Arbat@equinox.com",
        modifiedBy: "Rahul.Arbat@equinox.com",
        colorCode: null,
        iconURL: "skincare",
        isActive: true
      },
      {
        serviceGroupId: 1,
        serviceGroupName: "Bodyworks",
        description: "bodyworks desciprion test",
        displayName: "Bodyworks",
        orgClientId: 0,
        services: [],
        createdOn: "2023-05-19T12:43:24.994+00:00",
        modifiedOn: "2023-05-24T07:57:19.572+00:00",
        createdBy: "testqa",
        modifiedBy: "Rahul.Arbat@equinox.com",
        colorCode: null,
        iconURL: "bodywork",
        isActive: true
      }
    ],
    count: 0
  };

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
    console.log("inside refreshServiceGroup", refreshServiceGroup, serviceGroup);
  }, [refreshServiceGroup]);

  useEffect(() => {
    console.log("Calling here");

    dispatch(getServicesData())
      .unwrap()
      .then((resp) => {
        console.log("🖖 ~ file: index.jsx:263 ~ .then ~ resp:", resp.data, tmpData.data);
        dispatch(setServicesData(tmpData.data));
        // dispatch(setServicesData(resp.data));
      });

    // dispatch(setServicesData(servicesData));
    // }, [servicesData]);
  }, []);

  useEffect(() => {
    // Update on isOpen Change
  }, [isOpen]);

  useEffect(() => {
    console.log("selectedService", selectedService);
    if(selectedService){
      // dispatch(getServiceDetailsById(selectedService?.id));
      dispatch(getServiceDetailsById(selectedService?.serviceId));
    }
  }, [selectedService]);

  useEffect(() => {}, [serviceDetails]);

  useEffect(() => {
    const initialSelectedService = getAllServicesByGroupId(selectedGroupId);
    setSelectedService(initialSelectedService && initialSelectedService?.length && initialSelectedService[0]);
    console.log("In side selectedGroupId dependancy", initialSelectedService, selectedGroupId);
  }, [selectedGroupId]);

  useEffect(() => {
    if (serviceGroup?.data?.length) {
      // setSelectedGroupId(serviceGroup.data[0].id);
      setSelectedGroupId(serviceGroup.data[0].serviceGroupId);
      console.log("Service group length has it is", serviceGroup);
    }
  }, [serviceGroup]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSelectedService = (e) => {
    console.log("🖖 ~ file: index.jsx:316 ~ handleSelectedService ~ e:", e);
  
    dispatch(getServiceDetailsById(e?.serviceId));
    setSelectedService(e);
  };

  const getSelectedGroupId = (groupId) => {
    setSelectedGroupId(groupId);
  };

  useEffect(() => {
    console.log("🖖 ~ file: index.jsx:53 ~ Services ~ selectedService:", selectedService);
  }, [selectedService]);

  useEffect(() => {
    console.log("🖖 ~ file: index.jsx:53 ~ Services ~ selectedGroupId:", selectedGroupId);
  }, [selectedGroupId]);

  useEffect(() => {
    console.log("🖖 ~ file: index.jsx:53 ~ Services ~ selectedGroup:", serviceGroup);
  }, [serviceGroup]);

  const getAllServicesByGroupId = (getAllServicesByGroupId) => {
    // console.log("🖖 ~ file: index.jsx:99 ~ getAllServicesByGroupId ~ serviceGroup && serviceGroup?.length:", serviceGroup);

    if (serviceGroup && serviceGroup.data?.length) {
      const a = serviceGroup.data.find((item) => item.serviceGroupId === getAllServicesByGroupId);

      console.log("found a", a);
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
      {/* <AddNewServiceDialog open={isOpen} handleClose={handleClose} serviceGroup={serviceGroup}></AddNewServiceDialog> */}
    </>
  );
};

export default Services;

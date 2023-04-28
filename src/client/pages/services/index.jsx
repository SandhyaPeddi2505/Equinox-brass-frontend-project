import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { REDUX_KEYS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";

import ServicesList from "./main/ServicesList";
import ServiceMeta from "./main/ServiceMeta";
import ServiceGroup from "./main/serviceGroup";

const Services = (props) => {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);

  useEffect(() => {
    dispatch(getServiceGroups());
  }, []);

  return (
    <>
      <ServiceGroup />
      <Box sx={{ display: "flex", height: "650px" }}>
        <ServicesList servicesListData={serviceData?.data?.[0]?.services}></ServicesList>
        <ServiceMeta></ServiceMeta>
      </Box>
    </>
  );
};

export default Services;

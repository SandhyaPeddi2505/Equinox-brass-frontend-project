import {
  Autocomplete,
  Badge,
  Box,
  Button,
  Chip,
  Grid,
  Link,
  List,
  ListItem,
  ListItemButton,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AddOns from "@pages/services/main/AddOns";
import ComplimentaryService from "@pages/services/main/ComplimentaryService";
import PropTypes from "prop-types";
import { REDUX_KEYS } from "@config/app-config";
import ServiceMeta from "./main/ServiceMeta";
import ServicesList from "./main/ServicesList";
import bodyworkIcon from "@assets/images/svg/bodywork-icon.svg";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import skincareIcon from "@assets/images/svg/skincare-icon.svg";
import specialitiesIcon from "@assets/images/svg/specialities-icon.svg";

const Services = (props) => {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);

  useEffect(() => {
    dispatch(getServiceGroups());
  }, []);

  return (
    <>
      <Box sx={{ display: "flex", height: "650px" }}>
        <ServicesList servicesListData={serviceData?.data?.[0]?.services}></ServicesList>
        <ServiceMeta></ServiceMeta>
      </Box>
    </>
  );
};

export default Services;

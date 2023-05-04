import React, { useState,useEffect, lazy } from "react";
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
import { useDispatch, useSelector } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import {
  fetchLocationTax,
} from "@redux/slices/locationDefultSlice";
import ServicesList from "./main/ServicesList";

import AddOns from "@pages/services/main/AddOns";
import ComplimentaryService from "@pages/services/main/ComplimentaryService";
import PropTypes from "prop-types";
import { REDUX_KEYS } from "@config/app-config";
import ServiceMeta from "./main/ServiceMeta";
import ServiceGroup from "./main/serviceGroup";
import bodyworkIcon from "@assets/images/svg/bodywork-icon.svg";
import skincareIcon from "@assets/images/svg/skincare-icon.svg";
import specialitiesIcon from "@assets/images/svg/specialities-icon.svg";
import { setServicesData, getServicesData } from "@redux/slices/services.slice";

const Services = (props) => {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const [name ,setGrpName] = useState({});
 


  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).addOnsData.data;

  useEffect(() => {
    dispatch(getServiceGroups());
    dispatch(getServicesData());
  }, []);

  useEffect(() => {
      dispatch(getServiceGroups());
      dispatch(fetchLocationTax());
  }, []);

  const getName = (n) => {
    serviceData.map((data,index)=>{
        if(data.name === n){
          setGrpName(data);
        }
    })
  }
  
  useEffect(() => {
    dispatch(setServicesData(servicesData));
  }, [servicesData]);

  return (
    <>
      <ServiceGroup getname={getName}/>
      <Box sx={{ display: "flex", height: "650px" }}>
        <ServicesList servicesListData={Object.keys(name)==0 ?serviceData[0]:name}></ServicesList>
        <ServiceMeta></ServiceMeta>
      </Box>
    </>
  );
};

export default Services;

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
import ServiceGroup from "./main/serviceGroup";
import ServicesList from "./main/ServicesList";
import bodyworkIcon from "@assets/images/svg/bodywork-icon.svg";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import skincareIcon from "@assets/images/svg/skincare-icon.svg";
import specialitiesIcon from "@assets/images/svg/specialities-icon.svg";

const Services = (props) => {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const [name ,setGrpName] = useState({});
 
  useEffect(() => {
    dispatch(getServiceGroups());
  }, []);

  const getName = (n) => {
    serviceData.map((data,index)=>{
        if(data.name === n){
          setGrpName(data);
        }
    })
  }

  console.log('✅ name  from index   ', name)
  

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

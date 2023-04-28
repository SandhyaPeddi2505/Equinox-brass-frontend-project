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

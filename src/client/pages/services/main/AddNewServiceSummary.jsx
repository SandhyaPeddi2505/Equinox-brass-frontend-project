import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { experimentalStyled as styled } from "@mui/material/styles";
import { Box, Typography, Grid, Chip, Divider, FormLabel } from "@mui/material";
import { locales } from "@translations";
import dialogStyle from "../ServicesStyleConstants";

const AddNewServiceSummary = ({ getValues, addOnsData, selectedAddOnsList, selectedComplList }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const servicesData = useSelector((state) => state.services);

  const selectedAdOns = [];
  servicesData?.addOnsData?.data?.data?.map((service) => {
    service?.services?.map((addOns) => {
      selectedAddOnsList.includes(addOns.serviceId) && selectedAdOns.push(addOns.serviceName);
    });
  });

  const selectedComple = [];
  servicesData?.addOnsData?.data?.data?.map((service) => {
    service?.services?.map((addOns) => {
      selectedComplList.includes(addOns.serviceId) && selectedComple.push(addOns.serviceName);
    });
  });

  const { language } = globalReducer;
  const summary = getValues();
  const Item = styled(Grid)(({ theme }) => ({
    ...theme.typography.body1,
    padding: theme.spacing(2),
    textAlign: "left",
    color: theme.palette.text.secondary
  }));

  const getSelectedServices = (selectedServices) => {
    const serviceNameList = [];
    addOnsData.map((item) => {
      item?.subGroup?.map((subItem) => {
        serviceNameList.push(selectedServices?.includes(subItem.id) ? subItem.name : null);
      });
    });
    return serviceNameList?.filter(Boolean)?.join(", ");
  };

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: "700", fontSize: "14px", color: "#44455D", marginBottom: "8px" }} gutterBottom>
            {summary?.name} <Chip label={summary?.serviceType ? locales[language].ADDONS : locales[language].REGULAR} />
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Divider sx={{ mt: 2, mb: 2 }}></Divider>
        </Grid>
        <Grid item xs={12} container spacing={2}>
          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].BASE_PRICE}
            </FormLabel>
            <Typography
              sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
              gutterBottom
            >
              $ {summary?.basePrice}
            </Typography>
          </Item>
          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].SERVICE_GROUP}
            </FormLabel>
            <Typography
              sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
              gutterBottom
            >
              {summary?.name}
            </Typography>
          </Item>

          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].DURATION}
            </FormLabel>
            <Typography
              variant="body1"
              sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
              gutterBottom
            >
              {summary?.duration} Min
            </Typography>
          </Item>
          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].PREPARATION_TIME}
            </FormLabel>
            <Typography
              sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
              gutterBottom
            >
              {summary?.preparationTime} Min
            </Typography>
          </Item>
          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].CLEANUP_TIME}
            </FormLabel>
            <Typography
              sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
              gutterBottom
            >
              {summary?.cleanUpTime} Min
            </Typography>
          </Item>
        </Grid>
        <Grid>
          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].INSTRUCTIONS}
            </FormLabel>
            <Typography
            sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
            gutterBottom
          >
            {summary?.instructions}
          </Typography>
          </Item>
          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].ADDONS}
            </FormLabel>
            <Typography
              sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
              gutterBottom
            >
              {selectedAdOns?.join()}
            </Typography>
          </Item>
       
         
        </Grid>
        <Grid>
        <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].DESCRIPTION}
            </FormLabel>
            <Typography
            sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
            gutterBottom
          >
            {summary?.description}
          </Typography>
          </Item>
          <Item>
            <FormLabel
              id="demo-radio-buttons-group-label"
              sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            >
              {locales[language].COMPLIMENTARY}
            </FormLabel>
            <Typography
              sx={{ fontWeight: "700", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
              gutterBottom
            >
              {selectedComple?.join()}
            </Typography>
          </Item>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AddNewServiceSummary;

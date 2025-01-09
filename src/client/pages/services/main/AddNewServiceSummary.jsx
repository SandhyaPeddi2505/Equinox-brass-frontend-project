import { Box, Chip, Divider, FormLabel, Grid, IconButton, Typography } from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import React from "react";
import ServiceStyles from "./ServicesStyleConstants";
import { locales } from "@translations";
import { experimentalStyled as styled } from "@mui/material/styles";
import { useSelector } from "react-redux";

const AddNewServiceSummary = ({
  getValues,
  addOnsData,
  selectedAddOnsList,
  selectedComplList,
  isAddOn,
  groupName,
  handleClose
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const servicesData = useSelector((state) => state.services);
  const selectedAdOns = [];
  servicesData?.allServices?.data?.map((service) => {
    selectedAddOnsList.includes(service.serviceId) && selectedAdOns.push(service.serviceName);
  });

  const selectedComple = [];
  servicesData?.allServices?.data?.map((service) => {
    selectedComplList.includes(service.serviceId) && selectedComple.push(service.serviceName);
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
          <Box sx={ServiceStyles().createServiceHeaderBox}>
            <Typography sx={ServiceStyles().createServiceTitle} gutterBottom>
              {summary?.name}
              <Chip
                label={summary?.serviceType ? locales[language].ADDONS : locales[language].REGULAR}
                sx={ServiceStyles().groupServiceChip}
              />
            </Typography>
            <IconButton onClick={handleClose} aria-label="close" sx={ServiceStyles().createServiceIconClose}>
              <CloseIcon sx={ServiceStyles().createServiceClose} />
            </IconButton>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Typography
            sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText }}
            gutterBottom
          >
            {summary?.description}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Divider sx={ServiceStyles().createServiceDivider}></Divider>
        </Grid>
        <Grid item xs={12} container spacing={2}>
          {/* for the future scope we will kept this code commented */}
          {/* <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].BASE_PRICE}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              $ {summary?.basePrice}
            </Typography>
          </Item> */}
          <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].SERVICE_GROUP}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {groupName}
            </Typography>
          </Item>
          <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].DURATION}
            </FormLabel>
            <Typography variant="body1" sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {summary?.duration} Min
            </Typography>
          </Item>
          {/* for the future scope kept this code commented */}
          {/* <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].PREPARATION_TIME}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {summary?.preparationTime} Min
            </Typography>
          </Item> */}
          {!isAddOn && <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].CLEANUP_TIME}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {summary?.cleanUpTime} Min
            </Typography>
          </Item>}
        </Grid>
        {!isAddOn && <Grid item xs={12} container spacing={2}>
          <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].GRATUITY_US}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {summary?.gratuityUS ? `${summary.gratuityUS} %` : ''}
            </Typography>
          </Item>
          <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].GRATUITY_CAN}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {summary?.gratuityCA ? `${summary.gratuityCA} %` : ''}
            </Typography>
          </Item>
          <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].GRATUITY_UK}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {summary?.gratuityUK ? `${summary.gratuityUK} %` : ''}
            </Typography>
          </Item>
        </Grid>
        }
        <Grid item xs={12} container spacing={2}>
          <Item>
            <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
              {locales[language].INSTRUCTIONS}
            </FormLabel>
            <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
              {summary?.instructions}
            </Typography>
          </Item>
        </Grid>
        <Grid item xs={12} container spacing={2}>
          {!isAddOn && (
            <Item>
              <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
                {locales[language].ADDONS}
              </FormLabel>
              <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
                {selectedAdOns?.join()}
              </Typography>
            </Item>
          )}
        </Grid>
        <Grid item xs={12} container spacing={2}>
          {!isAddOn && (
            <Item>
              <FormLabel id="demo-radio-buttons-group-label" sx={ServiceStyles().serviceSummaryLabelInfo}>
                {locales[language].COMPLIMENTARY}
              </FormLabel>
              <Typography sx={ServiceStyles().serviceSummaryLabel} gutterBottom>
                {selectedComple?.join()}
              </Typography>
            </Item>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default AddNewServiceSummary;

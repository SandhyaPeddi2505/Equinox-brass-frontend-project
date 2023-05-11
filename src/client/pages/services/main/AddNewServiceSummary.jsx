import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { experimentalStyled as styled } from '@mui/material/styles';
import { Box, 
    Typography, 
    Grid,
    Chip,
    Divider,
    FormLabel
} from '@mui/material';
import { locales } from "@translations";

const AddNewServiceSummary = ({ getValues, addOnsData }) => {
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;
    const summary = getValues()
    const Item = styled(Grid)(({ theme }) => ({
        ...theme.typography.body1,
        padding: theme.spacing(2),
        textAlign: 'left',
        color: theme.palette.text.secondary,
    }));


    const getSelectedServices = (selectedServices) => {
        const serviceNameList = []
        addOnsData.map((item) => {
            item?.subGroup?.map(subItem => {
                serviceNameList.push(selectedServices?.includes(subItem.id) ? subItem.name : null)
            })
        })
        return serviceNameList?.filter(Boolean)?.join(", ")
    }

    return <Box sx={{m:4}}>
        <Grid container spacing={2}>
            <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>
                    {summary?.name} <Chip label={summary?.serviceType ? locales[language].ADDONS : locales[language].REGULAR} />
                </Typography>
            </Grid>
            <Grid item xs={12}>
                <Typography variant="body1" gutterBottom>
                    {summary?.instructions}
                </Typography>
            </Grid>
            <Grid item xs={12}>
                <Divider variant="middle" />
            </Grid>
            <Grid item xs={12} container spacing={2}>
                <Item>
                    <FormLabel id="demo-radio-buttons-group-label">{locales[language].SERVICE_GROUP}</FormLabel>
                    <Typography variant="body1" gutterBottom><b>{summary?.serviceGroupId}</b></Typography>
                </Item>                
                <Item>
                    <FormLabel id="demo-radio-buttons-group-label">{locales[language].BASE_PRICE}</FormLabel>
                    <Typography variant="body1" gutterBottom><b>$ {summary?.basePrice}</b></Typography>
                </Item>
                <Item>
                    <FormLabel id="demo-radio-buttons-group-label">{locales[language].DURATION}</FormLabel>
                    <Typography variant="body1" gutterBottom><b>{summary?.duration} Min</b></Typography>
                </Item>
                <Item>
                    <FormLabel id="demo-radio-buttons-group-label">{locales[language].PREPARATION_TIME}</FormLabel>
                    <Typography variant="body1" gutterBottom><b>{summary?.preparationTime} Min</b></Typography>
                </Item>
                <Item>
                    <FormLabel id="demo-radio-buttons-group-label">{locales[language].CLEANUP_TIME}</FormLabel>
                    <Typography variant="body1" gutterBottom><b>{summary?.cleanUpTime} Min</b></Typography>
                </Item>                                                                           
            </Grid>
            <Grid>
                <Item>
                    <FormLabel id="demo-radio-buttons-group-label">{locales[language].ADDONS}</FormLabel>
                    <Typography variant="body1" gutterBottom>
                        <b>{getSelectedServices(summary?.addOns)}</b>
                    </Typography>
                </Item>
                <Item>
                    <FormLabel id="demo-radio-buttons-group-label">{locales[language].COMPLIMENTRY}</FormLabel>
                    <Typography variant="body1" gutterBottom>
                        <b>{getSelectedServices(summary?.complementaryServices)}</b>
                    </Typography>
                </Item>
            </Grid>
        </Grid>
    </Box>;
};

export default AddNewServiceSummary;
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { experimentalStyled as styled } from '@mui/material/styles';
import { Box, 
    Typography, 
    Grid, 
} from '@mui/material';
import { locales } from "@translations";

const AddNewServiceSummary = ({ getValues }) => {
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;

    const Item = styled(Grid)(({ theme }) => ({
        backgroundColor: '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(3),
        textAlign: 'left',
        color: theme.palette.text.secondary,
    }));

    return <Box sx={{m:4}}>
            <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
                <Grid xs={2} sm={4} md={4}>
                    <Item>TEST</Item>
                </Grid>
            </Grid>
            <Typography sx={{ marginBottom: "36px", fontSize: "12px", fontWeight: "bold" }}>
               TEST instr
            </Typography>
    </Box>;
};

export default AddNewServiceSummary;
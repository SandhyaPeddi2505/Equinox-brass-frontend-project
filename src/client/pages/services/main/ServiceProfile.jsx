import React from "react";
import { experimentalStyled as styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from "@mui/material/Grid"
import Paper from '@mui/material/Paper';

const ServiceProfile = ({ Profile }) => {
    const Item = styled(Grid)(({ theme }) => ({
        backgroundColor: '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(3),
        textAlign: 'left',
        color: theme.palette.text.secondary,
      }));

    const serviceMetaMockData = [
        { key: "Service Group Name", value: "Body Treatment" },
        { key: "Service Type", value: "Regular" },
        { key: "Best Price", value: "$500" },
        { key: "Service Code", value: "SC8979" },
        { key: "Pricing By Location", value: "Yes" },
        { key: "Duration", value: "50 Min" },
        { key: "Preparation Time", value: "15 Min" },
        { key: "Clean-Up Time", value: "15 Min" },
    ]

    return <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
        {serviceMetaMockData.map((serviceDetail, index) => (
            <Grid xs={2} sm={4} md={4} key={index}>
                <Item>
                    <div>
                        {serviceDetail.key}
                    </div>
                    <div>
                        <b>{serviceDetail.value}</b>
                    </div>
                </Item>
            </Grid>
        ))}
    </Grid></Box>;
};

export default ServiceProfile;
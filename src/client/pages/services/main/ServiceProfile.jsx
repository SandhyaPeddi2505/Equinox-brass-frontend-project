import React from "react";
import { experimentalStyled as styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from "@mui/material/Grid"
import Paper from '@mui/material/Paper';

const ServiceProfile = ({ Profile, ServiceType, ServiceGroupName }) => {
    
    const Item = styled(Grid)(({ theme }) => ({
        backgroundColor: '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(3),
        textAlign: 'left',
        color: theme.palette.text.secondary,
      }));

    const profileData = [
        { key: "Service Group Name", value: ServiceGroupName || "to be fetched from parent" },
        { key: "Service Type", ServiceType },
        { key: "Best Price", value: Profile?.basePrice },
        { key: "Service Code", value: Profile?.serviceCode },
        { key: "Pricing By Location", value: Profile?.isPricingByLocation },
        { key: "Duration", value: Profile?.duration},
        { key: "Preparation Time", value: Profile?.preparationTime },
        { key: "Clean-Up Time", value: Profile?.cleanUpTime },
    ]

    return <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
        {profileData?.map((serviceDetail, index) => (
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
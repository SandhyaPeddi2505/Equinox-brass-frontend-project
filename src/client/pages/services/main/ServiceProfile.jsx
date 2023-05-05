import React from "react";
import { experimentalStyled as styled } from '@mui/material/styles';
import { Box, Typography, Grid, TextField } from '@mui/material';
import { useForm } from "react-hook-form";

const ServiceProfile = ({ Profile, ServiceType, ServiceGroupName, EditMode, formRef }) => {
    const { register, handleSubmit } = useForm();
    const Item = styled(Grid)(({ theme }) => ({
        backgroundColor: '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(3),
        textAlign: 'left',
        color: theme.palette.text.secondary,
      }));

    const profileData = [
        { id: "serviceGroupName", key: "Service Group Name", value: ServiceGroupName || "to be fetched from parent" },
        { id: "serviceType",key: "Service Type", value: ServiceType },
        { id: "bestPrice",key: "Best Price", value: Profile?.basePrice },
        { id: "serviceCode",key: "Service Code", value: Profile?.serviceCode },
        { id: "pricingByLocation",key: "Pricing By Location", value: Profile?.isPricingByLocation },
        { id: "duration",key: "Duration", value: Profile?.duration},
        { id: "preparationTime",key: "Preparation Time", value: Profile?.preparationTime },
        { id: "cleanUpTime",key: "Clean-Up Time", value: Profile?.cleanUpTime },
    ]

    const renderItem = (editMode, {id, key, value}) => {
        return editMode ? <Item>
                <TextField {...register(id)} id={id} label={key} variant="outlined" fullWidth value={value}/>
            </Item> : <Item>
                <div>{key}</div>
                <div><b>{value}</b></div>
            </Item>
    }

    const onSubmit = (obj) => {
        console.log(JSON.stringify(obj))
    }

    return <Box sx={{ flexGrow: 1 }}>
        <form ref={formRef} onSubmit={handleSubmit(onSubmit)} >
            <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
            {profileData.map((serviceDetail, index) => (
                <Grid xs={2} sm={4} md={4} key={index}>
                    {renderItem(EditMode, serviceDetail)}
                </Grid>
            ))}
            </Grid>
            {EditMode ? <TextField {...register("instructions")} id="instructions" label="Instructions" variant="outlined" fullWidth value={Profile?.instructions}/> :
            <Typography sx={{ marginBottom: "36px", fontSize: "12px", fontWeight: "bold" }}>
                {Profile?.instructions}
            </Typography>}
        </form>
    </Box>;
};

export default ServiceProfile;
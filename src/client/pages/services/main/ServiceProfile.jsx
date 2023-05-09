import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, 
    Typography, 
    Grid, 
    TextField, 
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Checkbox
} from '@mui/material';
import { experimentalStyled as styled } from '@mui/material/styles';
import { useForm, Controller } from "react-hook-form";
import FormControlLabel from '@mui/material/FormControlLabel';
import { updateServiceDetails, getServiceDetailsById } from "@redux/slices/serviceDetails";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";

const ServiceProfile = ({ Profile, ServiceType, ServiceGroupName, EditMode, formRef, selectedGroupId, serviceGroupData, selectedServiceId }) => {
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;
  
    const [groupId, setGroupId] = useState(selectedGroupId)
    const [selectedServiceType, setSelectedServiceType] = useState(ServiceType)
    const [isLoading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const { register, control, handleSubmit } = useForm({
        initialValues: {
            name: "",
            serviceGroupId: 0,
            description: "",
            serviceType: "regular",
            basePrice: 0,
            serviceCode: "",
            isPricingByLocation: null,
            duration: 0,
            preparationTime: 0,
            cleanUpTime: 0,
            instructions: "",
            locationDefault: null,
            addOns: null,
            complementaryServices: null
        }
    });
    
    const Item = styled(Grid)(({ theme }) => ({
        backgroundColor: '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(3),
        textAlign: 'left',
        color: theme.palette.text.secondary,
      }));

    const profileData = [
        { id: "serviceGroup", key: locales[language].SERVICE_GROUP_NAME, value: ServiceGroupName || "to be fetched from parent" },
        { id: "basePrice",key: locales[language].BEST_PRICE, value: Profile?.basePrice },
        { id: "serviceCode",key: locales[language].SERVICE_CODE, value: Profile?.serviceCode },
        { id: "duration",key: locales[language].DURATION, value: Profile?.duration},
        { id: "preparationTime",key: locales[language].PREPARATION_TIME, value: Profile?.preparationTime },
        { id: "cleanUpTime",key: locales[language].CLEAN_UP_TIME, value: Profile?.cleanUpTime },
        { id: "pricingByLocation",key: locales[language].PRICING_BY_LOCATION, value: Profile?.isPricingByLocation },
        { id: "serviceType",key: locales[language].SERVICE_TYPE, value: ServiceType },
    ]

    const renderItem = (editMode, {id, key, value}) => {
        const renderItemById = (id) => {
            switch (id) {
                case "serviceGroup":
                    return groupDropdown()
                case "serviceType":
                    return <FormControlLabel control={<Checkbox />} label={locales[language].ADDON_SERVICES} />
                case "pricingByLocation":
                    return <FormControlLabel control={<Checkbox />} label={locales[language].PRICING_BY_LOCATION} />
                default:
                    return <TextField {...register(id)} id={id} label={key} variant="outlined" fullWidth defaultValue={value}/>
            }
        }

        return editMode ? <Item>
                {renderItemById(id)}
            </Item> : <Item>
                <div>{key}</div>
                <div><b>{value}</b></div>
            </Item>
    }

    const onSubmit = (obj) => {
        setLoading(true);
        dispatch(updateServiceDetails(selectedServiceId))
          .unwrap()
          .then((resp) => {
            dispatch(
              showSnackBar({
                open: true,
                message: locales[language].SERVICE_CREATED,
                type: "success"
              })
            );
            console.log(resp);
            dispatch(getServiceDetailsById());
            reset();
            setLoading(false);
            })
            .catch((err) => {
            console.log(err);
            dispatch(
                showSnackBar({
                open: true,
                message: err.message,
                type: "error"
                })
            );
            dispatch(getServiceDetailsById());
            setLoading(false);
        });        
    }

    const groupDropdown = () => {
        const handleChange = (event) => {
            setGroupId(event.target.value);
        };
    
        return <Controller
            name="serviceGroupId"
            control={control}
            rules={{ required: "Group Required" }}
            render={({ field: { onChange, value } }) => (            
            <FormControl sx={{ width: "100%" }}>
                <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_GROUP}</InputLabel>
                <Select
                labelId="serviceGroupId-helper-label"
                value={groupId}
                label={locales[language].SERVICE_GROUP}
                onChange={(value) => {
                    onChange(value);
                    handleChange(value);
                }}
                >
                <MenuItem value={0}>
                    <em>None</em>
                </MenuItem>
                {serviceGroupData?.map(item => {
                    return <MenuItem value={item?.id}>
                    {item?.name}                  
                    </MenuItem>
                })}
                </Select>    
            </FormControl>
        )} />        
    }

    const serviceDropdown = () => {
        const handleChange = (event) => {
            setSelectedServiceType(event.target.value);
        };

        const serviceTypeData = [
            {id: "addon", name: "Add On"},
            {id: "regular", name: "Regular"}
        ]
    
        return <Controller
            name="serviceType"
            control={control}
            rules={{ required: "Group Required" }}
            render={({ field: { onChange, value } }) => (            
            <FormControl sx={{ width: "100%" }}>
                <InputLabel id="serviceGroupId-helper-label">{locales[language].SERVICE_TYPE}</InputLabel>
                <Select
                    labelId="serviceGroupId-helper-label"
                    value={selectedServiceType}
                    label={locales[language].SERVICE_TYPE}
                    onChange={(value) => {
                        onChange(value);
                        handleChange(value);
                    }}
                >
                <MenuItem value={0}>
                    <em>None</em>
                </MenuItem>
                {serviceTypeData?.map(item => {
                    return <MenuItem value={item?.id}>
                    {item?.name}                  
                    </MenuItem>
                })}
                </Select>    
            </FormControl>
        )} />  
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
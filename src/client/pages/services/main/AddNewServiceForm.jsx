import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import {
    Typography,
    TextField,
    Grid,
    Box,
    InputLabel,
    Select,
    MenuItem,
    FormControl,
    Button
  } from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { createServiceDetails } from "@redux/slices/serviceDetails";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { useForm, Controller } from "react-hook-form";
import { locales } from "@translations";

const AddNewServiceForm = ({serviceGroup, handleClose, setLoading}) => {
    const [groupId, setGroupId] = useState(0)
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;
    const dispatch = useDispatch();

    const { register, handleSubmit, control, reset,  formState: { errors }} = useForm({
      defaultValues: {
        name: "",
        serviceGroupId: "",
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

    const handleChange = (event) => {
      setGroupId(event.target.value);
    };

    const onSubmit = (data) => {
      setLoading(true);
      dispatch(createServiceDetails(data))
        .unwrap()
        .then((resp) => {
          dispatch(
            showSnackBar({
              open: true,
              message: locales[language].SERVICE_CREATED,
              type: "success"
            })
          );
          dispatch(getServiceGroups());
          reset();
          setLoading(false);
        })
        .catch((err) => {
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
          dispatch(getServiceGroups());
          setLoading(false);
        });
    };

    return <>
        <Box sx={{m:4}}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          {locales[language].CREATE_SERVICE}
        </Typography>
        <hr></hr>
        
        <FormGroup>
          <FormControlLabel control={<Checkbox />} label={locales[language].ADDON_SERVICES} />
        </FormGroup>        
        <Grid container spacing={2} sx={{ marginBottom: "40px", marginTop: "16px" }}>
          <Grid item lg={6}>
          <Controller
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
                {serviceGroup?.map(item => {
                  return <MenuItem value={item?.id}>
                    {item?.name}                  
                  </MenuItem>
                })}
              </Select>    
            </FormControl>
            )} />
          </Grid>
          <Grid item lg={6}>
            <TextField 
              label={locales[language].NAME} 
              variant="outlined" 
              fullWidth sx={{ mb: 2 }}
              {...register("name")}/>
          </Grid>
          <Grid item lg={12}>
            <TextField 
              label={locales[language].DESCRIPTION}
              variant="outlined" 
              fullWidth sx={{ mb: 2 }} 
              {...register("description")}/>
          </Grid>
          <Grid item lg={6}>
            <TextField 
              label={locales[language].BASE_PRICE}
              variant="outlined" 
              fullWidth sx={{ mb: 2 }} 
              {...register("basePrice")}/>
          </Grid>
          <Grid item lg={6}>
            <TextField 
              label={locales[language].PREPARATION_TIME}
              variant="outlined" 
              fullWidth sx={{ mb: 2 }} 
              {...register("preparationTime")}/>
          </Grid>
          <Grid item lg={6}>
            <TextField 
              label={locales[language].DURATION}
              variant="outlined" 
              fullWidth sx={{ mb: 2 }} 
              {...register("duration")}/>
          </Grid>
          <Grid item lg={6}>
            <TextField 
              label={locales[language].CLEANUP_TIME}
              variant="outlined" 
              fullWidth sx={{ mb: 2 }} 
              {...register("cleanUpTime")}/>
          </Grid>
          <Grid item lg={12}>
            <TextField 
              label={locales[language].INSTRUCTIONS}
              variant="outlined" 
              fullWidth sx={{ mb: 2 }} 
              {...register("instructions")}/>
          </Grid>
          <Grid item lg={12}>
            <Button
              autoFocus
              onClick={handleClose}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main, border: 1
              }}
            >
              {locales[language].CANCEL}
            </Button>
            <Button
              autoFocus
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                bgcolor: (theme) => theme.palette.button.main
              }
              }}
              onClick={handleSubmit(onSubmit)}
            >
              {locales[language].SAVE_CHANGES}
            </Button>
          </Grid>              
        </Grid>
        </Box>
      </>
}

export default AddNewServiceForm
import React from "react"
import {
    Typography,
    TextField,
    Grid,
    Box,
    Button,
  } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

const AddNewServiceForm = () => {
    return <>
        <Box sx={{m:4}}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Create Service
        </Typography>
        <hr></hr>
        <FormGroup>
          <FormControlLabel control={<Checkbox />} label="Add on services" />
        </FormGroup>        
        <Grid container spacing={2} sx={{ marginBottom: "40px", marginTop: "16px" }}>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Service Group" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={12}>
            <TextField id="outlined-basic" label="Description" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Base Price" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Preparation Time" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Duration" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={6}>
            <TextField id="outlined-basic" label="Cleanup Time" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
          <Grid item lg={12}>
            <TextField id="outlined-basic" label="Instructions" variant="outlined" fullWidth sx={{ mb: 2 }} />
          </Grid>
        </Grid>
        </Box>
      </>
}

export default AddNewServiceForm
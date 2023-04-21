import React, { useState, lazy } from "react";
import {
  Dialog,
  Grid,
  DialogContent,
  Typography,
  IconButton
} from "@mui/material";
import { createTheme } from "@mui/material/styles";
import CloseIcon from '@mui/icons-material/Close';
import DialogTitle from "@mui/material/DialogTitle";
import { locales } from "@translations";
import {  useSelector } from "react-redux";

const DetailLocation= ({ openRow, closeRowDialog, data }) => {
const globalReducer = useSelector((state) => state.globalReducer);
const { language } = globalReducer;
const [onClose, setClose] = useState(openRow);  


  const myTheme = createTheme({});

  return (
    <div>
      <Dialog fullWidth maxWidth="lg"  aria-labelledby="responsive-dialog-title"    
      title= {locales[language].VIEW_LOCATION}
      open={openRow}
      actions={[{ text: locales[language].CLOSE}]}
      >
        <DialogTitle
          id="responsive-dialog-title"
          sx={{
            backgroundColor: (theme) => theme.palette.primary.contrastText
          }}
        >
          <Typography variant="h6">{locales[language].LOCATION_DETAILS}s</Typography>
          <IconButton   sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}  onClick={closeRowDialog}><CloseIcon /></IconButton>

        </DialogTitle>
        <hr></hr>
        
        <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
            <Grid item lg={6}>
            <Typography name="name">{locales[language].LOCATION}</Typography>
            <Typography variant="h6">{data?.name ? data.name : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="code">{locales[language].CODE}</Typography>
            <Typography variant="h6">{data?.code ? data.code : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="address"> {locales[language].ADDRESS_LINE1}</Typography>
            <Typography sx={{ wordBreak: "break-word" }} variant="h6">{data?.address1 ? data.address1 : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="address"> {locales[language].ADDRESS_LINE2}</Typography>
            <Typography sx={{ wordBreak: "break-word" }} variant="h6">{data?.address2 ? data.address2 : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="country">{locales[language].COUNTRY}</Typography>
            <Typography variant="h6">{data?.country ? data.country : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="state">{locales[language].STATE}</Typography>
            <Typography variant="h6">{data?.state ? data.state : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="country">{locales[language].CITY}</Typography>
            <Typography variant="h6">{data?.city ? data.city : "--"}</Typography>
            </Grid>
            <Grid item lg={3}>
            <Typography name="phone">{locales[language].PHONE_NUMBER}</Typography>
            <Typography variant="h6">{data?.phone ? data.phone : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="zip">{locales[language].ZIP}</Typography>
            <Typography variant="h6">{data?.zip ? data.zip : "--"}</Typography>
            </Grid>
            <Grid item lg={6}>
            <Typography name="notes">{locales[language].NOTES}</Typography>
            <Typography variant="h6">{data?.notes ? data.notes : "--"}</Typography>
            </Grid>
          </Grid>
        </DialogContent>
    </Dialog>
    </div>
  );
}

export default DetailLocation;
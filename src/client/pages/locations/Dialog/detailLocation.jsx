import React, { useState, useEffect } from "react";
import { Dialog, Grid, DialogContent, Typography, IconButton, Paper, Divider, Box } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import DialogTitle from "@mui/material/DialogTitle";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { styleData } from "../locationsStyles";

const DetailLocation = ({ isOpen, onClose, data }) => {
  console.log("🖖 ~ file: detailLocation.jsx:11 ~ DetailLocation ~ data:", data);
  const items = JSON.parse(localStorage.getItem("app_meta"));
  console.log("🖖 ~ file: detailLocation.jsx:13 ~ DetailLocation ~ items:", items);

  // LOCALIZATION
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const desiredCountryId = data?.countryId;
  const desiredStateId = data?.stateId;
  const desiredCityId = data?.cityId;
  const handleClose = () => {
    onClose();
  };

  // Accessing the country name, state name and city name
  useEffect(() => {

    if (items?.countries?.[desiredCountryId]?.states?.[desiredStateId]?.cities?.[desiredCityId]) {
      const country = items.countries[desiredCountryId].name;
      setCountry(country);

      const state = items.countries[desiredCountryId].states[desiredStateId].name;
      setState(state);

      const city = items.countries[desiredCountryId].states[desiredStateId].cities[desiredCityId].name;
      setCity(city);
    }
  }, [desiredCountryId, desiredStateId, desiredCityId]);

  return (
    <div>
      <Dialog
        fullWidth
        maxWidth="lg"
        aria-labelledby="responsive-dialog-title"
        title={locales[language].VIEW_LOCATION}
        open={isOpen}
        actions={[{ text: locales[language].CLOSE }]}
      >
        <Paper variant="outlined" sx={styleData.backgroundColor}>
          <Box sx={styleData.boxDialog}>
            <DialogTitle id="responsive-dialog-title" mt={1} sx={styleData.backgroundColor}>
              <Typography sx={styleData.dialogTitle}>{locales[language].LOCATION_DETAILS}</Typography>
              <IconButton sx={styleData.closeButton} onClick={() => handleClose()}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <Divider sx={styleData.dividerStyle}></Divider>

            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, marginBottom: "8px" }}>
              <Grid container spacing={2}>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="name">
                    {locales[language].LOCATION}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.name ? data.name : "--"}</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="code">
                    {locales[language].CODE}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.locationCode ? data.locationCode : "--"}</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="address">
                    {" "}
                    {locales[language].ADDRESS_LINE1}
                  </Typography>
                  <Typography sx={({ wordBreak: "break-word" }, styleData.detailData)}>
                    {data?.addressLine1 ? data.addressLine1 : "--"}
                  </Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="address">
                    {" "}
                    {locales[language].ADDRESS_LINE2}
                  </Typography>
                  <Typography sx={({ wordBreak: "break-word" }, styleData.detailData)}>
                    {data?.addressLine2 ? data.addressLine2 : "--"}
                  </Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="country">
                    {locales[language].COUNTRY}
                  </Typography>
                  <Typography sx={styleData.detailData}>{country || "--"}</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="state">
                    {locales[language].STATE}
                  </Typography>
                  <Typography sx={styleData.detailData}>{state || "--"}</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="country">
                    {locales[language].CITY}
                  </Typography>
                  <Typography sx={styleData.detailData}>{city || "--"}</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="phone">
                    {locales[language].PHONE_NUMBER}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.phoneNumber ? data.phoneNumber : "--"}</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={styleData.detailDataLable} name="zip">
                    {locales[language].ZIP}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.zip ? data.zip : "--"}</Typography>
                </Grid>
                <Grid item lg={12}>
                  <Typography sx={styleData.detailDataLable} name="notes">
                    {locales[language].NOTES}
                  </Typography>
                  <div dangerouslySetInnerHTML={{ __html: data.notes }} />
                </Grid>
              </Grid>
            </DialogContent>
          </Box>
        </Paper>
      </Dialog>
    </div>
  );
};

export default DetailLocation;

import { Box, Dialog, DialogContent, Divider, Grid, IconButton, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import DialogTitle from "@mui/material/DialogTitle";
import { createTheme } from "@mui/material/styles";
import { locales } from "@translations";
import { styleData } from "../locationsStyles";
import { useSelector } from "react-redux";

const DetailLocation = ({ isOpen, onClose, data }) => {
  const items = JSON.parse(localStorage.getItem("app_meta"));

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
    if (items?.countries?.[desiredCountryId]?.states) {
      const country = items.countries[desiredCountryId].name;
      setCountry(country);

      const state = items.countries[desiredCountryId].states[desiredStateId].name;
      setState(state);

      setCity(data?.city);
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
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={styleData.dialogTitle}>{locales[language].LOCATION_DETAILS}</Typography>
                <IconButton sx={styleData.buttonClose} onClick={() => handleClose()}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </DialogTitle>
            <Divider sx={styleData.dividerStyle}></Divider>

            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, marginBottom: "8px" }}>
              <Grid container spacing={2}>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="name">
                    {locales[language].LOCATION}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.name ? data.name : "--"}</Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="code">
                    {locales[language].CODE}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.locationCode ? data.locationCode : "--"}</Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="address">
                    {" "}
                    {locales[language].ADDRESS_LINE1}
                  </Typography>
                  <Typography sx={({ wordBreak: "break-word" }, styleData.detailData)}>
                    {data?.addressLine1 ? data.addressLine1 : "--"}
                  </Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="address">
                    {" "}
                    {locales[language].ADDRESS_LINE2}
                  </Typography>
                  <Typography sx={({ wordBreak: "break-word" }, styleData.detailData)}>
                    {data?.addressLine2 ? data.addressLine2 : "--"}
                  </Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="country">
                    {locales[language].COUNTRY}
                  </Typography>
                  <Typography sx={styleData.detailData}>{country || "--"}</Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="state">
                    {locales[language].STATE}
                  </Typography>
                  <Typography sx={styleData.detailData}>{state || "--"}</Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="country">
                    {locales[language].CITY}
                  </Typography>
                  <Typography sx={styleData.detailData}>{city || "--"}</Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="phone">
                    {locales[language].PHONE_NUMBER}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.phoneNumber ? data.phoneNumber : "--"}</Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="zip">
                    {locales[language].ZIP}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.zip ? data.zip : "--"}</Typography>
                </Grid>
                <Grid item lg={4} md={4}>
                  <Typography sx={styleData.detailDataLable} name="zip">
                    {locales[language].SHOW_IN_MEMBER_APP}
                  </Typography>
                  <Typography sx={styleData.detailData}>{data?.isClientVisible ? "Yes" : "No"}</Typography>
                </Grid>
                <Grid item lg={12} md={12}>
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

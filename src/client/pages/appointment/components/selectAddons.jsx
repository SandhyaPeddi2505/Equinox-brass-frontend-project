import { Box, Checkbox, CircularProgress, Divider, FormControlLabel, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import SearchInput from "@pages/appointment/components/searchInput";
import YourAddOnSelection from "@pages/appointment/components/yourAddonSelections";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import { fetchAddonsByServices } from "@redux/slices/appointmentSlice";
import { showSnackBar } from "@redux/slices/global";

function SelectAddons({ selectedServicesList }) {
  const [searchParam, setSearchParam] = useState("");
  const [addonsByServices, setAddonsByServices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  console.log({ selectedServicesList });
  useEffect(() => {
    const serviceIdsList = selectedServicesList?.length ? selectedServicesList.map((item) => item.serviceId) : [];
    setIsLoading(true);
    dispatch(fetchAddonsByServices(serviceIdsList))
      .unwrap()
      .then((resp) => {
        if (resp?.data?.length) {
          setAddonsByServices(resp?.data);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  }, []);

  const handleSearch = (value) => {
    setSearchParam(value.toLowerCase());
  };
  return (
    <Box sx={AppointmentStyles().leftSpace}>
      <Typography sx={AppointmentStyles().dialogTitle}>
        {locales[language].SELECT.concat(" ", locales[language].ADDONS)}
      </Typography>
      <Typography sx={AppointmentStyles().dialogTitleDesc}>
        {locales[language].PLEASE.concat(
          " ",
          locales[language].SELECT,
          " ",
          locales[language].ADDONS,
          " ",
          locales[language].TO_CONTINUE
        )}
      </Typography>
      <SearchInput
        placeholder={locales[language].SEARCH.concat(" ", locales[language].ADDONS)}
        label={locales[language].SEARCH}
        onChange={(e) => handleSearch(e.target.value)}
      />
      <Grid container sx={{ marginTop: "40px" }}>
        <Grid item lg={7} md={7}>
          <Grid container>
            {isLoading && <CircularProgress color="primary" size={30} sx={{ display: "flex", margin: "auto" }} />}
            {!isLoading && addonsByServices?.length
              ? addonsByServices.map((service) => {
                  if (service.addons?.length) {
                    return (
                      <Grid item lg={6} md={6}>
                        <Typography sx={AppointmentStyles().dialogTitle} key={service.serviceId}>
                          {service.serviceName}{" "}
                        </Typography>

                        {service.addons.map((item) => {
                          if (item.name.toLowerCase().includes(searchParam)) {
                            return (
                              <FormControlLabel
                                key={item.id}
                                sx={AppointmentStyles().anyPractitioner}
                                control={<Checkbox sx={AppointmentStyles().checkBoxStyle} />}
                                label={item.name}
                              />
                            );
                          }
                        })}
                      </Grid>
                    );
                  }
                })
              : locales[language].NO_ADDONS_FOUND}
          </Grid>
        </Grid>
        <Divider orientation="vertical" flexItem></Divider>

        <Grid item lg={4} md={4}>
          <YourAddOnSelection selectedAddons={[]} />
        </Grid>
      </Grid>
    </Box>
  );
}

export default SelectAddons;

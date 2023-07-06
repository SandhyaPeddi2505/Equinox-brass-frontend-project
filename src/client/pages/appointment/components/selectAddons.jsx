import { Box, Checkbox, Divider, FormControlLabel, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import SearchInput from "@pages/appointment/components/searchInput";
import YourAddOnSelection from "@pages/appointment/components/yourAddonSelections";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function SelectAddons({ serviceIdsList }) {
  const [searchParam, setSearchParam] = useState("");
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const addonsByServices = [
    {
      serviceName: "Keratin treatment",
      serviceId: 326,
      addons: [
        {
          id: 304,
          name: "Eye brow shaping",
          rate: 120
        }
      ]
    },
    {
      serviceName: "Hair Spa",
      serviceId: 327,
      addons: [
        {
          id: 304,
          name: "Foot massage",
          rate: 120
        },
        {
          id: 304,
          name: "Salt scrub",
          rate: 120
        }
      ]
    }
  ];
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
            {addonsByServices?.length
              ? addonsByServices.map((service) => {
                  return (
                    <Grid item lg={6} md={6}>
                      <Typography sx={AppointmentStyles().dialogTitle} key={service.serviceId}>
                        {service.serviceName}{" "}
                      </Typography>

                      {service.addons?.length
                        ? service.addons.map((item) => {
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
                          })
                        : ""}
                    </Grid>
                  );
                })
              : ""}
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

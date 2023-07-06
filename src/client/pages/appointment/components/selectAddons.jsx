import { Box, Checkbox, FormControlLabel, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import SearchInput from "@pages/appointment/components/searchInput";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function SelectAddons({ serviceIdsList }) {
  const [searchParam, setSearchParam] = useState("");
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const addonsByServices = [
    {
      serviceName: "hhhhhhhhh2222222",
      serviceId: 326,
      addons: [
        {
          id: 304,
          name: "body treatment service",
          rate: 120
        }
      ]
    },
    {
      serviceName: "mmmmmmmmvvvvvvvvvvv",
      serviceId: 327,
      addons: [
        {
          id: 304,
          name: "body treatment service",
          rate: 120
        }
      ]
    }
  ];
  const handleSearch = (value) => {
    setSearchParam(value.toLowerCase());
  };
  return (
    <Box>
      <Typography sx={AppointmentStyles().dialogTitle}>
        {locales[language].SELECT.concat(" ", locales[language].SERVICES)}
      </Typography>
      <Typography sx={AppointmentStyles().dialogTitleDesc}>
        {locales[language].PLEASE.concat(
          " ",
          locales[language].SELECT,
          " ",
          locales[language].SERVICES,
          " ",
          locales[language].TO_CONTINUE
        )}
      </Typography>
      <SearchInput
        placeholder={locales[language].SEARCH.concat(" ", locales[language].SERVICES)}
        label={locales[language].SEARCH}
        onChange={(e) => handleSearch(e.target.value)}
      />
      <Grid container sx={{ marginTop: "40px" }}>
        <Grid item lg={7} md={7}>
          {addonsByServices?.length
            ? addonsByServices.map((service) => {
                return (
                  <>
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
                  </>
                );
              })
            : ""}
        </Grid>
        <Grid item lg={5} md={5}>
          <YourAddOnSelection selectedAddons={[]} />
        </Grid>
      </Grid>
    </Box>
  );
}

export default SelectAddons;

import React from "react";
import { Grid, Typography } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function ServiceSelection({ serviceSelectionGrouped }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <Grid item lg={4}>
      <Typography sx={AppointmentStyles().yourSelection}>{locales[language].YOUR_SELECTION}</Typography>
      <Typography sx={AppointmentStyles().yourSelectionDesc}>{locales[language].SELECT_TO_CONTINUE}</Typography>

      {Object.keys(serviceSelectionGrouped)?.length
        ? Object.keys(serviceSelectionGrouped).map((serviceGroup) => {
            return (
              <>
                <Typography variant="body2" sx={AppointmentStyles().selectedServiceHeader}>
                  {serviceGroup}
                </Typography>

                {serviceSelectionGrouped[serviceGroup].map((service) => {
                  return (
                    <Typography variant="body2" sx={AppointmentStyles().selectedServiceDesc}>
                      {service.serviceName}
                    </Typography>
                  );
                })}
              </>
            );
          })
        : null}
    </Grid>
  );
}

export default ServiceSelection;

import React from "react";
import { Chip, Typography } from "@mui/material";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function YourAddOnSelection({ selectedAddons }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Typography sx={AppointmentStyles().yourSelection}>{locales[language].YOUR_SELECTION}</Typography>
      <Typography sx={AppointmentStyles().yourSelectionDesc}>{locales[language].SELECT_TO_CONTINUE}</Typography>
      {selectedAddons?.length
        ? selectedAddons.map((item) => {
            return (
              <Chip
                key={item.id}
                label={item?.name}
                sx={AppointmentStyles().selectedServiceDesc}
                //   onDelete={(event) => handleServiceGroup(event, service)}
              />
            );
          })
        : []}
    </>
  );
}

export default YourAddOnSelection;

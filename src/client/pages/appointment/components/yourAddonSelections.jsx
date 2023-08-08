import React from "react";
import { Chip, Typography } from "@mui/material";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { first as _first, groupBy as _groupBy } from "lodash";
function YourAddOnSelection({ selectedAddons, handleAddOnChange }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const groupedAddOns = _groupBy(selectedAddons, "serviceId");
  return (
    <>
      <Typography sx={AppointmentStyles().yourSelection}>{locales[language].YOUR_SELECTION}</Typography>
      <Typography sx={AppointmentStyles().yourSelectionDesc}>
        {locales[language].PLEASE.concat(
          " ",
          locales[language].SELECT,
          " ",
          locales[language].ADDONS,
          " ",
          locales[language].TO_CONTINUE
        )}
      </Typography>
      {selectedAddons?.length && groupedAddOns && Object.keys(groupedAddOns)?.length
        ? Object.keys(groupedAddOns).map((item) => {
            const itemData = groupedAddOns[item];
            return (
              <>
                <Typography key={item} variant="body2" sx={AppointmentStyles().selectedServiceHeader}>
                  {_first(groupedAddOns[item])?.serviceName}
                </Typography>
                {itemData?.length
                  ? itemData.map((addOn) => {
                      return (
                        <Chip
                          key={addOn.id}
                          label={addOn?.name}
                          sx={AppointmentStyles().selectedServiceDesc}
                          onDelete={() => handleAddOnChange(addOn)}
                        />
                      );
                    })
                  : ""}
              </>
            );
          })
        : []}
    </>
  );
}

export default YourAddOnSelection;

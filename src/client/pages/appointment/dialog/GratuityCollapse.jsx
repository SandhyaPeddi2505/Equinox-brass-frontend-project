import React from "react";
import PropTypes from "prop-types";
import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import { GRATUITY, GRATUITY_PERCENTAGES } from "@config/app-config";
import { getFullServiceName, calculateGratuityAmount } from "@utils/appointment";
import { locales } from "@translations";
import PercentIcon from "@mui/icons-material/Percent";
import AppointmentStyles from "../AppointmentStyleConstants";

const GratuityCollapse = ({
  services,
  setGratuityType,
  gratuityType,
  setGratuityPercent,
  language,
  gratuityComponentMeta,
  setGratuityComponentMeta,
  servicesWithRecurring
}) => {
  const handleGratuityCalculationChange = (index, gratuityPercent, isCustom) => {
    const newGratuityComponent = [...gratuityComponentMeta];
    const service = newGratuityComponent[index];
    if(isCustom){
      service.customGratuityPercent = gratuityPercent;
      service.gratuityPercent = '';
    }else{
      service.customGratuityPercent = '';
      service.gratuityPercent = gratuityPercent;
    }
    service.amountWithGratuity = calculateGratuityAmount(gratuityPercent, service?.basePrice, servicesWithRecurring, service?.serviceId); 
    setGratuityComponentMeta(newGratuityComponent);
    updateTotalGratuity(newGratuityComponent);
  };

  const handleGratuityTypeChange = () => {
    setGratuityType(GRATUITY.PERCENT);
  };
  const updateTotalGratuity = (gratuityComponentMeta) => {
    const totalGratuity = gratuityComponentMeta.reduce((acc, service) => {
      const gratuityValue = Number(service.customGratuityPercent) || Number(service.gratuityPercent);
      return acc + gratuityValue;
    }, 0);
    setGratuityPercent(totalGratuity);
  };
  return (
    <>
      {services.map((item, index) => {
        const gratuityCompoentMetaService = gratuityComponentMeta.find(service => service.serviceId === item.id);
        return (
          <div key={item.id}>
            <Typography sx={{ paddingTop: "5px", paddingBottom: "5px" }}>
              {getFullServiceName(item)}
            </Typography>
            <Box sx={{ display: "flex", gap: "12px" }}>
              {GRATUITY_PERCENTAGES.map((percentage) => (
                <Box
                  key={`${percentage}_${index}`}
                  sx={
                    gratuityComponentMeta[index].gratuityPercent === percentage && gratuityType === GRATUITY.PERCENT
                      ? AppointmentStyles().gratuitySelected
                      : AppointmentStyles().gratuityCollapseBox
                  }
                  onClick={() => {
                    handleGratuityTypeChange();
                    handleGratuityCalculationChange(index, percentage, false);
                  }}
                >
                  <Typography>{percentage}%</Typography>
                </Box>
              ))}
              <TextField
                value={gratuityCompoentMetaService?.customGratuityPercent}
                type="number"
                placeholder={locales[language].CUSTOM}
                onChange={(event) => handleGratuityCalculationChange(index, event.target.value, true)}
                onFocus={(event) => {
                  handleGratuityTypeChange();
                  handleGratuityCalculationChange(index, event.target.value, true);
                }}
                InputProps={{
                  sx: { padding: "2px", height: "33px", maxWidth: "180px" },
                  min: "0",
                  step: "0.01",
                  endAdornment: (
                    <InputAdornment position="end">
                      <PercentIcon />
                    </InputAdornment>
                  )
                }}
              />
            </Box>
          </div>
        );
      })}
    </>
  );
};

GratuityCollapse.propTypes = {
  services: PropTypes.array.isRequired,
  setGratuityType: PropTypes.func.isRequired,
  gratuityType: PropTypes.string.isRequired,
  setGratuityPercent: PropTypes.func.isRequired,
  language: PropTypes.string.isRequired,
  gratuityComponentMeta: PropTypes.array.isRequired,
  setGratuityComponentMeta: PropTypes.func.isRequired,
  servicesWithRecurring: PropTypes.array.isRequired
};

export default GratuityCollapse;

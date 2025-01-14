import React, { useEffect, useState } from "react";
import { Box, Collapse, InputAdornment, TextField, Typography } from "@mui/material";
import { GRATUITY, GRATUITY_PERCENTAGES, REGEX } from "@config/app-config";
import { getFullServiceName } from "@utils/appointment";
import { locales } from "@translations";
import PercentIcon from "@mui/icons-material/Percent";
import AppointmentStyles from "../AppointmentStyleConstants";

const GratuityCollapse = ({
  services,
  countryCode,
  setGratuityType,
  gratuityType,
  setGratuityPercent,
  language
}) => {
  const [gratuityPercentages, setGratuityPercentages] = useState(
    services.map(() => {})
  );
  const [customGratuityValues, setCustomGratuityValues] = useState(
    services.map(() => "")
  );
 

  const handleGratuityPercentChange = (index, value) => {
    const newGratuityPercentages = [...gratuityPercentages];
    newGratuityPercentages[index] = value;
    setGratuityPercentages(newGratuityPercentages);
    setCustomGratuityValues((prev) => {
      const newValues = [...prev];
      newValues[index] = 0;
      return newValues;
    });
    updateTotalGratuity(newGratuityPercentages, customGratuityValues);
  };

  const handleCustomGratuityChange = (index, event) => {
    const value = event.target.value;
    const newCustomGratuityValues = [...customGratuityValues];
    newCustomGratuityValues[index] = value;
    setCustomGratuityValues(newCustomGratuityValues);
    setGratuityPercentages((prev) => {
      const newValues = [...prev];
      newValues[index] = 0;
      return newValues;
    });
    updateTotalGratuity(gratuityPercentages, newCustomGratuityValues);
  };

  const handleGratuityTypeChange = () => {
    setGratuityType(GRATUITY.PERCENT);
  };
  const updateTotalGratuity = (percentages, customValues) => {
    const totalGratuity = percentages.reduce((acc, val) => acc + val, 0) + customValues.reduce((acc, val) => acc + parseFloat(val || 0), 0);
    setGratuityPercent(totalGratuity);
  };

  useEffect(() => {
    console.log("GratuityCollapse 1", gratuityPercentages);
    console.log("GratuityCollapse 2", customGratuityValues);
    updateTotalGratuity(gratuityPercentages, customGratuityValues);
  }, [gratuityPercentages, customGratuityValues]);
  return (
    <>
      {services.map((item, index) => {
        let gratuity = 0;
        switch (countryCode) {
          case "US":
            gratuity = item.gratuityUS;
            break;
          case "UK":
            gratuity = item.gratuityUK;
            break;
          case "CA":
            gratuity = item.gratuityCA;
            break;
        }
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
                    gratuityPercentages[index] === percentage && gratuityType === GRATUITY.PERCENT
                      ? AppointmentStyles().gratuitySelected
                      : AppointmentStyles().gratuityCollapseBox
                  }
                  onClick={() => {
                    handleGratuityTypeChange();
                    handleGratuityPercentChange(index, percentage);
                  }}
                >
                  <Typography>{percentage}%</Typography>
                </Box>
              ))}
              <TextField
                value={customGratuityValues[index] || gratuity}
                type="number"
                placeholder={locales[language].CUSTOM}
                onChange={(event) => handleCustomGratuityChange(index, event)}
                onFocus={(event) => {
                  handleGratuityTypeChange();
                  handleCustomGratuityChange(index, event);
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

export default GratuityCollapse;

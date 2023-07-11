import {
  Box,
  Collapse,
  FormControl,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography
} from "@mui/material";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

import AppointmentStyles from "../AppointmentStyleConstants";
import { GRATUITY } from "@config/app-config";
import { Link } from "react-router-dom";
import React from "react";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getPriceFormat } from "@utils/appointment";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { useState } from "react";

function BookingSummaryRightPanel({
  gratuity,
  setGratuity,
  recurringCharges,
  setIsShowRecurringCharges,
  isShowRecurringCharges,
  handleServiceAddMore,
  handleRemoveService,
  tax,
  calculateGrandTotal,
  servicesTotalAmount,
  gratuityAmount,
  serviceSelection,
  isOpenGratuity,
  setIsOpenGratuity,
  gratuityPercentages,
  services
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [customValue, setCustomValue] = useState("custom");
  const [customSymbol, setCustomSymbol] = useState("");
  return (
    <Paper sx={AppointmentStyles().descriptionPaper}>
      <Box sx={{ margin: "24px" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
            paddingBottom: 1
          }}
        >
          <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].DESCRIPTION}</Typography>
          <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RATE}</Typography>
        </Box>
        <Box
          sx={{
            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
            paddingTop: "12px"
          }}
        >
          <Box sx={AppointmentStyles().microdermabrasionBox}>
            {serviceSelection?.length
              ? serviceSelection.map((item, index) => {
                  if (index < 3 && services?.length && services.find((e) => e.id === item.id)?.trainerPref) {
                    return (
                      <Box
                        sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}
                        key={item.id}
                      >
                        <Typography sx={AppointmentStyles().descriptionTitle}>
                          {item.name}
                          {item.isPackage && <img src={ServicePackagesIcon} />}
                        </Typography>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Typography sx={AppointmentStyles().microdermabrasionRate}>${item.basePrice}</Typography>
                          <Close sx={AppointmentStyles().rateCloseButton} onClick={() => handleRemoveService(item)} />
                        </Box>
                      </Box>
                    );
                  }
                })
              : ""}
          </Box>
          <Box sx={AppointmentStyles().addMoreLink} onClick={() => handleServiceAddMore()}>
            <Link>{locales[language].ADD_MORE}</Link>
          </Box>
        </Box>

        <Box
          sx={{
            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
            padding: 2
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={AppointmentStyles().descriptionLabel}>{locales[language].RECURRING_CHARGE}</Typography>
            <Box sx={{ display: "flex", gap: "12px" }}>
              <Typography sx={AppointmentStyles().recurringEventDetails}>${recurringCharges}</Typography>
              <IconButton
                aria-label="expand row"
                size="small"
                onClick={() => setIsShowRecurringCharges(!isShowRecurringCharges)}
              >
                {isShowRecurringCharges ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
              </IconButton>
            </Box>
          </Box>
          <Collapse in={isShowRecurringCharges} timeout="auto" unmountOnExit>
            <Box sx={AppointmentStyles().recurringCollapseBox}>
              <Typography sx={AppointmentStyles().recurringEventDetails}>
                {locales[language].RECURRING_EVENT_DETAILS}
              </Typography>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                <Typography sx={AppointmentStyles().recurringCollapseText}>{locales[language].DURATION}</Typography>
                <Typography sx={AppointmentStyles().recurringCollapseText}>04/18/2023 to 09/18/2023</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                <Typography sx={AppointmentStyles().recurringCollapseText}>{locales[language].OCCURS_EVERY}</Typography>
                <Typography sx={AppointmentStyles().recurringCollapseText}>Monday & Friday</Typography>
              </Box>
            </Box>
          </Collapse>
        </Box>
        <Box
          sx={{
            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
            padding: 1.5
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <Typography sx={AppointmentStyles().recurringEventDetails}>{locales[language].SUB_TOTAL}</Typography>

            <Typography>${getPriceFormat(servicesTotalAmount) || 0}</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <Typography sx={AppointmentStyles().recurringEventDetails}> {locales[language].TAX}</Typography>
            <Typography>${tax}</Typography>
          </Box>
          <Box
            sx={{
              borderTop: "1px solid rgba(0, 0, 0, 0.12)",
              paddingTop: "15px"
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <Typography sx={AppointmentStyles().recurringEventDetails}>{locales[language].GRATUITY}</Typography>
              <Box sx={{ display: "flex", gap: "12px" }}>
                {gratuity && (
                  <Typography>
                    {[GRATUITY.CASH, GRATUITY.CUSTOM].includes(gratuity) ? "" : `(${gratuity}%)`} ${gratuityAmount}
                  </Typography>
                )}

                <IconButton aria-label="expand row" size="small" onClick={() => setIsOpenGratuity(!isOpenGratuity)}>
                  {isOpenGratuity ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                </IconButton>
              </Box>
            </Box>
            <Collapse in={isOpenGratuity} timeout="auto" unmountOnExit>
              <Box sx={{ display: "flex", gap: "12px" }}>
                {gratuityPercentages.map((item) => {
                  return (
                    <Box
                      sx={
                        gratuity === item
                          ? AppointmentStyles().gratuitySelected
                          : AppointmentStyles().gratuityCollapseBox
                      }
                      key={item}
                      onClick={() => setGratuity(item)}
                    >
                      <Typography>{item}%</Typography>
                    </Box>
                  );
                })}

                {/* <Box sx={AppointmentStyles().gratuityCustomBox}>
                  <Typography sx={AppointmentStyles().descriptionLabel}>{locales[language].CUSTOM}</Typography>
                </Box> */}
                <TextField
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  InputProps={{
                    sx: { padding: "0px" },

                    endAdornment: (
                      <InputAdornment position="end">
                        <FormControl>
                          <Select
                            labelId="select-label"
                            value={customSymbol}
                            onChange={(e) => setCustomSymbol(e.target.value)}
                            sx={AppointmentStyles().customGratuityDropdown}
                          >
                            <MenuItem value="Value 1">$</MenuItem>
                            <MenuItem value="Value 2">%</MenuItem>
                          </Select>
                        </FormControl>
                      </InputAdornment>
                    )
                  }}
                />
                <Box
                  sx={
                    gratuity === GRATUITY.CASH
                      ? AppointmentStyles().gratuitySelected
                      : AppointmentStyles().gratuityCollapseBox
                  }
                  onClick={() => {
                    setGratuity(GRATUITY.CASH);
                  }}
                >
                  <Typography sx={AppointmentStyles().descriptionLabel}> {locales[language].CASH}</Typography>
                </Box>
              </Box>
            </Collapse>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "60px"
          }}
        >
          <Typography sx={AppointmentStyles().summaryTotal}> {locales[language].GRAND_TOTAL}</Typography>
          <Typography sx={AppointmentStyles().summaryTotal}>${calculateGrandTotal()}</Typography>
        </Box>
      </Box>
    </Paper>
  );
}

export default BookingSummaryRightPanel;

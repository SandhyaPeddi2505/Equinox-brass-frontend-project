import {
  Box,
  Collapse,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
  Button
} from "@mui/material";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CUSTOM_GRATUITY, DATE_CONFIG, GRATUITY, REGEX } from "@config/app-config";
import AppointmentStyles from "../AppointmentStyleConstants";
import React from "react";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getPriceFormat } from "@utils/appointment";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { renderRecurringText } from "@utils/recurringAppointment";
import { getYearMonthDateFormat } from "@utils/date";

function BookingSummaryRightPanel({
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
  services,
  setCustomGratuityValue,
  customGratuityValue,
  handleAddOnChange,
  gratuityPercent,
  setGratuityPercent,
  gratuityType,
  setGratuityType,
  recurringDetails,
  servicesWithRecurring,
  isFormEditMode
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const handleCustomGratuityChange = (event) => {
    const inputValue = event.target.value;
    // Validate the input using a regular expression
    const isValidInput = REGEX.CUSTOM_GRATUITY.test(inputValue);
    if (isValidInput) {
      if (gratuityType === GRATUITY.PERCENT) {
        setGratuityPercent(inputValue);
      } else if (gratuityType === GRATUITY.DOLLAR) {
        setGratuityPercent(0);
      }
      setCustomGratuityValue(inputValue);
    }
  };
  return (
    <Paper elevation={0} sx={AppointmentStyles().descriptionPaper}>
      <Box sx={{ margin: "24px" }}>
        <Grid container spacing={1}>
          <Grid item lg={8}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].DESCRIPTION}</Typography>
          </Grid>
          <Grid item lg={2}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].TAX}</Typography>
          </Grid>
          <Grid item lg={2}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RATE}</Typography>
          </Grid>
        </Grid>
        <Box
          sx={{
            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
            paddingTop: "12px"
          }}
        >
          <Box sx={AppointmentStyles().microdermabrasionBox}>
            <Grid container spacing={1}>
              {" "}
              {services?.length
                ? services.map((item, index) => {
                    if (
                      index < 6 &&
                      serviceSelection?.length &&
                      serviceSelection.find((e) => e.id === item.id) &&
                      item?.trainerPref
                    ) {
                      return (
                        <>
                          {" "}
                          <Grid item lg={12} md={12}>
                            <Box
                              sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}
                              key={item.id}
                            >
                              <Typography sx={AppointmentStyles().descriptionTitle}>
                                {item.name}
                                {item.isPackage && <img src={ServicePackagesIcon} />}
                              </Typography>
                              <Box sx={{ display: "flex", gap: 1 }}>
                                <Typography
                                  sx={
                                    (AppointmentStyles().microdermabrasionRate,
                                    { fontSize: "12px", width: "40px", textAlign: "right", marginRight: "3px" })
                                  }
                                >
                                  {Number(item?.taxdetails?.tax) ? `${item?.taxdetails?.tax}%` : ""}
                                </Typography>
                                <Typography
                                  sx={{
                                    ...AppointmentStyles().microdermabrasionRate,
                                    width: "70px",
                                    textAlign: "right",
                                    fontSize: "12px"
                                  }}
                                >
                                  ${getPriceFormat(item.basePrice)}
                                </Typography>
                                {!isFormEditMode && (
                                  <Close
                                    sx={AppointmentStyles().rateCloseButton}
                                    onClick={() => handleRemoveService(item)}
                                  />
                                )}
                              </Box>
                            </Box>
                          </Grid>
                          {item.addOns?.length
                            ? item.addOns.map((eachAddOn) => {
                                return (
                                  <Grid item lg={12} md={12} key={eachAddOn.id} sx={{ paddingLeft: "10px" }}>
                                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                                      <Typography sx={AppointmentStyles().addonTitle}>
                                        {locales[language].ADD_ON} {eachAddOn.name}
                                      </Typography>
                                      <Box sx={{ display: "flex" }}>
                                        <Typography
                                          sx={
                                            (AppointmentStyles().microdermabrasionRate,
                                            {
                                              fontSize: "12px",
                                              width: "40px",
                                              textAlign: "right",
                                              marginRight: "10px"
                                            })
                                          }
                                        >
                                          $0
                                        </Typography>
                                        <Typography
                                          sx={
                                            (AppointmentStyles().microdermabrasionRate,
                                            { fontSize: "12px", marginRight: "7px", width: "70px", textAlign: "right" })
                                          }
                                        >
                                          ${getPriceFormat(eachAddOn.rate)}
                                        </Typography>
                                        {!isFormEditMode && (
                                          <Close
                                            sx={AppointmentStyles().rateCloseButton}
                                            onClick={() => handleAddOnChange(eachAddOn)}
                                          />
                                        )}
                                      </Box>
                                    </Box>
                                  </Grid>
                                );
                              })
                            : ""}
                        </>
                      );
                    }
                  })
                : ""}
            </Grid>
          </Box>
          {!isFormEditMode && (
            <Box sx={AppointmentStyles().addMoreLink} onClick={() => handleServiceAddMore()}>
              <Button sx={AppointmentStyles().addMoreLinkText}>{locales[language].ADD_MORE}</Button>
            </Box>
          )}
        </Box>

        {recurringDetails?.length ? (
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
                  sx={{ paddingTop: "0" }}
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
                {recurringDetails.map((item) => {
                  const selections = item?.recurring?.recurring_type_selections;
                  return (
                    <>
                      <Box sx={{ marginTop: "20px" }}>
                        <Typography sx={AppointmentStyles().summarySubTitle}>
                          {services?.length ? services.find((e) => e.id === item.serviceId)?.name : ""}
                        </Typography>
                        <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                          <Typography sx={AppointmentStyles().recurringCollapseText}>
                            {locales[language].DURATION}
                          </Typography>
                          <Typography sx={AppointmentStyles().recurringCollapseText}>
                            {getYearMonthDateFormat(item.recurring.start, DATE_CONFIG.DATE_FORMAR_SLASH)}{" "}
                            {locales[language].TO}{" "}
                            {getYearMonthDateFormat(item.recurring.end, DATE_CONFIG.DATE_FORMAR_SLASH)}{" "}
                          </Typography>
                        </Box>
                        <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                          <Grid container>
                            <Grid item lg={4}>
                              <Typography sx={AppointmentStyles().recurringCollapseText}>
                                {locales[language].OCCURS_EVERY}
                              </Typography>
                            </Grid>
                            <Grid item lg={8}>
                              <Typography sx={AppointmentStyles().recurringCollapseText}>
                                <span style={{ display: "flex", textAlign: "right", justifyContent: "flex-end" }}>
                                  {selections &&
                                    Object.keys(selections)?.length &&
                                    renderRecurringText(
                                      selections,
                                      item?.recurring?.recurring_type,
                                      item?.recurring?.recurring_frequency,
                                      language
                                    )}
                                </span>
                              </Typography>
                            </Grid>
                          </Grid>
                        </Box>
                        <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                          <Typography sx={AppointmentStyles().recurringCollapseText}>
                            {locales[language].TOTAL}
                          </Typography>
                          <Typography sx={AppointmentStyles().recurringCollapseText}>
                            {servicesWithRecurring?.length
                              ? getPriceFormat(
                                  servicesWithRecurring.find((e) => e.serviceId === item.serviceId)?.recurringCharges
                                )
                              : 0}
                          </Typography>
                        </Box>
                      </Box>
                    </>
                  );
                })}
              </Box>
            </Collapse>
          </Box>
        ) : (
          ""
        )}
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
                <Typography>
                  {gratuityAmount && gratuityPercentages.includes(gratuityPercent) && gratuityType !== GRATUITY.CUSTOM
                    ? `(${gratuityPercent}%)`
                    : ""}{" "}
                  ${gratuityAmount}
                </Typography>

                <IconButton
                  sx={{ paddingTop: "0" }}
                  aria-label="expand row"
                  size="small"
                  onClick={() => setIsOpenGratuity(!isOpenGratuity)}
                >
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
                        gratuityPercent === item
                          ? AppointmentStyles().gratuitySelected
                          : AppointmentStyles().gratuityCollapseBox
                      }
                      key={item}
                      onClick={() => {
                        setGratuityType(GRATUITY.PERCENT);
                        setGratuityPercent(item);
                        setCustomGratuityValue("");
                      }}
                    >
                      <Typography>{item}%</Typography>
                    </Box>
                  );
                })}
                <TextField
                  value={customGratuityValue}
                  type="number"
                  placeholder={locales[language].CUSTOM}
                  onChange={handleCustomGratuityChange}
                  InputProps={{
                    sx: { padding: "0px", height: "33px" },
                    min: "0",
                    step: "0.01",
                    endAdornment: (
                      <InputAdornment position="end">
                        <FormControl>
                          <Select
                            labelId="select-label"
                            onChange={(e) => {
                              if (e.target.value) {
                                setCustomGratuityValue(10);
                                setGratuityPercent(10);
                                if (e.target.value === GRATUITY.CUSTOM_PERCENTAGE) {
                                  setGratuityType(GRATUITY.PERCENT);
                                } else {
                                  setGratuityType(GRATUITY.DOLLAR);
                                }
                              }
                            }}
                            sx={AppointmentStyles().customGratuityDropdown}
                            MenuProps={CommonStyleConstants().selectDropDownBG}
                          >
                            {CUSTOM_GRATUITY.map((item) => {
                              return (
                                <MenuItem key={item.value} value={item.key}>
                                  {item.key}
                                </MenuItem>
                              );
                            })}
                          </Select>
                        </FormControl>
                      </InputAdornment>
                    )
                  }}
                />

                <Box
                  sx={
                    gratuityType === GRATUITY.CASH
                      ? AppointmentStyles().gratuitySelected
                      : AppointmentStyles().gratuityCollapseBox
                  }
                  onClick={() => {
                    setGratuityType(GRATUITY.CASH);
                    setGratuityPercent(0);
                    setCustomGratuityValue(0);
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

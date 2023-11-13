import {
  Box,
  Button,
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
  Menu
} from "@mui/material";
import { CUSTOM_GRATUITY, GRATUITY, GRATUITY_PERCENTAGES, REGEX } from "@config/app-config";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { find as _find, first as _first, get as _get, isEmpty } from "lodash";
import { getFullServiceName, getPriceFormat } from "@utils/appointment";

import AppointmentStyles from "../AppointmentStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import InfoIcon from "@assets/images/svg/info-icon.svg";
import React from "react";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getDateTime } from "@utils/date";
import { locales } from "@translations";
import { renderRecurringText } from "@utils/recurringAppointment";
import { useSelector } from "react-redux";
import { getServicePackageNote } from "@utils/appointmentTabs";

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
  isDisableFormValues,
  isUpdateAppointment,
  currencyCode,
  isDiscount,
  setIsDiscount,
  selectedDiscount,
  setSelectedDiscount,
  calculateDiscount,
  grandTotalValue,
  totalServiceAmountForSingleOccurance,
  discountData
}) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const CUSTOM_GRATUITY_OPTIONS = [
    { key: currencyCode, value: _first(CUSTOM_GRATUITY)?.value },
    _get(CUSTOM_GRATUITY, `[1]`)
  ];
  const getAppointmentCount = (id) => {
    return (
      servicesWithRecurring?.length > 0 &&
      _find(servicesWithRecurring, (service) => service?.serviceId === id)?.appointmentCount
    );
  };
  const servicePackages = serviceSelection?.length && serviceSelection.filter((e) => e.isPackage)?.length;
  const getServicePackagesPayable = () => {
    let count = 0;
    serviceSelection.forEach((item) => {
      const aptCount = getAppointmentCount(item.id);
      if (item.isPackage && aptCount > item.quantity) {
        count += aptCount - item.quantity;
      }
    });
    return count;
  };
  const regularServices =
    serviceSelection?.length &&
    serviceSelection.filter((item) => !item.isPackage)?.length + getServicePackagesPayable();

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
  const getAddonCount = services.reduce((count, service) => {
    const packageAddons = service.addOns.filter((addon) => addon?.isPackageAddon);
    return count + packageAddons.length;
  }, 0);

  const getDefaultSelection = (gratuity) => {
    switch (gratuity) {
      case GRATUITY.DOLLAR:
        return GRATUITY.CUSTOM_DOLLAR;
      case GRATUITY.PERCENT:
        return GRATUITY.CUSTOM_PERCENTAGE;
      case GRATUITY.CASH:
        return GRATUITY.CUSTOM_PERCENTAGE;
    }
  };

  const handleClickDiscount = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseDiscount = () => {
    setAnchorEl(null);
  };
  const handleMenuItemClick = (item) => {
    setSelectedDiscount(item);
    setIsDiscount(item?.discountAmount);
    setAnchorEl(null); // Close the menu
  };
  const discountAmount = calculateDiscount(isDiscount, servicesTotalAmount, totalServiceAmountForSingleOccurance)?.discountedAmount
  const taxAfterDiscount =
    isDiscount > 0
      ? getPriceFormat(servicesTotalAmount) - discountAmount?.toFixed(2)
      : getPriceFormat(servicesTotalAmount) || 0;
    return (
    <Paper elevation={0} sx={AppointmentStyles().descriptionPaper}>
      <Box sx={{ margin: "24px" }}>
        <Grid container spacing={1}>
          <Grid item lg={8} md={8}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].DESCRIPTION}</Typography>
          </Grid>
          <Grid item lg={2} md={2}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].TAX}</Typography>
          </Grid>
          <Grid item lg={2} md={2}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RATE}</Typography>
          </Grid>
        </Grid>
        <Box
          sx={{
            borderBottom: isUpdateAppointment ? "" : "1px solid rgba(0, 0, 0, 0.12)",
            paddingTop: "12px"
          }}
        >
          <Box sx={AppointmentStyles().microdermabrasionBox}>
            {" "}
            {services?.length
              ? services.map((item, index) => {
                  if (
                    index < 6 &&
                    serviceSelection?.length &&
                    serviceSelection.find((e) => e.id === item?.id) &&
                    item?.trainerPref
                  ) {
                    const appointmentsCount = getAppointmentCount(item?.id) || 1;
                    const selectedItemCount = appointmentsCount > item?.quantity ? item?.quantity : appointmentsCount;
                    const isShowPricing = item?.isPackage ? appointmentsCount > item?.quantity : true;
                    return (
                      <div key={item.id}>
                        {" "}
                        <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                          <Grid container spacing={1}>
                            <Grid item lg={8} md={8} sx={{ paddingLeft: "0px" }}>
                              <Typography sx={AppointmentStyles().descriptionTitle}>
                                {getFullServiceName(item)}
                                {item?.isPackage && (
                                  <>
                                    {" "}
                                    <img src={ServicePackagesIcon} style={{ marginLeft: "8px" }} />
                                    <span style={{ marginLeft: "8px", fontSize: "12px" }}>
                                      {`(${selectedItemCount}/${item?.quantity})`}{" "}
                                    </span>
                                  </>
                                )}
                              </Typography>
                            </Grid>

                            <Grid item lg={2} md={2} sx={{ textAlign: isUpdateAppointment ? "" : "right" }}>
                              <Typography sx={AppointmentStyles().microdermabrasionRate}>
                                {item.taxdetails?.tax && isShowPricing
                                  ? `${getPriceFormat(item?.taxdetails?.tax)} %`
                                  : "0 %"}
                              </Typography>
                            </Grid>
                            <Grid item lg={2} md={2} sx={{ textAlign: isUpdateAppointment ? "" : "right" }}>
                              <Typography sx={AppointmentStyles().microdermabrasionRate}>
                                {currencyCode}
                                {isShowPricing ? getPriceFormat(item?.basePrice) : 0}
                              </Typography>
                            </Grid>
                          </Grid>
                          <Box sx={{ display: "flex", gap: 1 }}>
                            {!isUpdateAppointment && (
                              <Close
                                sx={AppointmentStyles().rateCloseButton}
                                onClick={() => handleRemoveService(item)}
                              />
                            )}
                          </Box>
                        </Box>
                        {item.addOns?.length
                          ? item.addOns.map((eachAddOn) => {
                              const isShowAddOnPricing = eachAddOn?.isPackageAddon
                                ? appointmentsCount > eachAddOn?.quantity
                                : true;
                              const selectedAddonCount =
                                appointmentsCount > eachAddOn.quantity ? eachAddOn?.quantity : appointmentsCount;
                              return (
                                <Box
                                  sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}
                                  key={eachAddOn.id}
                                >
                                  <Grid container spacing={1}>
                                    <Grid item lg={8} md={8} sx={{ paddingLeft: "0px" }}>
                                      <Typography sx={AppointmentStyles().addonTitle}>
                                        {locales[language].ADD_ON} {eachAddOn.name}
                                        {eachAddOn?.isPackageAddon && (
                                          <>
                                            {" "}
                                            <img src={ServicePackagesIcon} style={{ marginLeft: "8px" }} />
                                            <span style={{ marginLeft: "8px", fontSize: "12px" }}>
                                              {`(${selectedAddonCount}/${eachAddOn?.quantity})`}{" "}
                                            </span>
                                          </>
                                        )}
                                      </Typography>
                                    </Grid>
                                    <Grid item lg={2} md={2} sx={{ textAlign: isUpdateAppointment ? "" : "right" }}>
                                      <Typography
                                        sx={(AppointmentStyles().microdermabrasionRate, { fontSize: "12px" })}
                                      >
                                        {isShowAddOnPricing && eachAddOn?.tax?.tax
                                          ? `${getPriceFormat(eachAddOn?.tax?.tax)} %`
                                          : "0 %"}
                                      </Typography>
                                    </Grid>
                                    <Grid item lg={2} md={2} sx={{ textAlign: isUpdateAppointment ? "" : "right" }}>
                                      <Typography
                                        sx={(AppointmentStyles().microdermabrasionRate, { fontSize: "12px" })}
                                      >
                                        {currencyCode}
                                        {isShowAddOnPricing ? getPriceFormat(eachAddOn?.rate) : "0"}
                                      </Typography>
                                    </Grid>
                                  </Grid>
                                  <Box sx={{ display: "flex", gap: 1 }}>
                                    {!isUpdateAppointment && (
                                      <Close
                                        sx={AppointmentStyles().rateCloseButton}
                                        onClick={() => handleAddOnChange({ ...eachAddOn, serviceId: item.id }, true)}
                                      />
                                    )}
                                  </Box>
                                </Box>
                              );
                            })
                          : ""}
                      </div>
                    );
                  }
                })
              : ""}
          </Box>
          {(servicePackages > 0 || getAddonCount > 0) && (
            <Box sx={{ display: "flex", direction: "row", gap: "0.5rem", marginTop: "20px" }}>
              <img src={InfoIcon} />
              <Typography sx={{ fontSize: "12px", paddingTop: "5px" }}>
                {servicePackages}{" "}
                {getServicePackageNote(
                  servicePackages,
                  getAddonCount,
                  serviceSelection.filter((e) => !e.isPackage)?.length > 0,
                  language
                )}
                {/* need clarification regrading regular service visibility */}
                {/* {regularServices > 0
                  ? ` ${locales[language].SERVICE_PACKAGE_NOTE_2} ${regularServices} ${locales[language].SERVICE_PACKAGE_NOTE_3}`
                  : ""} */}
              </Typography>
            </Box>
          )}
          {!isUpdateAppointment && (
            <Box sx={AppointmentStyles().addMoreLink}>
              <Button onClick={() => handleServiceAddMore()} sx={AppointmentStyles().addMoreLinkText}>
                {locales[language].ADD_MORE}
              </Button>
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
                <Typography sx={AppointmentStyles().recurringEventDetails}>
                  {currencyCode}
                  {recurringCharges}
                </Typography>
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
                  const service = _find(services, (service) => service?.id === item?.serviceId);
                  const appointmentsCount = getAppointmentCount(item.serviceId) || 0;
                  return (
                    <Box key={item?.serviceId} sx={{ marginTop: "20px" }}>
                      <Typography sx={AppointmentStyles().summarySubTitle}>{getFullServiceName(service)}</Typography>
                      {service?.addOns?.length
                        ? service?.addOns?.map((item) => {
                            return (
                              <Typography key={item?.id} sx={AppointmentStyles().addonTitle}>
                                {item?.name}
                              </Typography>
                            );
                          })
                        : ""}
                      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                        <Typography sx={AppointmentStyles().recurringCollapseText}>
                          {locales[language].DURATION}
                        </Typography>
                        <Typography sx={AppointmentStyles().recurringCollapseText}>
                          {getDateTime(item?.recurring?.start, false)} {locales[language].TO}{" "}
                          {getDateTime(item?.recurring?.end, false)}{" "}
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
                        <Grid container>
                          <Grid item lg={4}>
                            <Typography sx={AppointmentStyles().recurringCollapseText}>
                              {locales[language].TOTAL_APPOINTMENTS}
                            </Typography>
                          </Grid>
                          <Grid item lg={8}>
                            <Typography sx={AppointmentStyles().recurringCollapseText}>
                              <span style={{ display: "flex", textAlign: "right", justifyContent: "flex-end" }}>
                                {appointmentsCount}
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
                          {currencyCode}
                          {servicesWithRecurring?.length
                            ? getPriceFormat(
                                servicesWithRecurring.find((e) => e?.serviceId === item?.serviceId)?.recurringCharges +
                                  servicesWithRecurring.find((e) => e?.serviceId === item?.serviceId)
                                    ?.addOnRecurringTotalAmount
                              )
                            : 0}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Collapse>
            {isDiscount > 0 ? (
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem", marginTop: "20px" }}>
                <img src={InfoIcon} />
                <Typography sx={{ fontSize: "12px" }}>{locales[language].RECURRING_APPOINTMENT_DISCOUNT_NOTE}</Typography>
              </Box>
            ) : (
              ""
            )}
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
            <Typography sx={AppointmentStyles().subTotalTaxText}>{locales[language].SUB_TOTAL}</Typography>

            <Typography sx={AppointmentStyles().subTotalTaxText}>
              {currencyCode}
              {getPriceFormat(servicesTotalAmount) || 0}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <Typography sx={AppointmentStyles().subTotalTaxText}> {locales[language].TAX}</Typography>
            <Typography sx={AppointmentStyles().subTotalTaxText}>
              {currencyCode}
              {tax}
            </Typography>
          </Box>
          {discountData?.discounts?.length > 0 && (
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <Typography sx={AppointmentStyles().subTotalTaxText, !selectedDiscount?.name && AppointmentStyles().addMoreLinkText} onClick={handleClickDiscount}>
                {selectedDiscount?.name ? (
                  `Discounts (${selectedDiscount?.name})`
                ) : (
                  <>
                    Add discount
                    <IconButton sx={{ paddingTop: "0" }} aria-label="expand row" size="small" onClick={handleClickDiscount}>
                      <KeyboardArrowDown />
                    </IconButton>
                  </>
                )}
              </Typography>
              {!isEmpty(selectedDiscount) && (
                <>
                  <Box sx={{ display: "flex", justifyContent: "end" }}>
                    <Typography variant="caption" sx={AppointmentStyles().subTotalTaxText}>
                      {/* discounted percent here */}
                      {/* {isDiscount > 0 && selectedDiscount?.discountAmount + "%"} */}
                      {discountAmount > 0 ? `(${discountAmount?.toFixed(2)})` : 0}
                    </Typography>
                    <Close
                      sx={AppointmentStyles().rateCloseButton}
                      onClick={() => {
                        setSelectedDiscount(null);
                        setIsDiscount(0);
                      }}
                    />
                  </Box>
                </>
              )}
              <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleCloseDiscount}
                MenuListProps={{ "aria-labelledby": "basic-button" }}
              >
                {discountData?.discounts?.map((item) => (
                  <MenuItem key={item.discountCodeId} onClick={() => handleMenuItemClick(item)}>
                    {item.name}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          )}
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
                  {GRATUITY_PERCENTAGES.includes(gratuityPercent) && gratuityType !== GRATUITY.CUSTOM
                    ? `- (${gratuityPercent}%)`
                    : ""}{" "}
                  {currencyCode}
                  {gratuityAmount}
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
                {GRATUITY_PERCENTAGES.map((item) => {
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
                  onFocus={() => {
                    switch (gratuityType) {
                      case GRATUITY.DOLLAR:
                        return setGratuityType(GRATUITY.DOLLAR);
                      case GRATUITY.PERCENT:
                        return setGratuityType(GRATUITY.PERCENT);
                      case GRATUITY.CASH:
                        return setGratuityType(GRATUITY.PERCENT);
                    }
                  }}
                  InputProps={{
                    sx: { padding: "0px", height: "33px", maxWidth: "180px" },
                    min: "0",
                    step: "0.01",
                    endAdornment: (
                      <InputAdornment position="end">
                        <FormControl>
                          <Select
                            labelId="select-label"
                            value={getDefaultSelection(gratuityType)}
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
                            {CUSTOM_GRATUITY_OPTIONS.map((item) => {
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
          <Typography sx={AppointmentStyles().summaryTotal}>
            {currencyCode}
            {isDiscount > 0 ? grandTotalValue : calculateGrandTotal()}
            {/* {grandTotalValue} */}
          </Typography>
        </Box>
        {/* {isDiscount > 0 && (
          <>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <Typography sx={AppointmentStyles().summaryTotal}> Discounted Amount</Typography>
              <Typography sx={AppointmentStyles().summaryTotal}>
                {currencyCode}
                {discountAmount?.toFixed(2)}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <Typography sx={AppointmentStyles().summaryTotal}> Net Payable</Typography>
              <Typography sx={AppointmentStyles().summaryTotal}>
                {currencyCode}
                {grandTotalValue}
              </Typography>
            </Box>
          </>
        )} */}
        {recurringDetails?.length ? (
          <Box sx={{ display: "flex", direction: "row", gap: "0.5rem", marginTop: "20px" }}>
            <img src={InfoIcon} />
            <Typography sx={{ fontSize: "12px" }}>{locales[language].RECURRING_APPOINTMENT_NOTE}</Typography>
          </Box>
        ) : (
          ""
        )}
      </Box>
    </Paper>
  );
}

export default BookingSummaryRightPanel;

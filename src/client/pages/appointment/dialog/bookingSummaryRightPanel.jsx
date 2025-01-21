import {
  Box,
  Button,
  Collapse,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Typography,
  Menu
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { CUSTOM_GRATUITY, GRATUITY } from "@config/app-config";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { find as _find, first as _first, get as _get, isEmpty } from "lodash";
import { getFullServiceName, getPriceFormat, calculateGratuityAmount } from "@utils/appointment";

import AppointmentStyles from "../AppointmentStyleConstants";
import InfoIcon from "@assets/images/svg/info-icon.svg";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getDateFormatByCountry } from "@utils/date";
import { locales } from "@translations";
import { renderRecurringText } from "@utils/recurringAppointment";
import { useSelector } from "react-redux";
import { getServicePackageNote } from "@utils/appointmentTabs";
import { getSelectedCountryCode, getCountryCodeByLocationId } from "@utils/common";
import moment from "moment";
import GratuityCollapse from "./GratuityCollapse";
import PropTypes from 'prop-types';

function BookingSummaryRightPanel({
  selectedLocation,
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
  handleAddOnChange,
  gratuityPercent,
  setGratuityPercent,
  gratuityType,
  setGratuityType,
  recurringDetails,
  servicesWithRecurring,
  isUpdateAppointment,
  currencyCode,
  discountAmount,
  setDiscountAmount,
  selectedDiscount,
  setSelectedDiscount,
  calculateDiscount,
  grandTotalValue,
  totalServiceAmountForSingleOccurance,
  discountData,
  gratuityComponentMeta,
  setGratuityComponentMeta
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const countryCode = getCountryCodeByLocationId(selectedLocation?.locationId);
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
  //const regularServices = serviceSelection?.length && serviceSelection.filter((item) => !item.isPackage)?.length + getServicePackagesPayable();
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const getAddonCount = services.reduce((count, service) => {
    const packageAddons = service.addOns.filter((addon) => addon?.isPackageAddon);
    return count + packageAddons.length;
  }, 0);

  // This will be needed in case of adding the doller selection for gratuity input
  // const getDefaultSelection = (gratuity) => {
  //   switch (gratuity) {
  //     case GRATUITY.DOLLAR:
  //       return GRATUITY.CUSTOM_DOLLAR;
  //     case GRATUITY.PERCENT:
  //       return GRATUITY.CUSTOM_PERCENTAGE;
  //     case GRATUITY.CASH:
  //       return GRATUITY.CUSTOM_PERCENTAGE;
  //   }
  // };

  const handleClickDiscount = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseDiscount = () => {
    setAnchorEl(null);
  };
  const handleMenuItemClick = (item) => {
    setSelectedDiscount(item);
    setDiscountAmount(item?.discountAmount);
    setAnchorEl(null); // Close the menu
  };
  const calculatedDiscountAmount = calculateDiscount(
    discountAmount,
    servicesTotalAmount,
    totalServiceAmountForSingleOccurance
  )?.discountedAmount;
  const taxAfterDiscount =
    discountAmount > 0
      ? getPriceFormat(servicesTotalAmount) - calculatedDiscountAmount?.toFixed(2)
      : getPriceFormat(servicesTotalAmount) || 0;

  
  useEffect(() => {
    const serviceWithGratuity = [];
    const gratuityValues = services.map((item) => {
      let amountWithGratuity = 0   
      switch (countryCode) {
        case "US":
          amountWithGratuity = calculateGratuityAmount(item?.gratuityUS, item?.basePrice, servicesWithRecurring, item?.id);
          serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: item?.gratuityUS || 0, gratuityPercent: 0, amountWithGratuity });
          return item?.gratuityUS || 0;
        case "UK":
          amountWithGratuity = calculateGratuityAmount(item?.gratuityUK, item?.basePrice, servicesWithRecurring, item?.id);
          serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: item?.gratuityUK || 0, gratuityPercent: 0, amountWithGratuity });
          return item?.gratuityUK || 0;
        case "CA":
          amountWithGratuity = calculateGratuityAmount(item?.gratuityCA, item?.basePrice, servicesWithRecurring, item?.id);
          serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: item?.gratuityCA || 0, gratuityPercent: 0, amountWithGratuity });
          return item?.gratuityCA || 0;
        default:
          return serviceWithGratuity.push({ serviceId: item?.id, basePrice: item?.basePrice, customGratuityPercent: 0, gratuityPercent: 0, amountWithGratuity });;
      }
    });
    setGratuityComponentMeta(serviceWithGratuity);
    const gratuitySum = gratuityValues.reduce((acc, val) => acc + val, 0);
    setGratuityPercent(gratuitySum);
  }, [isOpenGratuity, services, servicesWithRecurring]);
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
                          {moment(item?.recurring?.start).format(dateFormat)} {locales[language].TO}{" "}
                          {moment(item?.recurring?.end).format(dateFormat)}{" "}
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
            {discountAmount > 0 ? (
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem", marginTop: "20px" }}>
                <img src={InfoIcon} />
                <Typography sx={{ fontSize: "12px" }}>
                  {locales[language].RECURRING_APPOINTMENT_DISCOUNT_NOTE}
                </Typography>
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
              <Typography
                sx={
                  (AppointmentStyles().subTotalTaxText, !selectedDiscount?.name && AppointmentStyles().addMoreLinkText)
                }
                onClick={handleClickDiscount}
              >
                {selectedDiscount?.name ? (
                  `Discounts (${selectedDiscount?.name})`
                ) : (
                  <>
                    {locales[language].ADD_DISCOUNT}
                    <IconButton
                      sx={{ paddingTop: "0" }}
                      aria-label="expand row"
                      size="small"
                      onClick={handleClickDiscount}
                    >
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
                      {calculatedDiscountAmount > 0 ? `- (${calculatedDiscountAmount?.toFixed(2)})` : 0}
                    </Typography>
                    <Close
                      sx={AppointmentStyles().rateCloseButton}
                      onClick={() => {
                        setSelectedDiscount(null);
                        setDiscountAmount(0);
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
                  <MenuItem key={item?.discountCodeId} onClick={() => handleMenuItemClick(item)}>
                    {item?.name}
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
              <Box
                sx={
                  gratuityType === GRATUITY.CASH
                    ? AppointmentStyles().gratuityInCashSelected
                    : AppointmentStyles().gratuityInCashCollapseBox
                }
                onClick={() => {
                  setGratuityType(GRATUITY.CASH);
                }}
              >
                <Typography sx={AppointmentStyles().descriptionLabel}>
                  {locales[language].GRATUITY_IN_CASH}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Typography>
                  {gratuityType === GRATUITY.PERCENT
                    ? `(${gratuityPercent}%)`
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
            {isOpenGratuity && (
              <GratuityCollapse
                services={services}
                setGratuityType={setGratuityType}
                gratuityType={gratuityType}
                setGratuityPercent={setGratuityPercent}
                language={language}
                gratuityComponentMeta={gratuityComponentMeta}
                setGratuityComponentMeta={setGratuityComponentMeta}
                servicesWithRecurring={servicesWithRecurring}
              />
            )}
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
            {discountAmount > 0 ? grandTotalValue : calculateGrandTotal()}
          </Typography>
        </Box>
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

BookingSummaryRightPanel.propTypes = {
  selectedLocation: PropTypes.shape({
    locationId: PropTypes.string,
  }),
  discountData: PropTypes.shape({
    discounts: PropTypes.arrayOf(PropTypes.shape({
      discountCodeId: PropTypes.string,
      name: PropTypes.string,
    })),
  }),
  gratuityComponentMeta: PropTypes.arrayOf(PropTypes.shape({
    serviceId: PropTypes.string,
    basePrice: PropTypes.number,
    customGratuityPercent: PropTypes.number,
    gratuityPercent: PropTypes.number,
    amountWithGratuity: PropTypes.number,
  })),
  setGratuityComponentMeta: PropTypes.func,
  services: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    basePrice: PropTypes.number,
    gratuityUS: PropTypes.number,
    gratuityUK: PropTypes.number,
    gratuityCA: PropTypes.number,
    addOns: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
      isPackageAddon: PropTypes.bool,
      quantity: PropTypes.number,
      rate: PropTypes.number,
      tax: PropTypes.shape({
        tax: PropTypes.number,
      }),
    })),
  })),
};

export default BookingSummaryRightPanel;

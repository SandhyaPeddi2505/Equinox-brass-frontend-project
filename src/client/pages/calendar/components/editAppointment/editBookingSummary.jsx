import React, { useState, useEffect } from "react";
import { Box, Divider, Grid, Typography, Collapse, Menu, IconButton, MenuItem } from "@mui/material";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import InfoIcon from "@assets/images/svg/info-icon.svg";
import { Close, KeyboardArrowDown } from "@mui/icons-material";
import CalendarStyles from "@pages/calendar/calendarStyleConstants";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { CALCULATION_UNITS, REGEX } from "@config/app-config";
import { getPriceFormat, getGratuityType, getFullServiceName, calculateDiscount } from "@utils/appointment";
import EditGratuity from "./editGratuity";
import { getServicePackageNote } from "@utils/appointmentTabs";
import { GRATUITY } from "@config/app-config";
import { GRATUITY_PERCENTAGES } from "@config/app-config";
import { isEmpty } from "lodash";

export default function EditBookingSummary({
  selectedServiceData,
  serviceAddOns,
  setServiceAddOns,
  currencyCode,
  gratuityData,
  setGratuityDetails,
  discountData,
  isDiscount,
  setIsDiscount,
  selectedDiscount,
  setSelectedDiscount,
  initialDiscountValue
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const [isGratuityOpen, setIsGratuityOpen] = useState(false);
  const [customGratuityType, setCustomGratuityType] = useState(currencyCode);
  const [customGratuityValue, setCustomGratuityValue] = useState(
    gratuityData?.paymentType?.toLowerCase() === GRATUITY.DOLLAR
      ? gratuityData?.gratuityAmount
      : GRATUITY_PERCENTAGES.includes(Number(gratuityData?.percentage || 0))
      ? null
      : gratuityData?.percentage
  );
  const [gratuityType, setGratuityType] = useState(
    gratuityData?.paymentType?.toLowerCase() === GRATUITY.PERCENT
      ? GRATUITY.PERCENT
      : gratuityData?.paymentType?.toUpperCase() === GRATUITY.CASH
      ? GRATUITY.CASH
      : GRATUITY.DOLLAR
  );
  const [gratuityPercent, setGratuityPercent] = useState(
    gratuityData?.paymentType?.toLowerCase() === GRATUITY.PERCENT ? gratuityData?.percentage : 0
  );

  const [gratuityAmount, setGratuityAmount] = useState(gratuityData?.gratuityAmount || 0);
  const [subTotal, setSubTotal] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [totalTax, setTotalTax] = useState(0);

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleRemoveAddOn = (addOnItem) => {
    setServiceAddOns(serviceAddOns?.filter((item) => item.id !== addOnItem?.id));
  };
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
  const calculateSubTotal = () => {
    const serviceAddOnsTotal = serviceAddOns?.reduce((sum, x) => sum + Number(x?.isPackageAddon ? 0 : x?.rate), 0);
    const total = (selectedServiceData?.isServicePackage ? 0 : selectedServiceData?.rate) + serviceAddOnsTotal;
    setSubTotal(total);
    return total;
  };

  const calculateGrandTotal = () => {
    const addOnsTax = serviceAddOns?.reduce(
      (sum, x) => sum + Number(x?.isPackageAddon ? 0 : (x?.rate / 100) * Number(x?.taxPercentage || 0)),
      0
    );
    const serviceTax = selectedServiceData?.isServicePackage
      ? 0
      : Number((selectedServiceData?.rate / 100) * Number(selectedServiceData?.taxPercentage || 0));
    setTotalTax(addOnsTax + serviceTax);
    setGrandTotal(addOnsTax + serviceTax + subTotal + Number(gratuityAmount));
  };

  useEffect(() => {
    calculateSubTotal();
    calculateGrandTotal();
  }, [serviceAddOns, selectedServiceData, subTotal, gratuityAmount]);
  // calculating gratuity
  useEffect(() => {
    if (gratuityType === GRATUITY.CASH) {
      setGratuityAmount(0);
    } else if (subTotal > 0 && gratuityType === GRATUITY.PERCENT && gratuityPercent) {
      setGratuityAmount(getPriceFormat(subTotal * (Number(gratuityPercent) / 100)));
    } else if (gratuityType === GRATUITY.DOLLAR && customGratuityValue) {
      setGratuityAmount(getPriceFormat(Number(customGratuityValue)));
    } else {
      setGratuityAmount(0);
    }
  }, [gratuityPercent, gratuityType, customGratuityValue, subTotal]);

  useEffect(() => {
    setGratuityDetails(getGratuityType(gratuityType, gratuityPercent, customGratuityValue, gratuityAmount));
  }, [gratuityType, gratuityPercent, gratuityAmount, customGratuityValue, subTotal]);

  const packageAddons =
    serviceAddOns?.length > 0 && serviceAddOns?.reduce((sum, x) => sum + (x?.isPackageAddon ? 1 : 0), 0);
  const hasDirectServices =
    !selectedServiceData?.isServicePackage ||
    (serviceAddOns?.length > 0 && serviceAddOns?.reduce((sum, x) => sum + (!x?.isPackageAddon ? 1 : 0), 0) > 0);

  const packageNote = getServicePackageNote(
    selectedServiceData?.isServicePackage ? 1 : 0,
    packageAddons,
    hasDirectServices,
    language
  );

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
  const discountAmount = calculateDiscount(isDiscount, subTotal, null)?.discountedAmount;
  const afterDiscount = getPriceFormat(subTotal) - discountAmount?.toFixed(2);
  const taxOnDiscount = calculateDiscount(selectedServiceData?.taxPercentage, afterDiscount, null)?.discountedAmount?.toFixed(2)
  const grandTotalBeforeDiscount =  getPriceFormat(grandTotal);
  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item lg={8} sx={CalendarStyles().editBookingGreyText}>
          {locales[language].NAME}
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingInfoText}>
          {`${locales[language].TAX}(${CALCULATION_UNITS.PERCENT})`}
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingInfoText}>
          {locales[language].RATE}
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}></Grid>
        <Grid item lg={8}>
          <Box sx={{ display: "flex" }}>
            <Typography sx={CalendarStyles().editBookingBoldText}>
              {getFullServiceName({
                ...selectedServiceData,
                name: selectedServiceData?.displayName,
                parentServiceName: selectedServiceData?.parentServiceName
              })}
            </Typography>
            {selectedServiceData?.isServicePackage && (
              <img style={CalendarStyles().servicePackageIcon} src={ServicePackagesIcon} />
            )}{" "}
          </Box>
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
          {selectedServiceData?.isServicePackage ? 0 : selectedServiceData?.taxPercentage}
          {CALCULATION_UNITS.PERCENT}
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
          {currencyCode}
          {selectedServiceData?.isServicePackage ? 0 : selectedServiceData?.rate}
        </Grid>
        {serviceAddOns &&
          serviceAddOns?.length > 0 &&
          serviceAddOns?.map((item) => {
            return (
              <>
                <Grid item lg={8} sx={CalendarStyles().editBookingGreyText}>
                  {item?.displayName}
                  {item?.isPackageAddon && (
                    <img style={CalendarStyles().servicePackageIcon} src={ServicePackagesIcon} />
                  )}
                </Grid>
                <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
                  {(!item?.isPackageAddon && item?.taxPercentage) || 0}
                  {CALCULATION_UNITS.PERCENT}
                </Grid>
                <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
                  {currencyCode}
                  {(!item?.isPackageAddon && item?.rate) || 0}
                </Grid>
                <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}>
                  <Close sx={{ cursor: "pointer" }} onClick={() => handleRemoveAddOn(item)} />
                </Grid>
              </>
            );
          })}

        <Grid item lg={12}>
          {packageNote && (
            <Box sx={{ display: "flex" }}>
              <img style={{ marginRight: "12px" }} src={InfoIcon} />
              <Typography sx={CalendarStyles().editBookingInfoLine}>
                {selectedServiceData?.isServicePackage ? 1 : ""} {packageNote || " "}
              </Typography>
            </Box>
          )}
        </Grid>
        <Grid item lg={12}>
          <Grid item lg={12}>
            <Divider></Divider>
          </Grid>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingDataLabel}>
          {locales[language].SUB_TOTAL}
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingDigitStyle}>
          {currencyCode}
          {getPriceFormat(subTotal)}
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}></Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingDataLabel}>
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
                    Add discount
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
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingDigitStyle}>
          {!isEmpty(selectedDiscount) && (
            <>
              <Box sx={{ display: "flex", justifyContent: "end" }}>
                <Typography variant="caption" sx={AppointmentStyles().subTotalTaxText}>
                  {/* discounted percent here */}
                  {discountAmount > 0 ? `- (${discountAmount?.toFixed(2)})` : 0}
                </Typography>
                <Close
                  sx={AppointmentStyles().rateCloseButton}
                  onClick={() => {
                    setSelectedDiscount(initialDiscountValue || null);
                    setIsDiscount(initialDiscountValue?.discountAmount || 0);
                    // initial discount here if coming from api
                  }}
                />
              </Box>
            </>
          )}
        </Grid>
        <Grid item lg={12}>
          <Grid item lg={12}>
            <Divider></Divider>
          </Grid>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingDataLabel}>
          {locales[language].TAX}
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingDigitStyle}>
          {currencyCode}
          {isDiscount > 0 ? calculateDiscount(selectedServiceData?.taxPercentage, afterDiscount, null)?.discountedAmount?.toFixed(2) : getPriceFormat(totalTax)}
          {/* {getPriceFormat(totalTax)} */}
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}></Grid>
        <Grid item lg={12}>
          <Divider></Divider>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingBoldText}>
          {locales[language].GRATUITY}
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingInfoText}>
          <Typography sx={CalendarStyles().paymentValue}>
            {GRATUITY_PERCENTAGES.includes(gratuityPercent) || gratuityType === GRATUITY.PERCENT
              ? `(${gratuityPercent}%)`
              : ""}{" "}
            {currencyCode}
            {getPriceFormat(gratuityAmount)}
          </Typography>
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}>
          <KeyboardArrowDown onClick={() => setIsGratuityOpen(!isGratuityOpen)} />
        </Grid>
        <Grid item lg={12}>
          <Collapse in={isGratuityOpen} timeout="auto" unmountOnExit>
            <EditGratuity
              gratuityPercent={gratuityPercent}
              setGratuityType={setGratuityType}
              setGratuityPercent={setGratuityPercent}
              setCustomGratuityType={setCustomGratuityType}
              gratuityType={gratuityType}
              currencyCode={currencyCode}
              handleCustomGratuityChange={handleCustomGratuityChange}
              customGratuityValue={customGratuityValue}
              gratuityAmount={gratuityAmount}
              setCustomGratuityValue={setCustomGratuityValue}
            />
          </Collapse>
        </Grid>
        <Grid item lg={12}>
          <Divider></Divider>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingBoldText}>
          {locales[language].GRAND_TOTAL}
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingGrandTotalValue}>
          {currencyCode}
          {isDiscount > 0 ? (parseFloat(afterDiscount) + (parseFloat(taxOnDiscount) + parseFloat(getPriceFormat(gratuityAmount))))?.toFixed(2) : Number(grandTotalBeforeDiscount)?.toFixed(2)}
          {/* {getPriceFormat(grandTotal)} */}
        </Grid>
        {/* Discounted prices to show */}
        {/* {isDiscount > 0 && (
          <>
            <Grid item lg={8} sx={CalendarStyles().editBookingBoldText}>
              Discounted Amount
            </Grid>
            <Grid item lg={3} sx={CalendarStyles().editBookingGrandTotalValue}>
              {currencyCode}
              {discountAmount?.toFixed(2)}
            </Grid>
            <Grid item lg={8} sx={CalendarStyles().editBookingBoldText}>
              Net Payable
            </Grid>
            <Grid item lg={3} sx={CalendarStyles().editBookingGrandTotalValue}>
              {currencyCode}
              {(getPriceFormat(grandTotal) - discountAmount?.toFixed(2))?.toFixed(2)}
            </Grid>
          </>
        )} */}
        <Grid item lg={1}></Grid>
      </Grid>
    </Box>
  );
}

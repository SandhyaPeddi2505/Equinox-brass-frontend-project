import React, { useState, useEffect } from "react";
import { Box, Divider, Grid, Typography, Collapse } from "@mui/material";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import InfoIcon from "@assets/images/svg/info-icon.svg";
import { Close, KeyboardArrowDown } from "@mui/icons-material";
import CalendarStyles from "@pages/calendar/calendarStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { CALCULATION_UNITS, GRATUITY, REGEX } from "@config/app-config";
import { getPriceFormat, getGratuityType } from "@utils/appointment";
import EditGratuity from "./editGratuity";
import { getFullServiceName } from "../../../../utils/appointment";

export default function EditBookingSummary({
  selectedServiceData,
  serviceAddOns,
  setServiceAddOns,
  currencyCode,
  gratuityData,
  setGratuityDetails
}) {
  const [isGratuityOpen, setIsGratuityOpen] = useState(false);
  const [customGratuityType, setCustomGratuityType] = useState(currencyCode);
  const [customGratuityValue, setCustomGratuityValue] = useState("");
  const [gratuityAmount, setGratuityAmount] = useState(gratuityData?.gratuityAmount || 0);
  const [subTotal, setSubTotal] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [totalTax, setTotalTax] = useState(0);
  const [gratuity, setGratuity] = useState(
    gratuityData?.paymentType?.toLowerCase() === GRATUITY.PERCENT
      ? gratuityData?.percentage
      : (gratuityData?.paymentType?.toUpperCase() === GRATUITY.CASH ? GRATUITY.CASH : GRATUITY.DOLLAR) || 15
  );
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleRemoveAddOn = (addOnItem) => {
    setServiceAddOns(serviceAddOns?.filter((item) => item.id !== addOnItem?.id));
  };

  const handleCustomGratuityChange = (event) => {
    const inputValue = event.target.value;
    // Validate the input using a regular expression
    const isValidInput = REGEX.CUSTOM_GRATUITY.test(inputValue);
    if (isValidInput && inputValue) {
      setCustomGratuityValue(inputValue);
    }
  };

  const calculateSubTotal = () => {
    const serviceAddOnsTotal = serviceAddOns?.reduce((sum, x) => sum + Number(x?.isPackageAddon ? 0 : x?.rate), 0);
    const total = selectedServiceData && selectedServiceData?.rate + serviceAddOnsTotal;
    setSubTotal(total);
  };

  const calculateGrandTotal = () => {
    const addOnsTax = serviceAddOns?.reduce(
      (sum, x) => sum + Number(x?.isPackageAddon ? 0 : (x?.rate / 100) * Number(x?.taxPercentage || 0)),
      0
    );
    const serviceTax =
      selectedServiceData &&
      Number((selectedServiceData?.rate / 100) * Number(selectedServiceData?.taxPercentage || 0));
    setTotalTax(addOnsTax + serviceTax);
    setGrandTotal(addOnsTax + serviceTax + subTotal + Number(gratuityAmount));
  };

  useEffect(() => {
    calculateSubTotal(selectedServiceData, serviceAddOns);
    calculateGrandTotal();
  }, [serviceAddOns, selectedServiceData, subTotal, gratuityAmount]);

  useEffect(() => {
    if (gratuity && ![GRATUITY.CUSTOM].includes(gratuity)) {
      if (GRATUITY.CASH === gratuity) {
        setGratuityAmount(0);
      } else {
        setGratuityAmount(
          typeof gratuity === "string" && gratuity?.toLowerCase() === GRATUITY.DOLLAR
            ? getPriceFormat(gratuityData?.gratuityAmount)
            : getPriceFormat(subTotal * (Number(gratuity) / 100))
        );
      }
      setCustomGratuityValue("");
    } else if (gratuity === GRATUITY.CUSTOM) {
      setGratuityAmount(0);
      if (customGratuityValue && customGratuityType === GRATUITY.CUSTOM_PERCENTAGE) {
        setGratuityAmount(getPriceFormat(subTotal * (Number(customGratuityValue) / 100)));
      } else if (customGratuityValue) {
        setGratuityAmount(getPriceFormat(Number(customGratuityValue)));
      }
    }
    setGratuityDetails(getGratuityType(gratuity, customGratuityValue, customGratuityType, gratuityAmount));
  }, [gratuity, customGratuityType, customGratuityValue, subTotal]);

  const hasServicePackages =
    selectedServiceData?.isServicePackage || serviceAddOns?.filter((e) => e.isPackageAddon)?.length > 0;
  const hasDirectServices =
    !selectedServiceData?.isServicePackage || serviceAddOns?.filter((e) => !e.isPackageAddon)?.length > 0;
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
                parentServiceName: selectedServiceData?.masterServiceName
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
                </Grid>
                <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
                  {item?.taxPercentage || 0}
                  {CALCULATION_UNITS.PERCENT}
                </Grid>
                <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
                  {currencyCode}
                  {item?.rate || 0}
                </Grid>
                <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}>
                  <Close onClick={() => handleRemoveAddOn(item)} />
                </Grid>
              </>
            );
          })}

        {hasServicePackages && (
          <Grid item lg={12}>
            <Box sx={{ display: "flex" }}>
              <img style={{ marginRight: "12px" }} src={InfoIcon} />
              <Typography sx={CalendarStyles().editBookingInfoLine}>
                {`${selectedServiceData?.isServicePackage ? 1 : 0}
                ${locales[language].SERVICE} 
                ${locales[language].AND}
                ${serviceAddOns?.length > 0 && serviceAddOns?.reduce((sum, x) => sum + (x?.isPackageAddon ? 1 : 0), 0)}
                ${locales[language].ADD_ONS} are selected from package 
                ${hasDirectServices ? `others from regular` : " "}
                 thus payment will be carried out for regular only.`}
              </Typography>
            </Box>
          </Grid>
        )}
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
          {getPriceFormat(totalTax)}
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}></Grid>
        <Grid item lg={12}>
          <Divider></Divider>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingBoldText}>
          Gratuity
        </Grid>
        <Grid item lg={3.0} sx={CalendarStyles().editBookingInfoText}>
          {/* {`(${gratuity} ${customGratuityType})`}
           */}
          {gratuity && (
            // <Typography sx={CalendarStyles().paymentValue}>
            //   {[GRATUITY.CASH, GRATUITY.CUSTOM].includes(gratuity)
            //     ? (customGratuityType === currencyCode && " ") ||
            //       `(${customGratuityValue}${GRATUITY.CUSTOM_PERCENTAGE})`
            //     : `(${
            //         gratuity === "dollar"
            //           ? getPriceFormat(getPercentage(gratuityAmount, subTotal))
            //           : getPriceFormat(gratuity)
            //       }${GRATUITY.CUSTOM_PERCENTAGE})`}{" "}
            //   {currencyCode}
            //   {getPriceFormat(gratuityAmount)}
            // </Typography>
            <Typography sx={CalendarStyles().paymentValue}>
              {[GRATUITY.CASH, GRATUITY.CUSTOM].includes(gratuity)
                ? (customGratuityType === currencyCode && " ") ||
                  `(${customGratuityValue}${GRATUITY.CUSTOM_PERCENTAGE})`
                : getPriceFormat(gratuity) > 0
                ? `(${getPriceFormat(gratuity)}${GRATUITY.CUSTOM_PERCENTAGE})`
                : ""}{" "}
              {currencyCode}
              {getPriceFormat(gratuityAmount)}
            </Typography>
          )}
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}>
          <KeyboardArrowDown onClick={() => setIsGratuityOpen(!isGratuityOpen)} />
        </Grid>
        <Grid item lg={12}>
          <Collapse in={isGratuityOpen} timeout="auto" unmountOnExit>
            <EditGratuity
              setCustomGratuityType={setCustomGratuityType}
              setGratuity={setGratuity}
              gratuity={gratuity}
              currencyCode={currencyCode}
              handleCustomGratuityChange={handleCustomGratuityChange}
              customGratuityValue={customGratuityValue}
              gratuityAmount={gratuityAmount}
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
          {getPriceFormat(grandTotal)}
        </Grid>
        <Grid item lg={1}></Grid>
      </Grid>
    </Box>
  );
}

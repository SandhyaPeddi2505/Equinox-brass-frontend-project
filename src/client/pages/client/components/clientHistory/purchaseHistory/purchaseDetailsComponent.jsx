import { Divider } from "@mui/material";
import { CLIENT_HISTORY, DATE_CONFIG, TIME_FORMAT, CALCULATION_UNITS } from "@config/app-config";

import Box from "@mui/material/Box";
import ClientStyles from "../../../ClientStyleConstants";
import Grid from "@mui/material/Grid";
import React from "react";
import Typography from "@mui/material/Typography";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import { calculateNetPrice } from "@utils/client";
import { getCurrencyByCountryCode } from "@utils/common.js";

const PurchaseDetailsComponent = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { mainData } = props;

  const countryCurrancy = getCurrencyByCountryCode(mainData?.paymentDetails?.countryCode || "US");

  const typeDetail = (mainData) => {
    if (mainData?.type?.toUpperCase() === CLIENT_HISTORY.PRODUCT?.toUpperCase()) {
      return (
        <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
          <Box sx={{ ml: 3 }}>
            <Grid container>
              <Grid item lg={7} md={7} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].INVOICE_ID}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.product?.invoiceId}</Typography>
                  </Grid>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PURCHASED_ON}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.product?.purchasedOn}</Typography>
                  </Grid>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].SKU}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.product?.sku}</Typography>
                  </Grid>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].LOCATION_ADDRESS}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.product?.address}</Typography>
                  </Grid>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PAYMENT}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.product?.payment}</Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item lg={5} md={5} sx={{ paddingLeft: "36px", paddingRight: "36px" }}>
                <Grid item lg={12} md={12} sx={{ mt: 2, mb: 2 }}>
                  <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PAYMENT_DETAILS}</Typography>
                </Grid>
                <Grid container spacing={2}>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].PRODUCTS}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].QUANTITY}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>
                      {locales[language].UNIT_PRICE}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].NET_PRICE}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>{mainData?.paymentDetails?.products}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>{mainData?.paymentDetails?.quantity}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {CALCULATION_UNITS.DOLLAR}
                      {mainData?.paymentDetails?.unitPrice}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {CALCULATION_UNITS.DOLLAR}
                      {calculateNetPrice(mainData?.paymentDetails?.unitPrice, mainData?.paymentDetails?.quantity)}
                    </Typography>
                  </Grid>
                  <Grid item lg={9} md={9}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>
                      {locales[language].EXTRA_DISCOUNT}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {CALCULATION_UNITS.DOLLAR}
                      {mainData?.paymentDetails?.extraDiscount || 0}
                    </Typography>
                  </Grid>
                  <Grid item lg={9} md={9}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {CALCULATION_UNITS.DOLLAR}
                      {mainData?.paymentDetails?.tax}
                    </Typography>
                  </Grid>
                  <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
                    <Divider sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}></Divider>
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                      {locales[language].GRAND_TOTAL}
                    </Typography>
                  </Grid>
                  <Grid item lg={6} md={6} sx={{ textAlign: "end" }}>
                    <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                      {CALCULATION_UNITS.DOLLAR}
                      {mainData?.paymentDetails?.grandTotal}
                    </Typography>
                    {/* <Button sx={ClientStyles().reorderButton}>{locales[language].REORDER_BUTTON}</Button> */}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Box>
      );
    } else {
      return (
        <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
          <Box sx={{ ml: 3 }}>
            <Grid container>
              <Grid item lg={7} md={7} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].INVOICE_ID}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.invoiceId}</Typography>
                  </Grid>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PURCHASED_ON}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>
                      {moment(mainData?.date).format(DATE_CONFIG.DATE_FORMAT)} -
                      {moment(mainData?.date).format(TIME_FORMAT.TIME)}
                    </Typography>
                  </Grid>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].SKU}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.itemId}</Typography>
                  </Grid>
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].LOCATION_ADDRESS}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.location}</Typography>
                  </Grid>
                  {/* <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PAYMENT}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.service?.payment}</Typography>
                  </Grid> */}
                </Grid>
              </Grid>
              <Grid item lg={5} md={5} sx={{ paddingLeft: "36px", paddingRight: "36px" }}>
                <Grid item lg={12} md={12} sx={{ mt: 2, mb: 2 }}>
                  <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PAYMENT_DETAILS}</Typography>
                </Grid>
                <Grid container spacing={2}>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].PRODUCTS}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].QUANTITY}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>
                      {locales[language].UNIT_PRICE}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].NET_PRICE}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>{mainData?.items}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>{mainData?.paymentDetails?.quantity}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {countryCurrancy}
                      {mainData?.paymentDetails?.unitPrice}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {countryCurrancy}
                      {calculateNetPrice(mainData?.paymentDetails?.unitPrice, mainData?.paymentDetails?.quantity)}
                    </Typography>
                  </Grid>
                  <Grid item lg={9} md={9}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>
                      {locales[language].EXTRA_DISCOUNT}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {countryCurrancy} 
                      {mainData?.paymentDetails?.extraDiscount || 0}
                    </Typography>
                  </Grid>
                  <Grid item lg={9} md={9}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {`${countryCurrancy}${mainData?.paymentDetails?.tax}`}
                    </Typography>
                  </Grid>
                  <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
                    <Divider sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}></Divider>
                  </Grid>
                  <Grid item lg={6} md={6}>
                    <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                      {locales[language].GRAND_TOTAL}
                    </Typography>
                  </Grid>
                  <Grid item lg={6} md={6} sx={{ textAlign: "end" }}>
                    <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                      {`${countryCurrancy}${mainData?.paymentDetails?.grandTotal}`}
                    </Typography>
                    {/* <Button sx={ClientStyles().reorderButton}>{locales[language].REORDER_BUTTON}</Button> */}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Box>
      );
    }
  };

  return typeDetail(mainData);
};

export default PurchaseDetailsComponent;

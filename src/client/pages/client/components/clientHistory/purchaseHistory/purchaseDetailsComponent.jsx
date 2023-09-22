import { Button, Divider } from "@mui/material";
import { CLIENT_HISTORY, DATE_CONFIG, TIME_FORMAT } from "@config/app-config";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import ClientStyles from "../../../ClientStyleConstants";
import Grid from "@mui/material/Grid";
import React from "react";
import Typography from "@mui/material/Typography";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import { getCurrencyByCountryCode } from "@utils/common.js";

const PurchaseDetailsComponent = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { mainData } = props;

  const countryCurrancy = getCurrencyByCountryCode(mainData?.paymentDetails?.countryCode || "US");

  const typeDetail = (mainData) => {
    if (mainData.type === CLIENT_HISTORY.SERVICE_PACKAGES) {
      return (
        <>
          <Box sx={{ backgroundColor: "#F5F9FF", minWidth: "1000" }}>
            <Box sx={{ ml: 3 }}>
              <Grid container spacing={2}>
                <Grid item lg={8} md={8} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
                  {mainData?.services?.map((data, index) => {
                    return (
                      <Box key={index}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                          <Typography sx={{ fontWeight: "700" }}>{data?.serviceName}</Typography>
                          {data?.availdFald === true ? (
                            <Chip label="SERVICE AVAILED" sx={ClientStyles().serviceAvailedChip}></Chip>
                          ) : data?.availdFald === false ? (
                            <Chip label="SERVICE BALANCE" sx={ClientStyles().serviceBalanceChip}></Chip>
                          ) : null}
                        </Box>
                        <Grid container spacing={2} sx={{ mt: 1 }}>
                          <Grid item lg={4} md={4}>
                            <Typography sx={ClientStyles().collapseTableBody}>{locales[language].ADD_ONS}</Typography>
                            <Typography sx={ClientStyles().collapseTableBodyData}>{data?.addOns}</Typography>
                          </Grid>
                          <Grid item lg={4} md={4}>
                            <Typography sx={ClientStyles().collapseTableBody}>
                              {locales[language].ADD_ON_DURATION}
                            </Typography>
                            <Typography sx={ClientStyles().collapseTableBodyData}>{data?.duration}</Typography>
                          </Grid>
                          <Grid item lg={4} md={4}>
                            <Typography sx={ClientStyles().collapseTableBody}>
                              {locales[language].TOTAL_DURATION}
                            </Typography>
                            <Typography sx={ClientStyles().collapseTableBodyData}>{data?.totalDuration}</Typography>
                          </Grid>
                        </Grid>
                        <Divider
                          sx={{
                            visibility: mainData.services.length - 1 === index ? "hidden" : "visible",
                            mt: 2,
                            mb: 2,
                            mr: 3
                          }}
                        ></Divider>
                      </Box>
                    );
                  })}
                </Grid>
                <Grid item lg={4} md={4} sx={{ paddingLeft: "36px" }}>
                  {mainData?.services.map((data, index) => {
                    return index === 0 ? (
                      <>
                        <Grid item lg={12} md={12} sx={{ paddingLeft: "36px", mt: 2, mb: 2 }}>
                          <Typography sx={ClientStyles().collapseTableBody}>
                            {locales[language].PAYMENT_DETAILS}
                          </Typography>
                        </Grid>
                        <Grid container spacing={2} sx={{ paddingLeft: "36px", paddingRight: "36px" }}>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseBold}>
                              {mainData?.paymentDetails?.servicePackageName}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                            <Typography sx={ClientStyles().tableBody}>{mainData?.paymentDetails?.price}</Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseText}>
                              {locales[language].EXTRA_DISCOUNT}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                            <Typography sx={ClientStyles().tableBody}>
                              {mainData?.paymentDetails?.extraDiscount || 0}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseText}>
                              {locales[language].GRATUITY}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                            <Typography sx={ClientStyles().tableBody}>{mainData?.paymentDetails?.gratuity}</Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseText}>
                              {locales[language].TAX}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                            <Typography sx={ClientStyles().tableBody}>{mainData?.paymentDetails?.tax}</Typography>
                          </Grid>
                          <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
                            <Divider sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}></Divider>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                              {locales[language].GRAND_TOTAL}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                              {mainData?.paymentDetails?.grandTotal}
                            </Typography>
                          </Grid>
                        </Grid>
                      </>
                    ) : (
                      ""
                    );
                  })}
                </Grid>
              </Grid>
            </Box>
          </Box>
        </>
      );
    } else if (mainData.type === CLIENT_HISTORY.PRODUCT) {
      return (
        <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
          <Box sx={{ ml: 3 }}>
            <Grid container>
              <Grid item lg={8} md={8} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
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
              <Grid item lg={4} md={4} sx={{ paddingLeft: "36px", paddingRight: "36px" }}>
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
                    <Typography sx={ClientStyles().tableBody}>${mainData?.paymentDetails?.unitPrice}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>${mainData?.paymentDetails?.netPrice}</Typography>
                  </Grid>
                  <Grid item lg={9} md={9}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>
                      {locales[language].EXTRA_DISCOUNT}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      ${mainData?.paymentDetails?.extraDiscount || 0}
                    </Typography>
                  </Grid>
                  <Grid item lg={9} md={9}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>${mainData?.paymentDetails?.tax}</Typography>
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
                      ${mainData?.paymentDetails?.grandTotal}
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
              <Grid item lg={8} md={8} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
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
                  <Grid item lg={4} md={4}>
                    <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PAYMENT}</Typography>
                    <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.service?.payment}</Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item lg={4} md={4} sx={{ paddingLeft: "36px", paddingRight: "36px" }}>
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
                      {`${countryCurrancy}${mainData?.paymentDetails?.unitPrice}`}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {`${countryCurrancy}${mainData?.paymentDetails?.netPrice}`}
                    </Typography>
                  </Grid>
                  <Grid item lg={9} md={9}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>
                      {locales[language].EXTRA_DISCOUNT}
                    </Typography>
                  </Grid>
                  <Grid item lg={3} md={3}>
                    <Typography sx={ClientStyles().tableBody}>
                      {`${countryCurrancy}${mainData?.paymentDetails?.extraDiscount || 0}`}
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

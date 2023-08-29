import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import ClientStyles from "../ClientStyleConstants";
import { Divider } from "@mui/material";
import Grid from "@mui/material/Grid";
import React from "react";
import Typography from "@mui/material/Typography";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { TIME_UNITS, CALCULATION_UNITS } from "@config/app-config";
import { getCurrencyByCountryCode } from "@utils/common";

const DataDetailsComponent = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { servicepackage } = props;
  return (
    <>
      <Box sx={{ backgroundColor: "#F5F9FF", minWidth: "1000" }}>
        <Box sx={{ ml: 3 }}>
          <Grid container spacing={2}>
            <Grid item lg={8} md={8} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
              {servicepackage.services.map((data, index) => {
                return (
                  // eslint-disable-next-line react/jsx-key
                  <Box>
                    <Box sx={ClientStyles().servicePackagesBox}>
                      <Typography sx={ClientStyles().collapseTableTitle}>{data.serviceName}</Typography>
                      <Chip
                        label={locales[language].SERVICE_BALANCE}
                        sx={
                          data.isServiceAvailed === true
                            ? ClientStyles().serviceBalanceChip
                            : ClientStyles().serviceAvailedChip
                        }
                      ></Chip>
                    </Box>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>{locales[language].ADD_ONS}</Typography>
                        {data?.addOns?.map((data) => {
                          return (
                            <Typography sx={ClientStyles().collapseTableBodyData}>
                              {data?.addOnEventTypeName}
                            </Typography>
                          );
                        })}
                      </Grid>
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>
                          {locales[language].ADD_ON_DURATION}
                        </Typography>
                        <Typography sx={ClientStyles().collapseTableBodyData}>
                          {data?.duration === null ? 0 : data?.duration} {TIME_UNITS.M}
                        </Typography>
                      </Grid>
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>
                          {locales[language].TOTAL_DURATION}
                        </Typography>
                        <Typography sx={ClientStyles().collapseTableBodyData}>
                          {data?.totalDuration === null ? 0 : data?.totalDuration} {TIME_UNITS.M}
                        </Typography>
                      </Grid>
                    </Grid>
                    <Divider
                      sx={{
                        visibility: servicepackage.services.length - 1 === index ? "hidden" : "visible",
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
              {servicepackage?.services?.length &&
                servicepackage?.services?.map((data, index) => {
                  return index === 0 ? (
                    <>
                      <Box sx={ClientStyles().servicePackagePaymentInfo}>
                        <Grid
                          container
                          spacing={2}
                          sx={{ paddingLeft: "36px", mt: 2, maxHeight: "100vh", overflow: "scroll" }}
                        >
                          <Grid item lg={12} md={12} sx={{ paddingLeft: "36px" }}>
                            <Typography sx={ClientStyles().collapseTableBody}>
                              {locales[language].PAYMENT_DETAILS}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseBold}>
                              {locales[language].MASTER_THERAPIST_110MIN_PACKAGE_OF}{" "}
                              {servicepackage?.paymentDetails?.numberOfPackages}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().tableBody}>
                              {getCurrencyByCountryCode(servicepackage?.countryCode)}
                              {servicepackage?.totalAmount}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseText}>
                              {locales[language].EXTRA_DISCOUNT}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().tableBody}>
                              {CALCULATION_UNITS.DOLLAR}
                              {servicepackage?.paymentDetails?.discount === null
                                ? 0
                                : servicepackage?.paymentDetails?.discount}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseText}>
                              {locales[language].GRATUITY}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().tableBody}>
                              {CALCULATION_UNITS.DOLLAR}
                              {servicepackage?.paymentDetails?.gratuity === null
                                ? 0
                                : servicepackage?.paymentDetails?.gratuity}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseText}>
                              {locales[language].TAX}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().tableBody}>
                              {CALCULATION_UNITS.DOLLAR}
                              {servicepackage?.paymentDetails?.tax === null ? 0 : servicepackage?.paymentDetails?.tax}
                            </Typography>
                          </Grid>
                        </Grid>
                        <Grid container spacing={2} sx={ClientStyles().grandTotalGrid}>
                          <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
                            <Divider sx={{ borderRight: "1px solid", borderColor: "#0000001e", mr: 2 }}></Divider>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                              {locales[language].GRAND_TOTAL}
                            </Typography>
                          </Grid>
                          <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                            <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                              {getCurrencyByCountryCode(servicepackage?.countryCode)}
                              {servicepackage?.paymentDetails?.grandTotal}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>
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
};

export default DataDetailsComponent;

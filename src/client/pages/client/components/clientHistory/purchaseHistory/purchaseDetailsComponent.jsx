import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import ServiceStyles from "@pages/client/ClientStyleConstants.js";
import { Divider } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ClientStyles from "../../../ClientStyleConstants";

const PurchaseDetailsComponent = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { mainData } = props;

  const typeDetail = (mainData) => {
    if (mainData.type === "servicePackage") {
      return mainData?.services?.map((data, index) => {
        return (
          // eslint-disable-next-line react/jsx-key
          <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
            <Box sx={{ ml: 3 }}>
              <Grid container>
                <Grid item lg={8}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={{ fontWeight: "700" }}>{data.serviceName}</Typography>
                    {data.availdFald === true ? (
                      <Chip label="SERVICE AVAILED" sx={ClientStyles().serviceAvailedChip}></Chip>
                    ) : data.availdFald === false ? (
                      <Chip label="SERVICE BALANCE" sx={ClientStyles().serviceBalanceChip}></Chip>
                    ) : null}
                  </Box>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].ADD_ONS}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.addOns}</Typography>
                    </Grid>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].ADD_ON_DURATION}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.duration}</Typography>
                    </Grid>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].TOTAL_DURATION}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.totalDuration}</Typography>
                    </Grid>
                  </Grid>
                  <Divider sx={{ mt: 4, mb: 4 }}></Divider>
                </Grid>
                {index == 0 ? (
                  <Grid item lg={4}>
                    <Grid item lg={12} sx={{ color: "#737485", fontWeight: "500", mt: 2, mb: 2 }}>
                      <Typography>{locales[language].PAYMENT_DETAILS}</Typography>
                    </Grid>
                    <Grid container spacing={2}>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableHead}>
                          {mainData.paymentDetails.servicePackageName}
                        </Typography>
                        {/* <Typography sx={ServiceStyles().tableHead}>{mainData.paymentDetails.price}</Typography> */}
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.price}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableHead}>{locales[language].EXTRA_DISCOUNT}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.extraDiscount}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={{ fontWeight: "500" }}>{locales[language].GRATUITY}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.gratuity}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={{ fontWeight: "500" }}>{locales[language].TAX}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.tax}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography variant="h6" sx={ServiceStyles().tableHead}>
                          {locales[language].GRAND_TOTAL}
                        </Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography variant="h6" sx={ServiceStyles().tableHead}>
                          ${mainData.paymentDetails.grandTotal}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}
              </Grid>
            </Box>
          </Box>
        );
      });
    } else if (mainData.type === "product") {
      return (
        <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
          <Box sx={{ ml: 3 }}>
            <Grid container>
              <Grid item lg={8}>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item lg={4}>
                    <Typography sx={ServiceStyles().tableBody}>{locales[language].INVOICE_ID}</Typography>
                    <Typography sx={{ fontWeight: "500" }}>{mainData.product.invoiceId}</Typography>
                  </Grid>
                  <Grid item lg={4}>
                    <Typography sx={ServiceStyles().tableBody}>{locales[language].PURCHASED_ON}</Typography>
                    <Typography sx={{ fontWeight: "500" }}>{mainData.product.purchasedOn}</Typography>
                  </Grid>
                  <Grid item lg={4}>
                    <Typography sx={ServiceStyles().tableBody}>{locales[language].SKU}</Typography>
                    <Typography sx={{ fontWeight: "500" }}>{mainData.product.sku}</Typography>
                  </Grid>
                  <Grid item lg={4}>
                    <Typography sx={ServiceStyles().tableBody}>{locales[language].LOCATION_ADDRESS}</Typography>
                    <Typography sx={{ fontWeight: "500" }}>{mainData.product.address}</Typography>
                  </Grid>
                  <Grid item lg={4}>
                    <Typography sx={ServiceStyles().tableBody}>{locales[language].PAYMENT}</Typography>
                    <Typography sx={{ fontWeight: "500" }}>{mainData.product.payment}</Typography>
                  </Grid>
                </Grid>
                <Divider sx={{ mt: 4, mb: 4 }}></Divider>
              </Grid>
              <Grid item lg={4}>
                <Grid item lg={12} sx={{ color: "#737485", fontWeight: "500", mt: 2, mb: 2 }}>
                  <Typography>{locales[language].PAYMENT_DETAILS}</Typography>
                </Grid>
                <Grid container spacing={2}>
                  <Grid item lg={6}>
                    <Typography sx={ServiceStyles().tableHead}>{locales[language].PRODUCTS}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={ServiceStyles().tableBody}>{mainData.paymentDetails.products}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={{ fontWeight: "500" }}>{locales[language].QUANTITY}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={ServiceStyles().tableBody}>{mainData.paymentDetails.quantity}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={{ fontWeight: "500" }}>{locales[language].UNIT_PRICE}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.unitPrice}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={{ fontWeight: "500" }}>{locales[language].NET_PRICE}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.netPrice}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={{ fontWeight: "500" }}>{locales[language].EXTRA_DISCOUNT}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.extraDiscount}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={{ fontWeight: "500" }}>{locales[language].TAX}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.tax}</Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography variant="h6" sx={ServiceStyles().tableHead}>
                      {locales[language].GRAND_TOTAL}
                    </Typography>
                  </Grid>
                  <Grid item lg={6}>
                    <Typography variant="h6" sx={ServiceStyles().tableHead}>
                      ${mainData.paymentDetails.grandTotal}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </Box>
      );
    } else {
      // This is for type as Service.
      return mainData?.service?.map((data, index) => {
        return (
          // eslint-disable-next-line react/jsx-key
          <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
            <Box sx={{ ml: 3 }}>
              <Grid container>
                <Grid item lg={8}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={{ fontWeight: "700" }}>{data.serviceName}</Typography>
                    {data.availdFald === true ? (
                      <Chip label="SERVICE AVAILED" sx={ClientStyles().serviceAvailedChip}></Chip>
                    ) : data.availdFald === false ? (
                      <Chip label="SERVICE BALANCE" sx={ClientStyles().serviceBalanceChip}></Chip>
                    ) : null}
                  </Box>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].ADD_ONS}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.addOns}</Typography>
                    </Grid>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].ADD_ON_DURATION}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.duration}</Typography>
                    </Grid>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].TOTAL_DURATION}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.totalDuration}</Typography>
                    </Grid>
                  </Grid>
                  <Divider sx={{ mt: 4, mb: 4 }}></Divider>
                </Grid>
                {index == 0 ? (
                  <Grid item lg={4}>
                    <Grid item lg={12} sx={{ color: "#737485", fontWeight: "500", mt: 2, mb: 2 }}>
                      <Typography>{locales[language].PAYMENT_DETAILS}</Typography>
                    </Grid>
                    <Grid container spacing={2}>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableHead}>{mainData.paymentDetails.serviceName}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.price}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableHead}>{locales[language].EXTRA_DISCOUNT}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.extraDiscount}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={{ fontWeight: "500" }}>{locales[language].GRATUITY}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.gratuity}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={{ fontWeight: "500" }}>{locales[language].TAX}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}>${mainData.paymentDetails.tax}</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography variant="h6" sx={ServiceStyles().tableHead}>
                          {locales[language].GRAND_TOTAL}
                        </Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography variant="h6" sx={ServiceStyles().tableHead}>
                          ${mainData.paymentDetails.grandTotal}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                ) : (
                  ""
                )}
              </Grid>
            </Box>
          </Box>
        );
      });
    }
  };

  return typeDetail(mainData);
};

export default PurchaseDetailsComponent;

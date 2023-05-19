import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import ServiceStyles from "@pages/client/ClientStyleConstants.js";
import { Divider } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const AppointmentDetailsComponent = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { mainData } = props;

  return (
    <>
      {mainData?.serviceDetails?.map((data, index) => {
        return (
          // eslint-disable-next-line react/jsx-key
          <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
            <Box sx={{ ml: 3 }}>
              <Grid container>
                <Grid item lg={8}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={{ fontWeight: "700" }}>{data.serviceName}</Typography>
                  </Box>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].TIME}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.time}</Typography>
                    </Grid>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].DURATION}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.duration}</Typography>
                    </Grid>
                    <Grid item lg={4}>
                      <Typography sx={ServiceStyles().tableBody}>{locales[language].PRACTITIONER}</Typography>
                      <Typography sx={{ fontWeight: "500" }}>{data.practitioner}</Typography>
                    </Grid>
                  </Grid>
                  <Divider sx={{ mt: 4, mb: 4 }}></Divider>
                </Grid>
                {index === 0 && (
                  <Grid item lg={4}>
                    <Grid item lg={12} sx={{ color: "#737485", fontWeight: "500", mt: 2, mb: 2 }}>
                      <Typography>{locales[language].PAYMENT_DETAILS}</Typography>
                    </Grid>
                    <Grid container spacing={2}>
                      <Grid item lg={6}>
                        <>
                          {mainData?.serviceDetails?.map((data, index) => {
                            return (
                              <Grid container spacing={2}>
                                <Grid item lg={6}>
                                  <Typography sx={ServiceStyles().tableHead}>{data.serviceName}</Typography>
                                </Grid>
                                <Grid item lg={6}>
                                  <Typography sx={ServiceStyles().tableBody}>{data.price}</Typography>
                                </Grid>
                              </Grid>
                            );
                          })}
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableHead}>{locales[language].EXTRA_DISCOUNT}</Typography>
                          </Grid>
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableBody}>
                              {mainData.paymentDetails.extraDiscount}
                            </Typography>
                          </Grid>
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableHead}>{locales[language].GRATUITY}</Typography>
                          </Grid>
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableBody}>{mainData.paymentDetails.gratuity}</Typography>
                          </Grid>
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableHead}>{locales[language].TAX}</Typography>
                          </Grid>
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableBody}>{mainData.paymentDetails.tax}</Typography>
                          </Grid>
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableHead}>{locales[language].GRAND_TOTAL}</Typography>
                          </Grid>
                          <Grid item lg={6}>
                            <Typography sx={ServiceStyles().tableBody}>{mainData.paymentDetails.grandTotal}</Typography>
                          </Grid>
                        </>
                      </Grid>
                    </Grid>
                  </Grid>
                )}
              </Grid>
            </Box>
          </Box>
        );
      })}
    </>
  );
};

export default AppointmentDetailsComponent;

import { Button, Divider } from "@mui/material";

import Box from "@mui/material/Box";
import ClientStyles from "../../../ClientStyleConstants";
import Grid from "@mui/material/Grid";
import React from "react";
import { TIME_FORMAT } from "@config/app-config";
import Typography from "@mui/material/Typography";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";

const AppointmentDetailsComponent = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { mainData, countryCurrancy } = props;
  return (
    <>
      <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
        <Box sx={{ ml: 3 }}>
          <Grid container spacing={2}>
            <Grid item lg={8} md={8} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
              {mainData?.serviceDetails?.map((data, index) => {
                return (
                  // eslint-disable-next-line react/jsx-key
                  <Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
                      <Typography sx={ClientStyles().collapseTableTitle}>{data?.serviceName}</Typography>
                    </Box>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>{locales[language].TIME}</Typography>
                        <Typography sx={ClientStyles().collapseTableBodyData}>
                          {moment(data?.startTime, TIME_FORMAT.TIME_PATTERN).format(TIME_FORMAT.TIME)} -
                          {moment(data?.endTime, TIME_FORMAT.TIME_PATTERN).format(TIME_FORMAT.TIME)}
                        </Typography>
                      </Grid>
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>{locales[language].DURATION}</Typography>
                        <Typography sx={ClientStyles().collapseTableBodyData}>{data?.duration} m</Typography>
                      </Grid>
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PRACTITIONER}</Typography>
                        <Typography sx={ClientStyles().collapseTableBodyData}>
                          {data?.firstName} {data?.lastName}
                        </Typography>
                      </Grid>
                    </Grid>
                    <Divider
                      sx={{
                        visibility: mainData.serviceDetails.length - 1 === index ? "hidden" : "visible",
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
              <Grid item lg={12} md={12} sx={{ paddingLeft: "36px", paddingRight: "36px", mt: 2, mb: 2 }}>
                <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PAYMENT_DETAILS}</Typography>
              </Grid>
              <Grid container spacing={2} sx={{ paddingLeft: "36px", paddingRight: "36px" }}>
                {mainData?.serviceDetails?.map((data, index) => {
                  return (
                    <>
                      <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                        <Typography sx={ClientStyles().collapseTablePurchaseBold}>{data?.serviceName}</Typography>
                      </Grid>
                      <Grid item lg={6} md={6} sx={{ textAlign: "end" }}>
                        <Typography sx={ClientStyles().tableBody}>{countryCurrancy} {data?.price}</Typography>
                      </Grid>
                    </>
                  );
                })}
                <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                  <Typography sx={ClientStyles().collapseTablePurchaseText}>
                    {locales[language].EXTRA_DISCOUNT}
                  </Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                  <Typography sx={ClientStyles().tableBody}>
                    {countryCurrancy} {mainData?.paymentDetails?.extraDiscount === null ? 0 : mainData?.paymentDetails?.extraDiscount}
                  </Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                  <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].GRATUITY}</Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                  <Typography sx={ClientStyles().tableBody}>
                    {countryCurrancy} {mainData?.paymentDetails?.gratuity === null ? 0 : mainData?.paymentDetails?.gratuity}
                  </Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                  <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
                </Grid>
                <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                  <Typography sx={ClientStyles().tableBody}>
                    {countryCurrancy} {mainData?.paymentDetails?.tax === null ? 0 : mainData?.paymentDetails?.tax}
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
                    {countryCurrancy} {mainData?.paymentDetails?.grandTotal}
                  </Typography>
                  <Button sx={ClientStyles().reorderButton}>{locales[language].REBOOK_BUTTON}</Button>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};

export default AppointmentDetailsComponent;

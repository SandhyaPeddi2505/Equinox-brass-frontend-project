import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";

import { Box, Button, Divider, Grid, Typography } from "@mui/material";
import ClientStyles from "../../../ClientStyleConstants";
import React from "react";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { renderCardIcon } from "@utils/client";

const AppointmentDetailsComponent = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { mainData, countryCurrancy, totalTax, totalAmount, handleRebook, discountOnSubTotal } = props;
  const cardOnFileData = useSelector((state) => state.clientDetails?.data?.data)?.cardOnFile || [];
  const getPaymentCard = (paySourceId) => {
    return cardOnFileData?.length > 0 && cardOnFileData.find((e) => e.paySourceId === paySourceId);
  };

  return (
    <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
      <Box sx={{ ml: 3 }}>
        <Grid container spacing={2}>
          <Grid item lg={8} md={8} sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}>
            {mainData?.serviceDetails?.map((data, index) => {
              const card = getPaymentCard(Number(mainData?.paySourceId));
              return (
                <Box key={data.serviceId}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
                    <Typography sx={ClientStyles().collapseTableTitle}>{data?.serviceName}</Typography>
                  </Box>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item lg={4} md={4}>
                      <Typography sx={ClientStyles().collapseTableBody}>{locales[language].TIME}</Typography>
                      <Typography sx={ClientStyles().collapseTableBodyData}>
                        {moment(data?.startTime, DATE_CONFIG.DATETIME_FORMAT).format(TIME_FORMAT.TIME)} -
                        {moment(data?.endTime, DATE_CONFIG.DATETIME_FORMAT).format(TIME_FORMAT.TIME)}
                      </Typography>
                      <Typography sx={ClientStyles().collapseTableBody}>{locales[language].ADDON}</Typography>

                      {!data?.addons?.length
                        ? "--"
                        : data?.addons.map((obj) => {
                            return (
                              <Typography key={obj.id} sx={ClientStyles().collapseTableBodyData}>
                                {" "}
                                {obj.name}{" "}
                              </Typography>
                            );
                          })}
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Typography sx={ClientStyles().collapseTableBody}>{locales[language].DURATION}</Typography>
                      <Typography sx={ClientStyles().collapseTableBodyData}>{data?.duration} Min</Typography>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PRACTITIONER}</Typography>
                      <Typography sx={ClientStyles().collapseTableBodyData}>
                        {data?.firstName} {data?.lastName}
                      </Typography>
                    </Grid>
                    <Grid item lg={4} md={4}>
                      <Typography sx={ClientStyles().collapseTableBody}>{locales[language].PAYMENT}</Typography>
                      {(card && (
                        <Typography sx={ClientStyles().collapseTableBodyData}>
                          {card?.cardType} - {card?.cardNumber?.slice(-4)}{" "}
                          {renderCardIcon(card?.cardType) ? (
                            <img src={renderCardIcon(card?.cardType)} style={ClientStyles().cardTypeImg} />
                          ) : (
                            <Box sx={{ marginTop: "12px" }}>
                              <CreditCardOutlinedIcon />
                            </Box>
                          )}{" "}
                        </Typography>
                      )) ||
                        "-"}
                    </Grid>
                    {mainData?.bookedBy && <Grid item lg={4} md={4}>
                      <Typography sx={ClientStyles().collapseTableBody}>{locales[language].BOOKED_BY}</Typography>
                      <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.bookedBy}</Typography>
                      </Grid>}
                    {!isEmpty(mainData?.cancelledReason) && (
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>{locales[language].CANCEL_REASON}</Typography>
                        <Typography sx={ClientStyles().collapseTableBodyData}>{mainData?.cancelledReason}</Typography>
                      </Grid>
                    )}
                    {!isEmpty(mainData?.cancellationRemarks) && (
                      <Grid item lg={4} md={4}>
                        <Typography sx={ClientStyles().collapseTableBody}>{locales[language].CANCEL_NOTE}</Typography>
                        <Typography sx={ClientStyles().collapseTableBodyData}>
                          {mainData?.cancellationRemarks}
                        </Typography>
                      </Grid>
                    )}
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
                      <Typography sx={ClientStyles().tableBody}>
                        {countryCurrancy} {data?.price}
                      </Typography>
                    </Grid>
                  </>
                );
              })}
              {mainData?.serviceDetails?.map((data, index) => {
                return data?.addons?.map((obj) => {
                  return (
                    <>
                      <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                        <Typography sx={ClientStyles().collapseTablePurchaseText}>{obj?.name}</Typography>
                      </Grid>
                      <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                        <Typography sx={ClientStyles().tableBody}>
                          {countryCurrancy} {obj.rate || 0}
                        </Typography>
                      </Grid>
                    </>
                  );
                });
              })}

              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={ClientStyles().collapseTablePurchaseText}>
                  {locales[language].EXTRA_DISCOUNT}
                </Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={ClientStyles().tableBody}>
                  {countryCurrancy} {mainData?.paymentDetails?.extraDiscount || 0}
                </Typography>
              </Grid>
              {discountOnSubTotal > 0 && (
                <>
                  <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                    <Typography sx={ClientStyles().collapseTablePurchaseText}>
                      {locales[language].DISCOUNT} ({mainData?.paymentDetails?.discounts?.name})
                    </Typography>
                  </Grid>
                  <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                    <Typography sx={ClientStyles().tableBody}>
                      {countryCurrancy} {discountOnSubTotal || 0}
                    </Typography>
                  </Grid>
                </>
              )}
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].GRATUITY}</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={ClientStyles().tableBody}>
                  {countryCurrancy} {mainData?.paymentDetails?.gratuity || 0}
                </Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0" }}>
                <Typography sx={ClientStyles().collapseTablePurchaseText}>{locales[language].TAX}</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ paddingLeft: "0", textAlign: "end" }}>
                <Typography sx={ClientStyles().tableBody}>
                  {countryCurrancy} {totalTax || 0}
                </Typography>
              </Grid>
              <Grid item lg={12} md={12} sx={{ paddingLeft: "0" }}>
                <Divider sx={{ borderRight: "1px solid", borderColor: "#0000001e" }}></Divider>
              </Grid>
              <Grid item lg={6} md={6}>
                <Typography sx={ClientStyles().collapseTablePurchaseTotal}>{locales[language].GRAND_TOTAL}</Typography>
              </Grid>
              <Grid item lg={6} md={6} sx={{ textAlign: "end" }}>
                <Typography sx={ClientStyles().collapseTablePurchaseTotal}>
                  {countryCurrancy} {totalAmount.toFixed(2)}
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
      <Box sx={{ mr: 3, paddingTop: "15px", display: "flex", justifyContent: "flex-end" }}>
        <Button sx={ClientStyles().reorderButton} onClick={() => handleRebook(mainData)}>
          {locales[language].REBOOK_BUTTON}
        </Button>
      </Box>
    </Box>
  );
};

export default AppointmentDetailsComponent;

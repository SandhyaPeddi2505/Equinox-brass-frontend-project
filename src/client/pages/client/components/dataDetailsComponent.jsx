import React from "react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import ServiceStyles from "../main/ClientStyleConstants";

const DataDetailsComponent = () => {
  return (
    <>
      <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
        <Box sx={{ ml: 3 }}>
          <Grid container>
            <Grid item lg={8}>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Invoice ID</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Purchased On</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>SKU</Typography>
                </Grid>

                <Grid item lg={4}>
                  <Typography sx={{ fontWeight: "500" }}>03TF1222023</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={{ fontWeight: "500" }}>03/02/2023</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={{ fontWeight: "500" }}>12LK878TJBZ</Typography>
                </Grid>

                <Grid item lg={8}>
                  <Typography sx={ServiceStyles().tableBody}>Location</Typography>
                </Grid>
                <Grid item lg={0}>
                  <Typography sx={ServiceStyles().tableBody}>Payment</Typography>
                </Grid>
                <Grid item lg={8}>
                  <Typography sx={{ fontWeight: "500" }}>2032 Richmond Avenue , Texas, 77098, United States</Typography>
                </Grid>
                <Grid item lg={0}>
                  <Typography sx={{ fontWeight: "500" }}>Visa-5444</Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid item lg={4}>
              <Grid item lg={12} sx={{ color: "#737485", fontWeight: "500", mt: 2, mb: 2 }}>
                <Typography>Payment Details</Typography>
              </Grid>
              <Grid container spacing={2}>
                <Grid item lg={3}>
                  <Typography sx={ServiceStyles().tableBody}>Product</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={ServiceStyles().tableBody}>Quantity</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={ServiceStyles().tableBody}> Unit Price</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={ServiceStyles().tableBody}>Net Price</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={ServiceStyles().tableHead}>The Gray</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={{ fontWeight: "500" }}>4</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={{ fontWeight: "500" }}> 50.00</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={{ fontWeight: "500" }}>200.00</Typography>
                </Grid>
                <Grid item lg={12}>
                  <Typography sx={ServiceStyles().tableBody}>Charcool Face Wash</Typography>
                </Grid>
                <Grid item lg={9}>
                  <Typography sx={{ fontWeight: "500" }}>Extra Discount</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={{ fontWeight: "500" }}>5.00</Typography>
                </Grid>
                <Grid item lg={9}>
                  <Typography sx={{ fontWeight: "500" }}>Tax</Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography sx={{ fontWeight: "500" }}>3.00</Typography>
                </Grid>

                <Grid item lg={9}>
                  <Typography variant="h6" sx={ServiceStyles().tableHead}>
                    Grand Total
                  </Typography>
                </Grid>
                <Grid item lg={3}>
                  <Typography variant="h6" sx={ServiceStyles().tableHead}>
                    189.00
                  </Typography>
                </Grid>
                <Grid item lg={8}></Grid>
                <Grid item lg={4}>
                  <Chip
                    label="Reorder"
                    sx={{
                      borderRadius: "4px",
                      border: 1,
                      backgroundColor: "blue",
                      color: "white",
                      borderWidth: "2px",
                      borderColor: "blue",
                      width: "100px",
                      mb: 4
                    }}
                  ></Chip>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};

export default DataDetailsComponent;

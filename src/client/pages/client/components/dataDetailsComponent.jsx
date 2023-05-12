import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import ServiceStyles from "../ClientStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Divider } from "@mui/material";

const DataDetailsComponent = () => {
  return (
    <>
      <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
        <Box sx={{ ml: 3 }}>
          <Grid container>
            <Grid item lg={8}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontWeight: "700" }}>Refresh</Typography>
                <Chip label="SERVICE BALANCE" sx={ServiceStyles().serviceBalanceChip}></Chip>
              </Box>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add - Ons</Typography>
                  <Typography sx={{ fontWeight: "500" }}>03TF1222023</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add -On Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>25 m</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Total Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>50 m</Typography>
                </Grid>
              </Grid>
              <Divider sx={{ mt: 4, mb: 4 }}></Divider>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontWeight: "700" }}>Renew Facial </Typography>
                <Chip label="SERVICE BALANCE" sx={ServiceStyles().serviceAvailedChip}></Chip>
              </Box>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add - Ons</Typography>
                  <Typography sx={{ fontWeight: "500" }}>03TF1222023</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add -On Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>25 m</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Total Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>50 m</Typography>
                </Grid>
              </Grid>
              <Divider sx={{ mt: 4, mb: 4 }}></Divider>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontWeight: "700" }}>Stone Enhancement</Typography>
                <Chip label="SERVICE BALANCE" sx={ServiceStyles().serviceBalanceChip}></Chip>
              </Box>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add - Ons</Typography>
                  <Typography sx={{ fontWeight: "500" }}>03TF1222023</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add -On Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>25 m</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Total Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>50 m</Typography>
                </Grid>
              </Grid>
              <Divider sx={{ mt: 4, mb: 4 }}></Divider>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontWeight: "700" }}>Targeted bodywork</Typography>
                <Chip label="SERVICE BALANCE" sx={ServiceStyles().serviceBalanceChip}></Chip>
              </Box>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add - Ons</Typography>
                  <Typography sx={{ fontWeight: "500" }}>03TF1222023</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Add -On Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>25 m</Typography>
                </Grid>
                <Grid item lg={4}>
                  <Typography sx={ServiceStyles().tableBody}>Total Duration</Typography>
                  <Typography sx={{ fontWeight: "500" }}>50 m</Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid item lg={4}>
              <Grid item lg={12} sx={{ color: "#737485", fontWeight: "500", mt: 2, mb: 2 }}>
                <Typography>Payment Details</Typography>
              </Grid>
              <Grid container spacing={2}>
                <Grid item lg={6}>
                  <Typography sx={ServiceStyles().tableHead}>Master Therapist 110min Package of 4</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={ServiceStyles().tableBody}> $200.00</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={ServiceStyles().tableHead}>Extra Discount</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={ServiceStyles().tableBody}>$5.00</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={{ fontWeight: "500" }}>Gratuity</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={ServiceStyles().tableBody}>$40 (15%)</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={{ fontWeight: "500" }}> Tax</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={ServiceStyles().tableBody}>$3.00</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={{ fontWeight: "500" }}> Tax</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography sx={ServiceStyles().tableBody}> 3.00</Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography variant="h6" sx={ServiceStyles().tableHead}>
                    Grand Total
                  </Typography>
                </Grid>
                <Grid item lg={6}>
                  <Typography variant="h6" sx={ServiceStyles().tableHead}>
                    $269.00
                  </Typography>
                </Grid>
                <Grid item lg={4}></Grid>
                <Grid item lg={8}></Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};

export default DataDetailsComponent;

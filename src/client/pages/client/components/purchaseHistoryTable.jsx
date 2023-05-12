import * as React from "react";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Paper from "@mui/material/Paper";
import { Divider } from "@mui/material";
import PropTypes from "prop-types";
import { Search } from "@mui/icons-material";
import ServiceStyles from "../ClientStyleConstants";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import DataDetailsComponent from "./dataDetailsComponent";

function createData(Items, Date, Location, TotalAmount, Quantity, Type) {
  return {
    Items,
    Date,
    Location,
    TotalAmount,
    Quantity,
    Type,
    history: [
      {
        data: "nikhil",
        time: "10:00 AM - 10:45 AM ",
        duration: "55",
        practioner: "Kristen D'Souza"
      },
      {
        data1: "veny",
        time: "10:00 AM - 10:45 AM ",
        duration: "55",
        practioner: "Kristen D'Souza"
      }
    ]
  };
}

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <TableRow key={row.Items} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.Items}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.Date}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.Location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.TotalAmount}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.Quantity}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.Type}
        </TableCell>
        <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ padding: "0" }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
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
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

Row.propTypes = {
  row: PropTypes.shape({
    DateTime: PropTypes.number.isRequired,
    TotalAmount: PropTypes.number.isRequired,
    Location: PropTypes.string.isRequired,
    history: PropTypes.arrayOf(
      PropTypes.shape({
        amount: PropTypes.number.isRequired,
        customerId: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired
      })
    ).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    protein: PropTypes.number.isRequired
  }).isRequired
};

const rows = [
  createData(
    "THE GREY Exfolating Face Scrub",
    "03/21/2023",
    "Dallas, Market Place",
    "198.00",
    "04",
    <Chip label="NON MEMBER" sx={ServiceStyles().nonMemberChip}></Chip>
  ),
  createData(
    "Master Therapist 110min Package of 4",
    "03/21/2023",
    "Princeton",
    "269.00",
    "02",
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "prenatal Bodywork 80min",
    "03/21/2023",
    "Princeton",
    "120",
    "01",
    <Chip label="PRODUCT" sx={ServiceStyles().nonMemberChip}></Chip>
  ),
  createData(
    "SUPERGOOP Daily Dose Bio-Rentinol Fluid Spg 40-1",
    "03/21/2023",
    "Dallas, Market Place",
    "220.00",
    "02",
    <Chip label="NON MEMBER" sx={ServiceStyles().nonMemberChip}></Chip>
  ),
  createData(
    "NURSE JAME Super- Cryo Massaging Orb - Duo",
    "03/21/2023",
    "Princeton",
    "240.00",
    "02",
    <Chip label="NON MEMBER" sx={ServiceStyles().nonMemberChip}></Chip>
  ),
  createData(
    "Prenatal Bodywork 180min Package of 6",
    "03/21/2023",
    "Princeton",
    "210.00",
    "01",
    <Chip label="NON MEMBER" sx={ServiceStyles().nonMemberChip}></Chip>
  ),
  createData(
    "Prenatal Bodywork 80min",
    "03/21/2023",
    "Dallas, Market Place",
    "130.00",
    "02",
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "THE GREY Stimualting Shampoo",
    "03/21/2023",
    "Princeton",
    "50.00",
    "02",
    <Chip label="NON MEMBER" sx={ServiceStyles().nonMemberChip}></Chip>
  )
];

export default function PurchaseHistoryTable() {
  return (
    <Box>
      <TextField
        size="medium"
        sx={{ mb: 2, mt: 1, ml: 3, width: "300px" }}
        label="Search Practitioner Name"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />
      <TableContainer>
        <Table sx={{ minWidth: 500, ml: 3, backgroundColor: "white" }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell sx={ServiceStyles().tableHead}>Items</TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Date
              </TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Location
              </TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Total Amount
              </TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Quantity
              </TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Type
              </TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <Row key={row.Services} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

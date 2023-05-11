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
import ServiceStyles from "../main/ClientStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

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
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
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
                        <Typography sx={{ fontWeight: "500" }}>
                          2032 Richmond Avenue , Texas, 77098, United States
                        </Typography>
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
      <TableContainer component={Paper}>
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

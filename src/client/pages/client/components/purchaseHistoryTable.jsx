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
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import ServiceStyles from "../main/ClientStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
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
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <DataDetailsComponent></DataDetailsComponent>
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

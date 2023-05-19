import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import ServiceStyles from "@pages/client/ClientStyleConstants.js";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import AppointmentDetailsComponent from "@pages/client/components/clientHistory/appointmentHistory/appointmentDetailsComponent.jsx";

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <TableRow key={row.servicePackage} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.servicePackage}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.dateAndTime}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.totalAmount}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          <Chip label={row.status} sx={ServiceStyles().serviceBalanceChip}></Chip>
        </TableCell>
        {/* <TableRow key={row.servicePackageName} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.servicePackageName}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.startDate}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.endDate}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.totalAmount}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.quantity}
        </TableCell> */}
        <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ padding: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <AppointmentDetailsComponent mainData={row} />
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

export default function AppointmentHistoryTable(props) {
  const { cell, appointmentHistoryData } = props;
  console.log("appointmentHistoryData", appointmentHistoryData);
  console.log("appointmentHistoryData.data", appointmentHistoryData.data);

  return (
    <Box>
      <TableContainer>
        <Table sx={{ minWidth: 500, ml: 3, backgroundColor: "white" }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {cell.map((cellName) => {
                return (
                  <TableCell align="left" sx={ServiceStyles().tableHead}>
                    {cellName}
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            {appointmentHistoryData?.data?.map((row, index) => (
              <Row key={index} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

/* eslint-disable react/jsx-key */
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
import ServiceStyles from "../../../../ClientStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import AppointmentHistDetailsComponent from "./dataDetailsComponent";

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);

  const handleRowToggle = () => {
    setOpen(!open);
  };

  return (
    <>
      <TableRow key={row.services} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.services}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.DateAndTime}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.Location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.TotalAmount}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.Status}
        </TableCell>
        <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={handleRowToggle}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ padding: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <AppointmentHistDetailsComponent listData={row} />
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}
Row.propTypes = {
  row: PropTypes.shape({
    services: PropTypes.string.isRequired,
    DateAndTime: PropTypes.string.isRequired,
    Location: PropTypes.string.isRequired,
    TotalAmount: PropTypes.string.isRequired,
    Status: PropTypes.string.isRequired,
    serviceDetails: PropTypes.arrayOf(
      PropTypes.shape({
        serviceName: PropTypes.string.isRequired,
        time: PropTypes.string.isRequired,
        duration: PropTypes.string.isRequired,
        practitioner: PropTypes.string.isRequired,
        price: PropTypes.string.isRequired
      })
    ).isRequired,
    paymentDetails: PropTypes.shape({
      extraDiscount: PropTypes.string.isRequired,
      gratuity: PropTypes.string.isRequired,
      tax: PropTypes.string.isRequired,
      grandTotal: PropTypes.string.isRequired
    }).isRequired
  }).isRequired
};

export default function AppointmentHistoryTable({ appointmentHistory }) {
  // const { cell, listData } = props;

  const tableCellStyles = {
    fontWeight: "bold",
    fontSize: "1rem"
  };
  return (
    <Box>
      <TableContainer>
        <Table sx={{ minWidth: 500, ml: 3, backgroundColor: "white" }} aria-label="simple table">
          <TableHead>
            {/* <TableRow>
              {cell.map((cellName) => {
                return (
                  <TableCell align="left" sx={ServiceStyles().tableHead}>
                    {cellName}
                  </TableCell>
                );
              })}
            </TableRow> */}
            <TableRow>
              <TableCell style={tableCellStyles}>Services</TableCell>
              <TableCell style={tableCellStyles} align="left">
                Date and Time
              </TableCell>
              <TableCell style={tableCellStyles} align="left">
                Location
              </TableCell>
              <TableCell style={tableCellStyles} align="left">
                Total Amount
              </TableCell>
              <TableCell style={tableCellStyles} align="left">
                Status
              </TableCell>
              <TableCell style={tableCellStyles} />
            </TableRow>
          </TableHead>
          <TableBody>
            {/* {Object.values(listData)?.map((row, index) => (
              <Row key={index} row={row} />
            ))} */}
            {/* {listData.map((row, index) => (
              <Row key={index} row={row} />
            ))} */}
            {/* {console.log("listData:", listData)}
            {console.log("listData length:", listData.length)}
            {listData && listData.length > 0 ? (
              listData.map((row, index) => {
                console.log("Row:", row);
                console.log("Amogh");
                return <Row key={index} row={row} />;
              })
            ) : (
              <TableRow>
                <TableCell colSpan={cell.length} align="left">
                  No data available
                </TableCell>
              </TableRow>
            )} */}
            {appointmentHistory?.map((row, index) => (
              <Row key={index} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

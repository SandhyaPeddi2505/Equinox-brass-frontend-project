import * as React from "react";

import Box from "@mui/material/Box";
import ClientStyles from "../ClientStyleConstants";
import Collapse from "@mui/material/Collapse";
import DataDetailsComponent from "../components/dataDetailsComponent";
import IconButton from "@mui/material/IconButton";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import PropTypes from "prop-types";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import { TIME_FORMAT } from "@config/app-config";

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <TableRow key={row.servicePackageName} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ClientStyles().tableBody}>
          {row.servicePackageName}
        </TableCell>
        <TableCell align="left" sx={ClientStyles().tableBody}>
          {row.startDate ? (
            <>
              {moment(row.dateAndTime).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
              {moment(row.dateAndTime).format(TIME_FORMAT.TIME)}
            </>
          ) : (
            "--"
          )}
        </TableCell>
        <TableCell align="left" sx={ClientStyles().tableBody}>
          {row.validTill ? (
            <>
              {moment(row.dateAndTime).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
              {moment(row.dateAndTime).format(TIME_FORMAT.TIME)}
            </>
          ) : (
            "--"
          )}
        </TableCell>
        <TableCell align="left" sx={ClientStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ClientStyles().tableBody}>
          {row.totalAmount}
        </TableCell>
        <TableCell align="left" sx={ClientStyles().tableBody}>
          {row.quantity}
        </TableCell>
        <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ padding: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <DataDetailsComponent servicepackage={row} />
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

export default function ClientDataTable(props) {
  const { cell, servicepackage } = props;
  return (
    <Box>
      <TableContainer>
        <Table sx={{ minWidth: 500, margin: "0", backgroundColor: "white" }} aria-label="simple table">
          <TableHead>
            <TableRow>
              {cell.map((cellName) => {
                return (
                  <TableCell align="left" sx={ClientStyles().tableHead}>
                    {cellName}
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            {servicepackage?.map((row, index) => (
              <Row key={index} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

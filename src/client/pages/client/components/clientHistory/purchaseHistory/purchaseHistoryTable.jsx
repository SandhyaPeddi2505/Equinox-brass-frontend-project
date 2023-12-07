import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import ClientStyles from "../../../ClientStyleConstants";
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
import PurchaseDetailsComponent from "@pages/client/components/clientHistory/purchaseHistory/purchaseDetailsComponent.jsx";
import moment from "moment";
import { CLIENT_HISTORY, TIME_FORMAT } from "@config/app-config";
import TablePagination from "@mui/material/TablePagination";
import { getDateFormatByCountry } from "@utils/date";
import { getCurrencyByCountryCode, getSelectedCountryCode } from "@utils/common";

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);

  const countryCurrancy = getCurrencyByCountryCode(row?.paymentDetails?.countryCode || "US");
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;

  return (
    <React.Fragment>
      <TableRow key={row.items} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.items}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.date ? (
            <>
              {moment(row.date).format(dateFormat)} | {moment(row.date).format(TIME_FORMAT.TIME)}
            </>
          ) : (
            "--"
          )}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {`${countryCurrancy}${row?.totalAmount}`}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.quantity}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row?.type?.toUpperCase() === CLIENT_HISTORY.SERVICE_PACKAGES?.toUpperCase() ? (
            <Chip label="SERVICE PACKAGE" sx={ClientStyles().purchaseServicePackage}></Chip>
          ) : row?.type?.toUpperCase() === CLIENT_HISTORY.PRODUCT?.toUpperCase() ? (
            <Chip label="PRODUCT" sx={ClientStyles().purchaseProduct}></Chip>
          ) : (
            <Chip label="SERVICE" sx={ClientStyles().purchaseService}></Chip>
          )}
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
            <PurchaseDetailsComponent mainData={row} />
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

export default function PurchaseHistoryTable(props) {
  const { cell, purchaseHistoryData } = props;

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Box>
      <TableContainer>
        <Table
          sx={{ minWidth: 500, marginLeft: "0px", marginRight: "0px", backgroundColor: "white" }}
          aria-label="simple table"
        >
          <TableHead sx={{ borderBottom: "1px solid rgba(224, 224, 224, 1)" }}>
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
            {purchaseHistoryData?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)?.map((row, index) => (
              <Row key={index} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50, 75, 100]}
        component="div"
        count={purchaseHistoryData?.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}

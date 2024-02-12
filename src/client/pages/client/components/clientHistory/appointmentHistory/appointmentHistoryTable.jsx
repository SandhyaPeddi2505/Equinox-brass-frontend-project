import * as React from "react";

import { TIME_FORMAT } from "@config/app-config";

import AppointmentDetailsComponent from "@pages/client/components/clientHistory/appointmentHistory/appointmentDetailsComponent.jsx";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import PropTypes from "prop-types";
import ServiceStyles from "@pages/client/ClientStyleConstants.js";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { first as _first, get as _get } from "lodash";
import { getCurrencyByCountryCode, renderAppointmentStatus } from "@utils/common.js";
import moment from "moment";
import { useSelector } from "react-redux";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";

require("moment-timezone");

function Row(props) {
  const { row, locations, handleRebook } = props;
  const [open, setOpen] = React.useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const timezone = _first(locations?.filter((location) => location.id === row.locationId))?.timezone;
  const countryCurrancy = getCurrencyByCountryCode(row?.paymentDetails?.countryCode);
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const discountAmount = row?.paymentDetails?.discounts?.discountAmount || 0;
  const gratuityAmount = row?.paymentDetails?.gratuity || 0;
  let serviceTotal = 0;
  let addonTotal = 0;
  let subTotal = 0;
  let totalTax = 0;
  row?.serviceDetails?.map((service) => {
    serviceTotal += Number(service?.price);
    if (discountAmount > 0) {
      subTotal += Number(service?.price) - (Number(service?.price) * discountAmount) / 100;
      totalTax = (subTotal * service?.taxPercentage) / 100;
    } else {
      totalTax = Number((service?.price / 100) * Number(service?.taxPercentage || 0));
    }
  });
  row?.serviceDetails?.map((service) => {
    service?.addons?.map((addon) => {
      let addonsSubTotal = 0;
      addonTotal += Number(addon?.rate);
      if (discountAmount > 0) {
        addonsSubTotal += Number(addon?.rate) - (Number(addon?.rate) * discountAmount) / 100;
        totalTax += (addonsSubTotal * addon.taxPercentage) / 100;
      } else {
        totalTax += Number((addon?.rate / 100) * Number(addon.taxPercentage || 0));
      }
    });
  });
  const isApptCompleted = moment.tz(row.dateAndTime, timezone).isBefore(moment.tz(new Date(), timezone));
  const apptDate = moment.tz(row.dateAndTime, timezone).format(dateFormat);
  const apptTime = moment.tz(row.dateAndTime, timezone).format(TIME_FORMAT.TIME);
  const subTotalAmount = _get(row, "serviceDetails[0].subTotal");
  const discountOnSubTotal =
    row?.paymentDetails?.discounts?.discountAmount > 0
      ? parseFloat((Number(subTotalAmount) * Number(row?.paymentDetails?.discounts?.discountAmount)) / 100).toFixed(2)
      : 0;
  const totalAmount =
    discountOnSubTotal > 0
      ? parseFloat((serviceTotal + addonTotal + totalTax + gratuityAmount - discountOnSubTotal).toFixed(2))
      : parseFloat((serviceTotal + addonTotal + totalTax + gratuityAmount ?? 0).toFixed(2));

  return (
    <React.Fragment>
      <TableRow key={row.serviceName} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.serviceName}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.dateAndTime ? <>{`${apptDate} | ${apptTime}`}</> : "--"}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {countryCurrancy} {totalAmount.toFixed(2)}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {renderAppointmentStatus(row.status, language, isApptCompleted)}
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
            <AppointmentDetailsComponent
              handleRebook={handleRebook}
              mainData={row}
              countryCurrancy={countryCurrancy}
              totalTax={totalTax.toFixed(2)}
              totalAmount={totalAmount}
              discountOnSubTotal={discountOnSubTotal}
            />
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
  const { cell, appointmentHistoryData, handleRebook, page, setPage } = props;
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const filteredData = appointmentHistoryData?.length
    ? appointmentHistoryData?.filter((item) => item.cancelledReason !== "Rescheduled")
    : [];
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
                  <TableCell key={cellName} align="left" sx={ServiceStyles().tableHead}>
                    {cellName}
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData?.length > 0 ? (
              filteredData
                ?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                ?.map((row, index) => (
                  <Row key={row.eventInstanceId} row={row} locations={locations} handleRebook={handleRebook} />
                ))
            ) : (
              <></>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50, 75, 100]}
        component="div"
        count={filteredData?.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}

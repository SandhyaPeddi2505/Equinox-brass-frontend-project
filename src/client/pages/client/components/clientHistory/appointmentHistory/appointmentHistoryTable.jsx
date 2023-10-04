import * as React from "react";

import { APPOINTMENT_STATUS, DATE_CONFIG, TIME_FORMAT } from "@config/app-config";

import AppointmentDetailsComponent from "@pages/client/components/clientHistory/appointmentHistory/appointmentDetailsComponent.jsx";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import ClientStyles from "../../../ClientStyleConstants";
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
import { first as _first } from "lodash";
import { getCurrencyByCountryCode } from "@utils/common.js";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";

require("moment-timezone");

function Row(props) {
  const { row, locations } = props;
  const [open, setOpen] = React.useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const timezone = _first(locations?.filter((location) => location.id === row.locationId))?.timezone;

  const countryCurrancy = getCurrencyByCountryCode(row?.paymentDetails?.countryCode);

  let addOnAmount = 0;
  row?.serviceDetails?.map((service) =>
    service.addons?.map((addon) => {
      addOnAmount = addOnAmount + (addon?.rate || 0) + (addon?.taxAmount || 0);
    })
  );
  const isApptCompleted = moment.tz(row.dateAndTime, timezone).isBefore(moment.tz(new Date(), timezone));
  const apptDate = moment.tz(row.dateAndTime, timezone).format(DATE_CONFIG.DATE_FORMAT);
  const apptTime = moment.tz(row.dateAndTime, timezone).format(TIME_FORMAT.TIME);
  const totalAmount = parseFloat((row?.paymentDetails?.grandTotal + addOnAmount).toFixed(2));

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
          {(row.status === APPOINTMENT_STATUS.SCHEDULED ||
            row.status === APPOINTMENT_STATUS.CHECKEDIN ||
            row.status === APPOINTMENT_STATUS.COMPLETED) &&
          isApptCompleted ? (
            <Chip label={locales[language].COMPLETED} sx={ClientStyles().memberChip}></Chip>
          ) : row.status === APPOINTMENT_STATUS.SCHEDULED ? (
            <Chip label={locales[language].SCHEDULED} sx={ClientStyles().nonMemberChip}></Chip>
          ) : (
            <Chip label={locales[language].CANECLED} sx={ClientStyles().expiredChip}></Chip>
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
            <AppointmentDetailsComponent mainData={row} countryCurrancy={countryCurrancy} totalAmount={totalAmount} />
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
  const [page, setPage] = React.useState(0);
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
                ?.map((row, index) => <Row key={row.eventInstanceId} row={row} locations={locations} />)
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

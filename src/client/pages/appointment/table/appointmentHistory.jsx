import * as React from "react";

import { APPOINTMENT_STATUS, DATE_CONFIG, TIME_FORMAT } from "@config/app-config";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import ClientStyles from "../../client/ClientStyleConstants";
import PropTypes from "prop-types";
import ServiceStyles from "@pages/client/ClientStyleConstants.js";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { first as _first } from "lodash";
import { getCurrencyByCountryCode } from "@utils/common.js";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";

require("moment-timezone");

function Row(props) {
  const { row, locations } = props;
  const countryCurrancy = getCurrencyByCountryCode(row?.paymentDetails?.countryCode)
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const timezone = _first(locations?.filter((location) => location.id === locationId))?.timezone;
  let addOnAmount = 0;
  row?.serviceDetails?.map((service) =>
    service.addons?.map((addon) => {
      addOnAmount = addOnAmount + (addon?.rate || 0) + (addon?.taxAmount || 0);
    })
  );

  const isApptCompleted = moment.tz(row.dateAndTime, timezone).isBefore(moment.tz(new Date(), timezone));
  const apptDate = moment.tz(row.dateAndTime, timezone).format(DATE_CONFIG.DATE_FORMAT);
  const apptTime = moment.tz(row.dateAndTime, timezone).format(TIME_FORMAT.TIME);
  const grandTotal = parseFloat((row?.paymentDetails?.grandTotal + addOnAmount).toFixed(2));
  return (
    <React.Fragment>
      <TableRow key={row.serviceName} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.serviceName}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.dateAndTime ? (
            <>
              {`${apptDate} | ${apptTime}`}
            </>
          ) : (
            "--"
          )}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {countryCurrancy} {grandTotal}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {((row.status === APPOINTMENT_STATUS.SCHEDULED || row.status === APPOINTMENT_STATUS.CHECKEDIN || row.status === APPOINTMENT_STATUS.COMPLETED) && isApptCompleted) ? (
            <Chip label={locales[language].COMPLETED} sx={ClientStyles().memberChip}></Chip>
          ) : (row.status === APPOINTMENT_STATUS.SCHEDULED) ? (
            <Chip label={locales[language].SCHEDULED} sx={ClientStyles().nonMemberChip}></Chip>
          ) : (
          <Chip label={locales[language].CANECLED} sx={ClientStyles().expiredChip}></Chip>
          )}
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
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));

  return (
    <Box>
      <TableContainer>
        <Table sx={ServiceStyles().appointmentHistoryTable} aria-label="simple table">
          <TableHead sx={ServiceStyles().appointmentHistoryTableHead}>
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
            {appointmentHistoryData?.length
              ? appointmentHistoryData.map((row, index) => row.cancelledReason !== "Rescheduled" && <Row key={index} row={row} />)
              : ""}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

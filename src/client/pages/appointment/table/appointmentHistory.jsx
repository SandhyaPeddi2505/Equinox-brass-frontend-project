import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import ServiceStyles from "@pages/client/ClientStyleConstants.js";
import ClientStyles from "../../client/ClientStyleConstants";
import moment from "moment";
import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { APPOINTMENT_STATUS } from "@config/app-config";

function Row(props) {
  const { row } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <React.Fragment>
      <TableRow key={row.serviceName} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.serviceName}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.dateAndTime ? (
            <>
              {moment(row.dateAndTime).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
              {moment(row.dateAndTime).format(TIME_FORMAT.TIME)}
            </>
          ) : (
            "--"
          )}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          ${row.totalAmount}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.status === APPOINTMENT_STATUS.COMPLETED ? (
            <Chip label={locales[language].COMPLETED} sx={ClientStyles().memberChip}></Chip>
          ) : row.status === APPOINTMENT_STATUS.NO_SHOW ? (
            <Chip label={locales[language].NO_SHOW} sx={ClientStyles().nonMemberChip}></Chip>
          ) : (
            <Chip label={locales[language].CANCELED} sx={ClientStyles().expiredChip}></Chip>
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
            {appointmentHistoryData?.map((row, index) => (
              <Row key={index} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

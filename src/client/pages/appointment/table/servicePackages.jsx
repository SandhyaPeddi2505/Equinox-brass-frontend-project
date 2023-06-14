import * as React from "react";

import {
  Box,
  CheckBox,
  Chip,
  Collapse,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";

import AppointmentStyles from "../AppointmentStyleConstants";
import ServiceStyles from "@pages/client/ClientStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { locales } from "@translations";

function createData(servicePackages, expirationDate, quantity) {
  return {
    servicePackages,
    expirationDate,
    quantity,
    history: [
      {
        serviceName: "THE ULTIMATE",
        TotalDuration: "50 Min",
        status: <Chip label="SERVICE BALANCE" sx={AppointmentStyles().serviceBalanceChip}></Chip>
      },
      {
        serviceName: "THE ULTIMATE",
        TotalDuration: "30 Min",
        status: <Chip label="SERVICE BALANCE" sx={AppointmentStyles().serviceBalanceChip}></Chip>
      },
      {
        serviceName: "THE ULTIMATE",
        TotalDuration: "30 Min",
        status: <Chip label="SERVICE AVAILED" sx={AppointmentStyles().serviceAvailedChip}></Chip>
      }
    ]
  };
}

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <React.Fragment>
      <TableRow
        sx={{ "& > *": { borderBottom: "unset", backgroundColor: (theme) => theme.palette.primary.contrastText } }}
      >
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.servicePackages}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.expirationDate}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.totalAmount}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.quantity}
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)} sx={{ marginLeft: "15px" }}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={AppointmentStyles().collapseTableBody} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell align="left" sx={{ padding: "16px" }}>
                      {locales[language].SERVICE_NAME}
                    </TableCell>
                    <TableCell align="left">{locales[language].TOTAL_DURATION}</TableCell>
                    <TableCell align="right"></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.history.map((historyRow) => (
                    <TableRow key={historyRow.serviceName}>
                      <TableCell component="th" scope="row" sx={{ padding: "16px" }}>
                        {historyRow.serviceName}
                      </TableCell>
                      <TableCell>{historyRow.TotalDuration}</TableCell>
                      <TableCell align="right" sx={{ paddingRight: "100px" }}>
                        {historyRow.status}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

Row.propTypes = {
  row: PropTypes.shape({
    calories: PropTypes.number.isRequired,
    carbs: PropTypes.number.isRequired,
    fat: PropTypes.number.isRequired,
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
  createData("THE GREY  Exfoliating Face Scrub", " 04 / 21 / 2023", "01"),
  createData("Master Therapist 110min Package of 4", "05 / 11 / 2023", "02"),
  createData("Prenatal Bodywork 80min", "03 / 10 / 2023", " 01"),
  createData("THE GREY Stimulating Shampoo", " 02 / 26 / 2023", "02")
];

export default function ServicePackages({ servicePackagesData }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <TableContainer sx={AppointmentStyles().tableBody}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].SERVICE_PACKAGE_NAME}
            </TableCell>
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].VALID_TILL}
            </TableCell>
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].LOCATION}
            </TableCell>
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].TOTAL_AMOUNT}
            </TableCell>
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].QUANTITY}
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {servicePackagesData.map((row) => (
            <Row key={row.name} row={row} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

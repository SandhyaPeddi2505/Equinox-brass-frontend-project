import * as React from "react";

import {
  Box,
  Checkbox,
  Chip,
  Collapse,
  FormControlLabel,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";

import AppointmentStyles from "../AppointmentStyleConstants";
import ClientStyles from "../../client/ClientStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import PropTypes from "prop-types";
import ServiceStyles from "@pages/client/ClientStyleConstants";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";

import { getServiceBasedOnId } from "@utils/appointment";
function Row(props) {
  const { handleServicePackage, isServicesTab, row, servicePackageSelection, servicesByLocation } = props;
  const [open, setOpen] = React.useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  return (
    <React.Fragment>
      <TableRow sx={{ "& > *": { borderBottom: "unset", backgroundColor: "#fafafa" } }}>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.servicePackageName}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {moment(row.validTill).format(dateFormat)}
        </TableCell>
        {!isServicesTab && (
          <>
            <TableCell align="left" sx={ServiceStyles().tableBody}>
              {row.location}
            </TableCell>
            {/* for the future scope kept this code commented */}
            {/* <TableCell align="left" sx={ServiceStyles().tableBody}>
              {row.totalAmount}
            </TableCell> */}
          </>
        )}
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
                    <TableCell component="th" scope="row" sx={AppointmentStyles().servicePackageCollapseHead}>
                      {locales[language].SERVICE_NAME}
                    </TableCell>

                    <TableCell align="left" sx={AppointmentStyles().servicePackageCollapseHead}>
                      {locales[language].TOTAL_DURATION}
                    </TableCell>
                    <TableCell align="left"></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.services?.length
                    ? row.services.map((service) => (
                        <TableRow key={service.serviceName}>
                          {isServicesTab && service.isServiceAvailed && (
                            <TableCell component="th" scope="row" sx={{ padding: "16px" }}>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    disableRipple
                                    disableElevation
                                    id={service.serviceGroupId}
                                    name={service.serviceName}
                                    checked={
                                      servicePackageSelection?.length &&
                                      Boolean(
                                        servicePackageSelection.find((e) => e.eventTypeId === service.eventTypeId)
                                          ?.eventTypeId
                                      )
                                    }
                                    sx={AppointmentStyles().checkBoxStyle}
                                  />
                                }
                                name={service.serviceName}
                                sx={AppointmentStyles().servicePackageCollapseFirst}
                                onChange={(e) => {
                                  const isExistService = getServiceBasedOnId(servicesByLocation, service.eventTypeId);
                                  handleServicePackage(e.target.checked, {
                                    ...service,
                                    ...isExistService,
                                    isPackage: true,
                                    packageId: row.id,
                                    servicePackageName: row.servicePackageName,
                                    serviceGroupId: isExistService?.eventGroupId,
                                    serviceGroupName: isExistService?.serviceGroupName
                                  });
                                }}
                              />
                            </TableCell>
                          )}
                          <TableCell component="th" scope="row" sx={AppointmentStyles().servicePackageCollapseSecond}>
                            {service.serviceName}
                          </TableCell>
                          <TableCell>{service.totalDuration}</TableCell>
                          <TableCell align="right" sx={{ textAlign: "end", paddingRight: "0px" }}>
                            <Chip
                              label={locales[language].SERVICE_BALANCE}
                              sx={
                                service.isServiceAvailed === true
                                  ? ClientStyles().serviceBalanceChip
                                  : ClientStyles().serviceAvailedChip
                              }
                            ></Chip>
                          </TableCell>
                        </TableRow>
                      ))
                    : ""}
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

export default function ServicePackages({
  handleServicePackage,
  isServicesTab,
  servicePackagesData,
  servicePackageSelection,
  isServiceAvailable
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <TableContainer sx={AppointmentStyles().tableBody}>
      <Table aria-label="collapsible table" sx={{ backgroundColor: "#fafafa" }}>
        <TableHead>
          <TableRow>
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].SERVICE_PACKAGE}
            </TableCell>
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].EXPIRATION_DATE}
            </TableCell>
            {!isServicesTab && (
              <>
                <TableCell align="left" sx={ServiceStyles().tableHead}>
                  {locales[language].LOCATION}
                </TableCell>
                {/* <TableCell align="left" sx={ServiceStyles().tableHead}>
                  {locales[language].TOTAL_AMOUNT}
                </TableCell> */}
              </>
            )}
            <TableCell align="left" sx={ServiceStyles().tableHead}>
              {locales[language].QUANTITY}
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody sx={{ backgroundColor: "#fafafa" }}>
          {servicePackagesData?.length
            ? servicePackagesData.map((row) => (
                <Row
                  sx={{ backgroundColor: "#fafafa" }}
                  key={row.name}
                  row={row}
                  isServicesTab={isServicesTab}
                  handleServicePackage={handleServicePackage}
                  servicePackageSelection={servicePackageSelection}
                  isServiceAvailable={isServiceAvailable}
                />
              ))
            : ""}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

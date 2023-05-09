import React, { useState } from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import AppointmentHistoryTable from "../components/appointmentHistoryTable";
export default function ClientHistory(props) {
  const [open, setOpen] = React.useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  return (
    <>
      <TabContext value={activeTab}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <TabList onChange={handleChange}>
            <Tab label="Appointment History" value="1" />
            <Tab label="Purchase History" value="2" />
          </TabList>
        </Box>

        <TabPanel value="1">
          <AppointmentHistoryTable />
        </TabPanel>
        <TabPanel value="2">{/* Add Purchase Table content here */}</TabPanel>
      </TabContext>
      {/* <TableContainer component={Paper}>
        <Table aria-label="collapsible table">
          <TableHead>
            <TableRow sx={{ borderBottom: 1, borderColor: "divider"}}>
              <TableCell />
              <TableCell>Services</TableCell>
              <TableCell align="right">Date & Time</TableCell>
              <TableCell align="right">Location</TableCell>
              <TableCell align="right">Total Amount</TableCell>
              <TableCell align="right">Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <ClientHistory key={row.name} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer> */}
    </>
  );
}
ClientHistory.propTypes = {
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

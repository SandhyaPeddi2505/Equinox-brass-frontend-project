import React, { useState } from "react";

import AppointmentHistory from "@pages/client/components/clientHistory/appointmentHistory/appointmentHistory.jsx";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Paper from "@mui/material/Paper";
import PropTypes from "prop-types";
import PurchaseHistory from "@pages/client/components/clientHistory/purchaseHistory/purchaseHistory.jsx";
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
import { locales } from "@translations";
import { useSelector } from "react-redux";

export default function ClientHistory(props) {
  const { setIsLoading } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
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
            <Tab label={locales[language].APPOINTMENT_HISTORY} value="1" />
            <Tab label={locales[language].PURCHASE_HISTORY} value="2" />
          </TabList>
        </Box>
        <TabPanel value="1">
          <AppointmentHistory setIsLoading={setIsLoading} />
        </TabPanel>
        <TabPanel value="2">
          <PurchaseHistory setIsLoading={setIsLoading} />
        </TabPanel>
      </TabContext>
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

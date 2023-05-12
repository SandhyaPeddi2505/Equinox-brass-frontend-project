import * as React from "react";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Paper from "@mui/material/Paper";
import PropTypes from "prop-types";
import { Search } from "@mui/icons-material";
import ServiceStyles from "../ClientStyleConstants";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

function createData(Services, DateTime, Location, TotalAmount, status) {
  return {
    Services,
    DateTime,
    Location,
    TotalAmount,
    status,
    history: [
      {
        data: "nikhil",
        time: "10:00 AM - 10:45 AM ",
        duration: "55",
        practioner: "Kristen D'Souza"
      },
      {
        data1: "veny",
        time: "10:00 AM - 10:45 AM ",
        duration: "55",
        practioner: "Kristen D'Souza"
      }
    ]
  };
}

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <TableRow key={row.Services} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row" sx={ServiceStyles().tableBody}>
          {row.Services}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.DateTime}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.Location}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.TotalAmount}
        </TableCell>
        <TableCell align="left" sx={ServiceStyles().tableBody}>
          {row.status}
        </TableCell>
        <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ backgroundColor: "#F5F9FF", minWidth: 1000 }}>
              <Box sx={{ ml: 3 }}>
                <Typography variant="h6" gutterBottom component="div">
                  HydraFacial Deluxe
                </Typography>
                <Grid container>
                  <Grid item lg={8}>
                    <Grid container spacing={2}>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>Time</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>Duration</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>practioner</Typography>
                      </Grid>

                      <Grid item lg={4}>
                        <Typography sx={{ fontWeight: "500" }}>10:00 AM - 10:45 AM</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={{ fontWeight: "500" }}>55 m</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={{ fontWeight: "500" }}>Kristen D'Souza</Typography>
                      </Grid>
                      <Grid item lg={12}>
                        <Typography variant="h6" gutterBottom component="div">
                          Eyebrow Shaping
                        </Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>Time</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>Duration</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>practioner</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={{ fontWeight: "500" }}>11:30 AM - 12:00 PM</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={{ fontWeight: "500" }}>55 m</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={{ fontWeight: "500" }}>Kristen D'Souza</Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item lg={4}>
                    <Grid container spacing={2}>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableHead}>HydraFacial Deluxe</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}> 200.00</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableHead}>Eyebrow Shaping</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}> 40.00</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={{ fontWeight: "500" }}> Extra Discount</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}> 5.00</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={{ fontWeight: "500" }}> Gratuity</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}> 10%</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={{ fontWeight: "500" }}> Tax</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography sx={ServiceStyles().tableBody}> 3.00</Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography variant="h6" sx={ServiceStyles().tableHead}>
                          Grand Total
                        </Typography>
                      </Grid>
                      <Grid item lg={6}>
                        <Typography variant="h6" sx={ServiceStyles().tableHead}>
                          {" "}
                          3.00
                        </Typography>
                      </Grid>
                      <Grid item lg={4}></Grid>
                      <Grid item lg={8}>
                        <Chip
                          label="MEMBER"
                          sx={{
                            borderRadius: "4px",
                            border: 1,
                            backgroundColor: "blue",
                            color: "white",
                            borderWidth: "1px",
                            borderColor: "blue",
                            width: "100px",
                            mb: 4
                          }}
                        ></Chip>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Box>
            </Box>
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

const rows = [
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="MEMBER" sx={ServiceStyles().memberChip}></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="MEMBER" sx={ServiceStyles().memberChip}></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="EXPIRED" sx={ServiceStyles().expiredChip}></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="MEMBER" sx={ServiceStyles().memberChip}></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="EXPIRED" sx={ServiceStyles().expiredChip}></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="MEMBER" sx={ServiceStyles().memberChip}></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="NON MEMBER" sx={ServiceStyles().nonMemberChip}></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip label="NON MEMBER" sx={ServiceStyles().nonMemberChip}></Chip>
  )
];

export default function AppointmentHistoryTable() {
  return (
    <Box>
      <TextField
        size="medium"
        sx={{ mb: 2, mt: 1, ml: 3, width: "300px" }}
        label="Search Practitioner Name"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 1000, ml: 3, backgroundColor: "white" }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell sx={ServiceStyles().tableHead}>Services</TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Date & Time
              </TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Location
              </TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Total Amount
              </TableCell>
              <TableCell align="left" sx={ServiceStyles().tableHead}>
                Status
              </TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <Row key={row.Services} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

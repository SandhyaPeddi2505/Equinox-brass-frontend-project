// import * as React from "react";
// import { useState } from "react";
// import Box from "@mui/material/Box";
// import Collapse from "@mui/material/Collapse";
// import IconButton from "@mui/material/IconButton";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Typography from "@mui/material/Typography";
// import Paper from "@mui/material/Paper";
// import Chip from "@mui/material/Chip";
// import TextField from "@mui/material/TextField";
// import InputAdornment from "@mui/material/InputAdornment";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// import { Search } from "@mui/icons-material";
// import ServiceStyles from "../main/ClientStyleConstants";
// function createData(Services, DateTime, Location, TotalAmount, status) {
//   return {
//     Services,
//     DateTime,
//     Location,
//     TotalAmount,
//     status,
//     history: [
//       {
//         time: "10:00 AM - 10:45 AM ",
//         duration: "55",
//         practioner: "Kristen D'Souza"
//       },
//       {
//         time: "10:00 AM - 10:45 AM ",
//         duration: "55",
//         practioner: "Kristen D'Souza"
//       }
//     ]
//   };
// }
// const rows = [
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   ),
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   ),
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   ),
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   ),
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   ),
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   ),
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   ),
//   createData(
//     "HydralFacial delux 50mins",
//     "03/21/2023 | 10:00 AM",
//     "hyderabad",
//     1000,
//     <Chip
//       label="MEMBER"
//       sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
//     ></Chip>
//   )
// ];
// function Row(props) {
//   const { row } = props;
//   const [open, setOpen] = React.useState(false);

//   return (
//     <React.Fragment>
//       <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
//         <TableCell>
//           <IconButton aria-label="expand row" size="small" onClick={() => setOpen(!open)}>
//             {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
//           </IconButton>
//         </TableCell>

//         {/* <TableCell component="th" scope="row">
//           {row.Services}
//         </TableCell>
//         <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//           {row.DateTime}
//         </TableCell>
//         <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//           {row.Location}
//         </TableCell>
//         <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//           {row.TotalAmount}
//         </TableCell>
//         <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//           {row.status}
//         </TableCell> */}
//       </TableRow>
//       <TableRow>
//         <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
//           <Collapse in={open} timeout="auto" unmountOnExit>
//             <Box>
//               <Typography variant="h6" gutterBottom component="div" sx={{ fontWeight: "600", mt: 4, mb: 3, ml: 2 }}>
//                 HydralFacial delux
//               </Typography>
//               <Table size="small" aria-label="purchases">
//                 <TableHead>
//                   <TableRow>
//                     <TableCell>Date</TableCell>
//                     <TableCell>Customer</TableCell>
//                     <TableCell align="left">Amount</TableCell>
//                     <TableCell align="left">Total price ($)</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {row.history.map((historyRow) => (
//                     <TableRow key={historyRow.time}>
//                       <TableCell component="th" scope="row">
//                         {historyRow.time}
//                       </TableCell>
//                       <TableCell>{historyRow.duration}</TableCell>
//                       <TableCell align="left">{historyRow.practioner}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </Box>
//           </Collapse>
//         </TableCell>
//       </TableRow>
//     </React.Fragment>
//   );
// }

// export default function AppointmentHistoryTable() {
//   const [open, SetOpen] = useState(false);
//   return (
//     <Box>
//       <TextField
//         size="medium"
//         sx={{ mb: 2, mt: 3, ml: 3, width: "299px" }}
//         label="Search Practitioner Name"
//         InputProps={{
//           endAdornment: (
//             <InputAdornment position="end">
//               <Search />
//             </InputAdornment>
//           )
//         }}
//       />
//       <TableContainer component={Paper}>
//         <Table sx={{ minWidth: 500, ml: 3 }} aria-label="simple table">
//           <TableHead>
//             <TableRow>
//               <TableCell align="left" sx={{ fontWeight: "700" }}>
//                 Services
//               </TableCell>
//               <TableCell align="left" sx={{ fontWeight: "700" }}>
//                 Date & Time
//               </TableCell>
//               <TableCell align="left" sx={{ fontWeight: "700" }}>
//                 Location
//               </TableCell>
//               <TableCell align="left" sx={{ fontWeight: "700" }}>
//                 Total Amount
//               </TableCell>
//               <TableCell align="left" sx={{ fontWeight: "700" }}>
//                 Status
//               </TableCell>
//               <TableCell align="left" sx={{ fontWeight: "700" }}>
//                 Status
//               </TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {rows.map((row) => (
//               <TableRow key={row.Services} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
//                 <TableCell component="th" scope="row">
//                   {row.Services}
//                 </TableCell>
//                 <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//                   {row.DateTime}
//                 </TableCell>
//                 <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//                   {row.Location}
//                 </TableCell>
//                 <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//                   {row.TotalAmount}
//                 </TableCell>
//                 <TableCell align="left" sx={{ color: "#737485", fontWeight: "500" }}>
//                   {row.status}
//                 </TableCell>
//                 <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
//                   <IconButton aria-label="expand row" size="small" onClick={() => SetOpen(!open)}>
//                     {open ? "end" : "start"}
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Box>
//   );
// }

import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Grid3x3, Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import ServiceStyles from "../main/ClientStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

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
      <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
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
            <Box sx={{ backgroundColor: "#F5F9FF" }}>
              <Box sx={{ ml: 5 }}>
                <Typography variant="h6" gutterBottom component="div" sx={{ mb: 2, mt: 2 }}>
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
                        <Typography>10:00 AM - 10:45 AM</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography>55 m</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography>Kristen D'Souza</Typography>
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
                        <Typography sx={ServiceStyles().tableBody}>11:30 AM - 12:00 PM</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>55 m</Typography>
                      </Grid>
                      <Grid item lg={4}>
                        <Typography sx={ServiceStyles().tableBody}>Kristen D'Souza</Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item lg={4}>
                    <Grid container spacing={2}>
                      <Grid item lg={6}>
                        HydraFacial Deluxe
                      </Grid>
                      <Grid item lg={6}>
                        200.00
                      </Grid>
                      <Grid item lg={6}>
                        Eyebrow Shaping
                      </Grid>
                      <Grid item lg={6}>
                        40.00
                      </Grid>
                      <Grid item lg={6}>
                        Extra Discount
                      </Grid>
                      <Grid item lg={6}>
                        5.00
                      </Grid>
                      <Grid item lg={6}>
                        Gratuity
                      </Grid>
                      <Grid item lg={6}>
                        10%
                      </Grid>
                      <Grid item lg={6}>
                        Tax
                      </Grid>
                      <Grid item lg={6}>
                        3.00
                      </Grid>
                      <Grid item lg={6}>
                        Grand Total
                      </Grid>
                      <Grid item lg={6}>
                        3.00
                      </Grid>
                      <Grid item lg={6}></Grid>
                      <Grid item lg={6}>
                        <Chip
                          label="MEMBER"
                          sx={{
                            borderRadius: "4px",
                            border: 1,
                            backgroundColor: "blue",
                            color: "white",
                            borderWidth: "1px",
                    
                            borderColor: "blue",
                            width: "100px"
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
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  ),
  createData(
    "HydralFacial delux 50mins",
    "03/21/2023 | 10:00 AM",
    "hyderabad",
    1000,
    <Chip
      label="MEMBER"
      sx={{ backgroundColor: "white", color: "blue", border: 1, borderColor: "blue", width: "100px" }}
    ></Chip>
  )
];

export default function CollapsibleTable() {
  return (
    <Box>
      <TextField
        size="medium"
        sx={{ mb: 2, mt: 4, ml: 5, width: "299px" }}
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
        <Table sx={{ minWidth: 500, ml: 3, backgroundColor: "white" }} aria-label="simple table">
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

import * as React from "react";

import {
  Box,
  Chip,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from "@mui/material";

import ClientStyles from "../ClientStyleConstants";
import { Search } from "@mui/icons-material";

function createData(name, ClientName, DefaultLocation, Email, LastVisit, Status) {
  return { name, ClientName, DefaultLocation, Email, LastVisit, Status };
}

import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

const rows = [
  createData(
    "803201",
    "Emma Taylor",
    "Dallas Market Place",
    "emmatayor@gmail.com",
    "04/30/2023 | Dallas Market Place",
    <Chip label="MEMBER" sx={ClientStyles().memberChip}></Chip>
  ),
  createData(
    "803201",
    "Kristen Williams",
    "Dallas Market Place",
    "kw321@microsoft.com",
    "04/21/2023 | Dallas Market Place",
    <Chip label="MEMBER" sx={ClientStyles().memberChip}></Chip>
  ),
  createData(
    "803201",
    "Maria Anderson",
    "Dallas Market Place",
    "manderson@ymail.com",
    "04/11/2023 | Dallas Market Place",
    <Chip label="NON MEMBER" sx={ClientStyles().nonMemberChip}></Chip>
  ),
  createData(
    "803201",
    "John Davis",
    "Princeton",
    "john93@protonmail.com",
    "03/28/2023 | Princeton",
    <Chip label="MEMBER" sx={ClientStyles().memberChip}></Chip>
  ),
  createData(
    "803201",
    "Lee Taylor",
    "Princeton",
    "letyor@gmail.com",
    "02/20/2023 | Highland Park",
    <Chip label="NON MEMBER" sx={ClientStyles().nonMemberChip}></Chip>
  ),
  createData(
    "803201",
    "Joseph Reynolds",
    "Princeton",
    "josephr@gmail.com",
    "03/28/2023 | Princeton",
    <Chip label="MEMBER" sx={ClientStyles().memberChip}></Chip>
  ),
  createData(
    "803201",
    "Tara Clark",
    "Highland Park Dallas",
    "clarke@protonmail.com",
    "03/28/2023 | Princeton",
    <Chip label="NON MEMBER" sx={ClientStyles().nonMemberChip}></Chip>
  ),
  createData(
    "803201",
    "Tara Clark",
    "Highland Park Dallas",
    "lucy3m@gmail.com",
    "02/20/2023 | Highland Park",
    <Chip label="EXPIRED" sx={ClientStyles().expiredChip}></Chip>
  )
];



export default function ClientTable() {

  const clientDetailsList = useSelector((state) => state.addNewClientReducer.clientListing.data.data);
  const navigate = useNavigate();

  const handleRowClick = (row) => {

    navigate(`/client/details/:${row.clientId}`);
    console.log('handleRowClick', row.clientId);
  }
  return (
    <Box>
      <TextField
        size="small"
        sx={{ mb: 2, mt: 4, ml: 5, width: "299px" }}
        label="Search Client"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />

      <TableContainer>
        <Table sx={{ minWidth: 500, ml: 3 }} aria-label="simple table">
          <TableHead>
            <TableRow >
              <TableCell align="left" sx={ClientStyles().tableHead}>
                Client ID
              </TableCell>
              <TableCell align="left" sx={ClientStyles().tableHead}>
                Client Name
              </TableCell>
              <TableCell align="left" sx={ClientStyles().tableHead}>
                Default Location
              </TableCell>
              <TableCell align="left" sx={ClientStyles().tableHead}>
                Email
              </TableCell>
              <TableCell align="left" sx={ClientStyles().tableHead}>
                Last Visit
              </TableCell>
              <TableCell align="left" sx={ClientStyles().tableHead}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {clientDetailsList?.map((row) => (
              <TableRow key={row.name} sx={{ "&:last-child td, &:last-child th": { border: 0 } }} onClick={() => handleRowClick(row)}>
                <TableCell component="th" scope="row" sx={ClientStyles().tableBody}>
                  {row.clientId}
                </TableCell>
                <TableCell align="left" sx={ClientStyles().tableBody}>
                  {row.firstName} {row.lastName}                </TableCell>
                <TableCell align="left" sx={ClientStyles().tableBody}>
                  {row.defaultLocation}
                </TableCell>
                <TableCell align="left" sx={ClientStyles().tableBody}>
                  {row.email}
                </TableCell>
                <TableCell align="left" sx={ClientStyles().tableBody}>
                  {row.lastVisited}
                </TableCell>
                <TableCell align="left" sx={ClientStyles().tableBody}>
                  {row.status == "Membered" ? <Chip label="MEMBER" sx={ClientStyles().memberChip}></Chip> :
                    row.status == "Expired" ? <Chip label="EXPIRED" sx={ClientStyles().expiredChip}></Chip> : <Chip label="NON MEMBER" sx={ClientStyles().nonMemberChip}></Chip>
                  }
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

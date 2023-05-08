import * as React from "react";

import {
  Box,
  Chip,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from "@mui/material";

import { Search } from "@mui/icons-material";
import { styledData } from "./clientListStyles";

function createData(name, ClientName, DefaultLocation, Email, LastVisit, Status) {
  return { name, ClientName, DefaultLocation, Email, LastVisit, Status };
}

const rows = [
  createData(
    "803201",
    "Emma Taylor",
    "Dallas Market Place",
    "emmatayor@gmail.com",
    "04/30/2023 | Dallas Market Place",
    <Chip label="MEMBER" sx={styledData.memberChip}></Chip>
  ),
  createData(
    "803201",
    "Kristen Williams",
    "Dallas Market Place",
    "kw321@microsoft.com",
    "04/21/2023 | Dallas Market Place",
    <Chip label="MEMBER" sx={styledData.memberChip}></Chip>
  ),
  createData(
    "803201",
    "Maria Anderson",
    "Dallas Market Place",
    "manderson@ymail.com",
    "04/11/2023 | Dallas Market Place",
    <Chip label="NON MEMBER" sx={styledData.nonMemberChip}></Chip>
  ),
  createData(
    "803201",
    "John Davis",
    "Princeton",
    "john93@protonmail.com",
    "03/28/2023 | Princeton",
    <Chip label="MEMBER" sx={styledData.memberChip}></Chip>
  ),
  createData(
    "803201",
    "Lee Taylor",
    "Princeton",
    "letyor@gmail.com",
    "02/20/2023 | Highland Park",
    <Chip label="NON MEMBER" sx={styledData.nonMemberChip}></Chip>
  ),
  createData(
    "803201",
    "Joseph Reynolds",
    "Princeton",
    "josephr@gmail.com",
    "03/28/2023 | Princeton",
    <Chip label="MEMBER" sx={styledData.memberChip}></Chip>
  ),
  createData(
    "803201",
    "Tara Clark",
    "Highland Park Dallas",
    "clarke@protonmail.com",
    "03/28/2023 | Princeton",
    <Chip label="NON MEMBER" sx={styledData.nonMemberChip}></Chip>
  ),
  createData(
    "803201",
    "Tara Clark",
    "Highland Park Dallas",
    "lucy3m@gmail.com",
    "02/20/2023 | Highland Park",
    <Chip label="EXPIRED" sx={styledData.expiredChip}></Chip>
  )
];

export default function ClientTable() {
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
      <TableContainer>
        <Table sx={{ minWidth: 500, ml: 3 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="left" sx={styledData.tableHead}>
                Client ID
              </TableCell>
              <TableCell align="left" sx={styledData.tableHead}>
                Client Name
              </TableCell>
              <TableCell align="left" sx={styledData.tableHead}>
                Default Location
              </TableCell>
              <TableCell align="left" sx={styledData.tableHead}>
                Email
              </TableCell>
              <TableCell align="left" sx={styledData.tableHead}>
                Last Visit
              </TableCell>
              <TableCell align="left" sx={styledData.tableHead}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.name} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                <TableCell component="th" scope="row" sx={styledData.tableBody}>
                  {row.name}
                </TableCell>
                <TableCell align="left" sx={styledData.tableBody}>
                  {row.ClientName}
                </TableCell>
                <TableCell align="left" sx={styledData.tableBody}>
                  {row.DefaultLocation}
                </TableCell>
                <TableCell align="left" sx={styledData.tableBody}>
                  {row.Email}
                </TableCell>
                <TableCell align="left" sx={styledData.tableBody}>
                  {row.LastVisit}
                </TableCell>
                <TableCell align="left" sx={styledData.tableBody}>
                  {row.Status}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

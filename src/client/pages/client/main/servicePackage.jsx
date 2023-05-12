import * as React from "react";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import ClientDataTable from "../table";

const cell = ["Service Package Name", "Start Date", "Valid Till", "Location", "Total Amount", "Quantity"];

export default function ServicePackage() {
  return (
    <>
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
      <ClientDataTable cell={cell} />
    </>
  );
}

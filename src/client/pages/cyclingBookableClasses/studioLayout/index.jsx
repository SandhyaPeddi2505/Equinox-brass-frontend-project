import React from "react";
import DataTable from "../../../components/table";
import { Autocomplete, TextField, Box } from "@mui/material";
const StudioLayout = () => {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Autocomplete
          freeSolo
          id="free-solo-2-demo"
          sx={{ minWidth: { lg: "245px", md: "50px", sm: "50px" }, marginBottom: "12px" }}
          disableClearable
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search user ID, Name, email, etc."
              InputProps={{
                ...params.InputProps,
                type: "search"
              }}
            />
          )}
        />
      </Box>

      <DataTable></DataTable>
    </>
  );
};

export default StudioLayout;

import React from "react";
import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function SearchInput({ label, placeholder, onChange, disabled, ...rest }) {
  return (
    <TextField
      size="small"
      fullWidth
      placeholder={placeholder}
      sx={{ justifyContent: "end", width: "32%" }}
      label={label}
      onChange={(e) => onChange(e)}
      disabled={disabled}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <SearchIcon />
          </InputAdornment>
        )
      }}
      {...rest}
    />
  );
}

export default SearchInput;

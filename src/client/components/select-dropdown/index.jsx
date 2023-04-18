import React from "react";
import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import PropTypes from "prop-types";
import { errorMessage } from "@config/app-config";

const SelectDropdown = ({ id, type, label, control, options }) => {
  return (
    <Controller
      name={id}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <TextField
          id="outlined-select-currency"
          sx={{ minWidth: "350px" }}
          select
          onChange={onChange}
          error={!!error}
          label={label}
          value={String(value)}
          helperText={error ? error.message : null}
        >
          {options &&
            options.map((option) => (
              <MenuItem key={option.key} value={option.value} sx={{ minWidth: "350px" }}>
                {option.label}
              </MenuItem>
            ))}
        </TextField>
      )}
      rules={{
        required: { value: true, message: errorMessage.Required }
      }}
    />
  );
};

SelectDropdown.defaultProps = {
  id: "",
  type: "text",
  label: ""
};

SelectDropdown.prototype = {
  id: PropTypes.string,
  type: PropTypes.string,
  label: PropTypes.string,
  control: PropTypes.object,
  options: PropTypes.array
};

export default SelectDropdown;

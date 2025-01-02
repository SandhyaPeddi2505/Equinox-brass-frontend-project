import { Controller } from "react-hook-form";
import PropTypes from "prop-types";
import React from "react";
import { TextField } from "@mui/material";
import { errorMessage } from "@config/app-config";

const TextFieldInput = ({ id, type, label, control, multiline, pattern, isRequired, hidden, disabled, InputProps }) => {
  return (
    <Controller
      name={id}
      control={control}
      type={type}
      render={({ field, fieldState: { error } }) => (
        <TextField
          hidden={hidden}
          fullWidth
          InputProps={InputProps}
          multiline={multiline}
          label={label}
          error={!!error}
          maxRows={4}
          helperText={error ? error.message : null}
          {...field}
          disabled={disabled}
        />
      )}
      rules={{
        required: { value: isRequired, message: errorMessage.Required },
        pattern: { value: pattern?.value, message: pattern?.message }
      }}
    />
  );
};

TextFieldInput.defaultProps = {
  id: "",
  type: "text",
  label: "",
  multiline: false,
  pattern: null,
  value: "",
  isRequired: false,
  hidden: false,
  disabled: false,
  InputProps: {}
};

TextFieldInput.propTypes = {
  id: PropTypes.string,
  type: PropTypes.string,
  label: PropTypes.string,
  control: PropTypes.object,
  multiline: PropTypes.bool,
  pattern: PropTypes.shape({
    value: PropTypes.any,
    message: PropTypes.string
  }),
  value: PropTypes.string,
  isRequired: PropTypes.bool,
  hidden: PropTypes.bool,
  disabled: PropTypes.bool,
  InputProps: PropTypes.object
};

export default TextFieldInput;

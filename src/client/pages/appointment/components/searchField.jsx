import React, { useCallback } from "react";
import { Autocomplete, TextField } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import debounce from "lodash.debounce";

function SearchField({ getSuggestions, optionId, optionLabel, loading, onChange, options, resetField, value,noOptionsText }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const searchCustomer = useCallback(
    debounce((e) => getSuggestions(e), 500),
    []
  );
  return (
    <Autocomplete
      disableClearable
      id="disabled-options-demo"
      loading={loading}
      onInputChange={(e) => {
        if (e?.target?.value) {
          searchCustomer(e);
        } else {
          resetField();
        }
      }}
      onChange={(event, value) => onChange(event, value)}
      value={value}
      options={options}
      sx={{ width: 540, marginRight: "12px" }}
      getOptionLabel={(option) => option?.[optionLabel]}
      renderOption={(props, option) => (
        <li {...props} value={option?.[optionId]} key={option?.[optionId]}>
          {option?.[optionLabel]}
        </li>
      )}
      renderInput={(params) => (
        <TextField {...params} size="small" name="customerName" label={locales[language].SEARCH_CUSTOMER} />
      )}
      noOptionsText={noOptionsText?noOptionsText:"No option"}
    />
  );
}

export default SearchField;

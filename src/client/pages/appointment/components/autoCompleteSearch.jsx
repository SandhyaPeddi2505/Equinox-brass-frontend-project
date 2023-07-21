import React, { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { Autocomplete, TextField, createFilterOptions, ListItem } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import debounce from "lodash.debounce";
import { locales } from "@translations";

function SearchField({
  getSuggestions,
  optionId,
  optionLabel,
  loading,
  onChange,
  options,
  resetField,
  value,
  disabled,
  ...rest
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const searchCustomer = useCallback(
    debounce((e) => getSuggestions(e), 1000),
    []
  );
  const [open, setOpen] = React.useState(false);
  const [optionsData, setOptionsData] = React.useState([]);

  const filterOptions = createFilterOptions({
    matchFrom: "any",
    ignoreCase: true,
    stringify: ({ name, email }) => `${name} ${email}`
  });

  useEffect(() => {
    if (!open) {
      setOptionsData([]);
    } else if (options?.length) {
      setOptionsData([...options]);
    }
  }, [open, options]);

  return (
    <Autocomplete
      disableClearable
      id="disabled-options-demo"
      loading={loading}
      disabled={disabled}
      onInputChange={(e) => {
        if (e?.target?.value) {
          searchCustomer(e);
        } else {
          resetField();
        }
      }}
      open={open}
      onOpen={() => {
        setOpen(true);
      }}
      onClose={() => {
        setOpen(false);
      }}
      onChange={(event, value) => onChange(event, value)}
      value={value}
      options={optionsData || []}
      filterOptions={filterOptions}
      ListboxProps={AppointmentStyles().dropdownItem}
      sx={{
        width: 540,
        marginRight: "12px"
      }}
      getOptionLabel={(option) => option?.[optionLabel]}
      renderOption={(props, option) => (
        <ListItem
          {...props}
          value={option?.[optionId]}
          key={option?.[optionId]}
          style={CommonStyleConstants().selectListItemAppointment}
        >
          {option?.[optionLabel]}
          <span style={{ display: "none" }}>{option.email} </span>
        </ListItem>
      )}
      renderInput={(params) => (
        <TextField {...params} size="small" name="customerName" label={locales[language].SEARCH_CUSTOMER} />
      )}
      noOptionsText={locales[language].NOCOUSTOMER}
      {...rest}
    />
  );
}

export default SearchField;

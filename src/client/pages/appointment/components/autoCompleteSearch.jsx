import React, { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { Autocomplete, TextField, createFilterOptions, ListItem } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import debounce from "lodash.debounce";
import { locales } from "@translations";
import { isOptionEqualToValue } from "@utils/appointmentTabs";
import { normalizePhoneNumber } from "@utils/common";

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
  isSuccess,
  setIsSuccess,
  ...rest
}) {
  const [inputValue, setInputValue] = useState("");
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const searchCustomer = useCallback(
    debounce((e) => getSuggestions(e), 1000),
    []
  );
  const filterOptions = createFilterOptions({
    matchFrom: "any",
    ignoreCase: true,
    stringify: ({ name, email, externalId, phoneNo }) => {
      const normalizedPhoneNo = normalizePhoneNumber(phoneNo);
      return `${name} ${email} ${externalId} ${normalizedPhoneNo}`;
    }
  });
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      // Prevent the default Enter key behavior (selecting an option)
      event.preventDefault();
      if (event?.target?.value !== undefined) {
        if (event?.target?.value?.length > 2) {
          searchCustomer(event);
        }
      }
    }
  };
  return (
    <Autocomplete
      disableClearable
      id="disabled-options-demo"
      loading={loading || (isSuccess && inputValue && options?.length === 0)}
      loadingText={
        loading
          ? locales[language].LOADING
          : isSuccess && inputValue && options?.length === 0 && locales[language].NOCOUSTOMER
      }
      disabled={disabled}
      onInputChange={(e, value, reason) => {
        if (reason === "input") {
          setInputValue(value);
          setIsSuccess instanceof Function && setIsSuccess(false);
          if (e?.target?.value) {
            if (e?.target?.value?.length > 2) searchCustomer(e);
          } else {
            resetField();
          }
        }
      }}
      onChange={(event, value, reason) => {
        if (reason !== "createOption") {
          onChange(event, value);
        }
      }}
      value={value}
      options={options || []}
      filterOptions={filterOptions}
      ListboxProps={AppointmentStyles().dropdownItem}
      sx={{
        width: 540,
        marginRight: "12px"
      }}
      getOptionLabel={(option) => option?.[optionLabel] || inputValue}
      isOptionEqualToValue={isOptionEqualToValue}
      renderOption={(props, option) => (
        <ListItem
          {...props}
          value={option?.[optionId]}
          key={option?.[optionId]}
          sx={CommonStyleConstants().selectListItem}
        >
          {` ${option?.[optionLabel]}
          ( ${option.email} )`}
        </ListItem>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          size="small"
          name="customerName"
          label={locales[language].SEARCH_CUSTOMER}
          onKeyDown={handleKeyDown}
        />
      )}
      freeSolo
      selectOnFocus
      {...rest}
    />
  );
}

export default SearchField;

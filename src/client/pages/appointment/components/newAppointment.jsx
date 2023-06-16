import React, { useCallback, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Autocomplete, Typography, TextField, Box, Button } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import NewAppointmentDetails from "./newAppointmentDetails";
import { showSnackBar } from "@redux/slices/global";
import { fetchSearchClientList } from "@redux/slices/addNewClient";
import debounce from "lodash.debounce";
import AddNewUser from "./addNewUser";

const NewAppointment = ({ control, errors, register, getValues }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState(null);
  const [showAddNewUser, setShowAddNewUser] = useState(false);

  const getSuggestions = async (e) => {
    const word = e?.target?.value;
    const paginationData = {
      searchData: word || "*",
      currentPage: 0,
      pageSize: 10
    };
    if (word && typeof word === "string") {
      setLoading(true);
      dispatch(fetchSearchClientList(paginationData))
        .unwrap()
        .then((resp) => {
          setLoading(false);
          if (resp?.data?.filteredClient?.length) {
            const modifiedData = resp.data.filteredClient.map((item) => {
              return {
                ...item,
                name: `${item.firstName} ${item.lastName}`
              };
            });
            setCustomers(modifiedData);
          }
        })
        .catch((err) =>
          dispatch(
            showSnackBar({
              open: true,
              message: err,
              type: "error"
            })
          )
        );
    }
  };
  const searchCustomer = useCallback(
    debounce((e) => getSuggestions(e), 500),
    []
  );
  return (
    <>
      {!showAddNewUser && (
        <Box sx={AppointmentStyles().newAppointmentBox}>
          <Typography sx={AppointmentStyles().preferenceDialogTitle}>{locales[language].NEW_APPOINTMENT}</Typography>
          <Typography sx={AppointmentStyles().selectLocDesc}>{locales[language].SELECT_OR_ADD_CUSTOMER}</Typography>
          <Autocomplete
            id="disabled-options-demo"
            freeSolo
            loading={loading}
            onInputChange={(e) => searchCustomer(e)}
            onChange={(event) => {
              setCustomerId(event.target.value);
            }}
            options={customers}
            noOptionsText={"No Data"}
            sx={{ width: 540, marginRight: "12px" }}
            getOptionLabel={(option) => option?.name}
            renderOption={(props, option) => (
              <li {...props} value={option?.clientId} key={option?.clientId}>
                {option?.name}
              </li>
            )}
            renderInput={(params) => <TextField {...params} size="small" label={locales[language].SEARCH_CUSTOMER} />}
          />
          {customerId ? (
            <NewAppointmentDetails customerId={customerId} />
          ) : (
            <>
              <img src={customerServices} />
              <Typography sx={AppointmentStyles().customerServiceContent} mb={2}>
                {locales[language].SCHEDULE_APPOINTMENT}
              </Typography>
              <Button sx={CommonStyleConstants().borderBlueButtons} onClick={() => setShowAddNewUser(true)}>
                {locales[language]._ADD_NEW}
              </Button>
            </>
          )}
        </Box>
      )}
      {showAddNewUser && <AddNewUser control={control} errors={errors} register={register} getValues={getValues} />}
    </>
  );
};

export default NewAppointment;

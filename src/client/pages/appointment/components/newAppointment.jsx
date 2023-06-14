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

const NewAppointment = ({}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState(null);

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
      <Box sx={AppointmentStyles().newAppointmentBox}>
        <Typography sx={AppointmentStyles().preferenceDialogTitle}>New Appointment</Typography>
        <Typography sx={AppointmentStyles().selectLocDesc}>Please select or add customer to continue</Typography>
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
              If the customer is not a member, click the button below to schedule an appointment for the guest customer.
            </Typography>
            <Button sx={CommonStyleConstants().borderBlueButtons}>+ Add New</Button>
          </>
        )}
      </Box>
    </>
  );
};

export default NewAppointment;

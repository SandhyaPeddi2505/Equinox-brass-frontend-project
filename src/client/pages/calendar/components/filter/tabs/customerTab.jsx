import React, { useState } from "react";
import { Grid, Box, Typography } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";
import { useSelector, useDispatch } from "react-redux";
import AutoCompleteSearch from "../../../../appointment/components/autoCompleteSearch";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { fetchSearchClientList } from "@redux/slices/addNewClient";

const CustomerTab = (props) => {
  const { setCustomerId, selectedCustomer, setSelectedCustomer } = props;
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

  const getSuggestions = async (e) => {
    const word = e?.target?.value;
    const paginationData = {
      searchData: word || "*",
      page: 0,
      pageSize: 0
    };
    if (word && typeof word === "string") {
      setLoading(true);
      dispatch(fetchSearchClientList(paginationData))
        .unwrap()
        .then((resp) => {
          setLoading(false);
          if (resp?.data?.filteredClient?.length) {
            const modifiedData = resp?.data?.filteredClient?.map((item) => {
              return {
                ...item,
                value: item.clientId,
                name: `${item.firstName} ${item.lastName}`
              };
            });
            setCustomers(modifiedData);
          }
        })
        .catch((err) => {
          setLoading(false);
          dispatch(
            showSnackBar({
              open: true,
              message: err?.message,
              type: "error"
            })
          );
        });
    }
  };

  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={CalendarStyles().boxContentStyle}>
            <Box sx={CalendarStyles().boxContentChildStyle}>
              <Typography sx={CalendarStyles().profileTypography}>{locales[language].SEARCH_CUSTOMERS}</Typography>
              <Typography variant="caption">{locales[language].SEARCH_CUSTOMERS_CAPTION}</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}>
              <AutoCompleteSearch
                id="disabled-options-demo"
                loading={loading}
                onChange={(event, value) => {
                  if (event.target.value) {
                    setSelectedCustomer(value);
                    setCustomerId(value.clientId);
                  }
                }}
                resetField={() => {
                  setCustomers([]);
                }}
                getSuggestions={getSuggestions}
                value={selectedCustomer}
                options={customers}
                optionId={"clientId"}
                optionLabel={"name"}
                noOptionsText={locales[language].NOCOUSTOMER}
              />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default CustomerTab;

import React, { useState, useEffect } from "react";
import { Grid, Box, Typography, IconButton } from "@mui/material";
import { Close } from "@mui/icons-material";
import FilterStyles from "../filterStyleConstant";
import { useSelector, useDispatch } from "react-redux";
import AutoCompleteSearch from "@pages/appointment/components/autoCompleteSearch";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { fetchSearchClientList } from "@redux/slices/addNewClient";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";

const CustomerTab = (props) => {
  const { setCustomerId, selectedCustomer, setSelectedCustomer, clearCustomer, customerId, handleClose } = props;
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (clearCustomer) {
      setCustomers([]);
    }
  }, clearCustomer);

  const getSuggestions = async (e) => {
    const word = e?.target?.value?.replace(/[\/\\]/g, "  ");
    const paginationData = {
      searchData: word || "*",
      page: 0,
      pageSize: 0,
      isClientSearch: true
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

  const setCustName = (value) => {
    const filter = props.selectedFilter;
    filter.cust = `${value.firstName} ${value.lastName}`;
    props.setSelectedFilter(filter);
  };

  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={FilterStyles().boxContentStyle}>
            <Box sx={FilterStyles().boxContentChildStyle}>
              <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
                <Box>
                  <Typography sx={FilterStyles().profileTypography}>{locales[language].SEARCH_CUSTOMERS}</Typography>
                  <Typography variant="caption" sx={FilterStyles().profileDesc}>
                    {locales[language].SEARCH_CUSTOMERS_CAPTION}
                  </Typography>
                </Box>
                <IconButton
                  aria-label="close"
                  color="inherit"
                  onClick={handleClose}
                  sx={FilterStyles().customerIconClose}
                >
                  <Close sx={AppointmentStyles().appointmentClose} />
                </IconButton>
              </Box>
            </Box>
            <Box>
              <AutoCompleteSearch
                id="disabled-options-demo"
                loading={loading}
                onChange={(event, value, reason) => {
                  if (event.target) {
                    setCustName(value);
                    setSelectedCustomer(value);
                    setCustomerId(value);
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
                sx={FilterStyles().searchBar}
                setIsSuccess={setIsSuccess}
                isSuccess={isSuccess}
              />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default CustomerTab;

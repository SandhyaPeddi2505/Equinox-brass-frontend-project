import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import PurchaseHistoryTable from "@pages/client/components/clientHistory/purchaseHistory/purchaseHistoryTable.jsx";
import { useSelector, useDispatch } from "react-redux";
import { purchaseHistoryList } from "@redux/slices/client/clientHistory.slice";
import { REDUX_KEYS } from "@config/app-config";
import { locales } from "@translations";
import { useParams } from "react-router-dom";

export default function PurchaseHistory(props) {
  const { setIsLoading } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const cell = [
    locales[language].ITEMS,
    locales[language].DATE,
    locales[language].LOCATION,
    locales[language].TOTAL_AMOUNT,
    locales[language].QUANTITY,
    locales[language].TYPE
  ];
  const { clientId } = useParams();

  const dispatch = useDispatch();
  const servicePackage = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]).data;

  const [filteredList, setFilteredList] = useState(servicePackage);
  const [searchedValue, setsearchedValue] = useState("");

  useEffect(() => {
    // setIsLoading(true);
    dispatch(purchaseHistoryList(clientId))
      .then(() => {
        // setIsLoading(false);
      })
      .catch(() => {
        // setIsLoading(false);
      });
  }, []);

  const purchaseHistorySearch = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);
    if (!searchVal) {
      setFilteredList(servicePackage.data);
      return;
    }
    const filterBySearch = servicePackage?.data?.filter((item) => {
      if (item.items.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else if (item.location.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      }
    });
    setFilteredList(filterBySearch);
  };
  const purchaseTableList = () => {
    if (filteredList.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      return [];
    }
    return servicePackage.data;
  };
  return (
    <Box p={0}>
      <TextField
        size="medium"
        onChange={purchaseHistorySearch}
        sx={{ mb: 2, mt: 1, ml: 3, width: "300px" }}
        label={locales[language].SEARCH_PURCHASE_HISTORY}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />
      <PurchaseHistoryTable cell={cell} purchaseHistoryData={purchaseTableList()} />
    </Box>
  );
}

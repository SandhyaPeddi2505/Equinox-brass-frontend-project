import { ADD_CLIENT_TYPE_VALIDATION, MEMBERSHIP_TYPE } from "@config/app-config";
import { Box, Chip, InputAdornment, TextField, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import React, { lazy, useEffect, useState } from "react";
import { closeSnackBar, showSnackBar } from "@redux/slices/global";
import { fetchClientList, fetchPaginationClientList, fetchSearchClientList } from "@redux/slices/addNewClient";
import { useDispatch, useSelector } from "react-redux";

import ClientStyles from "../ClientStyleConstants";
import { Search } from "@mui/icons-material";
import { locales } from "@translations";
import { useNavigate } from "react-router-dom";

const defaultProps = {
  columns: [],
  rows: [],
  id: "clientId",
  paginationModel: { page: 0, pageSize: 10 },
  rowsPerPageOptions: [5, 10, 25, 50, 75, 100],
  height: 372,
  autoHeight: false,
  sortColumn: "",
  sortBy: "desc",
  filters: false,
  title: "",
  toggleTitle: true,
  hideFooter: false,
  emptyData: "No Data Found"
};

const ClientTable = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const renderMemberStatus = (status) => {
    if (status === MEMBERSHIP_TYPE.member)
      return <Chip label={ADD_CLIENT_TYPE_VALIDATION.membered} sx={ClientStyles().memberChip}></Chip>;
    if (status === MEMBERSHIP_TYPE.nonMember)
      return <Chip label={ADD_CLIENT_TYPE_VALIDATION.non_membered} sx={ClientStyles().nonMemberChip}></Chip>;
    else return <Chip label={ADD_CLIENT_TYPE_VALIDATION.expeired} sx={ClientStyles().expiredChip}></Chip>;
  };
  const columnsData = [
    {
      field: "clientId",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].CLIENT_ID}</Box>,
      // headerName: locales[language].CLIENT_ID,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "firstName",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].CLIENT_NAME}</Box>,

      // headerName: locales[language].CLIENT_NAME,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left",
      renderCell: (params) => {
        return (
          <Box>
            {params.row.firstName} {params.row.lastName}
          </Box>
        );
      }
    },
    {
      field: "defaultLocation",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].DEFAULT_LOCATION}</Box>,

      // headerName: locales[language].DEFAULT_LOCATION,
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "email",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].EMAIL}</Box>,

      // headerName: locales[language].EMAIL,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "lastVisited",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].LAST_VISIT}</Box>,

      // headerName: locales[language].LAST_VISIT,
      headerAlign: "left",
      minWidth: 250,
      flex: 1,
      align: "left"
    },
    {
      field: "status",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].STATUS}</Box>,

      // headerName: locales[language].STATUS,
      headerAlign: "left",
      minWidth: 100,
      flex: 1,
      align: "left",
      renderCell: (params) => {
        return <Box>{renderMemberStatus(params.row.status)}</Box>;
      }
    }
  ];

  const { id, autoHeight, sortColumn, rowsPerPageOptions, sortBy, filters, title, toggleTitle } = props;
  const clientDetailsList = useSelector((state) => state.addNewClientReducer.clientListing.data.data);
  const clientDetailsListCount = useSelector((state) => state.addNewClientReducer.clientListing?.data.count);
  const [filteredList, setFilteredList] = useState(clientDetailsList?.filteredClient);
  const [paginationModelData, setPaginationModel] = useState({
    page: clientDetailsList?.currentPageNumber,
    pageSize: clientDetailsList?.pageSize
  }); // coming from API
  const [pageSize, setPageSize] = useState(paginationModelData.pageSize);
  const [searchedValue, setsearchedValue] = useState("");
  const [isLoading, setIsLoading] = useState(props.isLoading); // loading of data
  const [currentPage, setCurrentPage] = useState(clientDetailsList?.currentPageNumber); // Always one coming from api

  useEffect(() => {
    setIsLoading(true);
    dispatch(fetchClientList())
      .unwrap()
      .then((resp) => {
        setsearchedValue("");
        setCurrentPage(resp.data.currentPageNumber);
        setPaginationModel((prev) => ({
          ...prev,
          page: resp.data.currentPageNumber,
          pageSize: resp.data.pageSize
        }));
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err,
            type: "error"
          })
        );
        setIsLoading(false);
      });
  }, []);
  const Toolbar = () => {
    return (
      <Box
        sx={{
          display: (toggleTitle && title) || filters ? "flex" : "none",
          alignItems: "center",
          py: 1,
          px: 2,
          borderBottom: (theme) => "1px solid " + theme.palette.divider
        }}
      >
        {toggleTitle && title && (
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            {title}
          </Typography>
        )}
        {filters && <GridToolbar />}
      </Box>
    );
  };
  const dispatch = useDispatch();

  const clientTableList = () => {
    if (filteredList?.data.length > 0) {
      return filteredList.data;
    } else if (searchedValue !== "" && filteredList?.data.length < 1) {
      return [];
    } else {
      return clientDetailsList?.filteredClient || "";
    }
  };

  const handleRowClick = (row) => {
    navigate(`/client/details/${row.row.clientId}`);
  };

  const navigate = useNavigate();

  const handlePaginationChange = (event, value) => {
    const search = searchValue || "*";
    const currentPage = value;
    setCurrentPage(value);
    setIsLoading(true);
    dispatch(fetchPaginationClientList(paginationData)) // initial API Render
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err,
            type: "error"
          })
        );
        setIsLoading(false);
      });
  };

  const onPageChange = (model) => {
    const paginationData = {
      searchData: searchedValue || "*",
      pageSize: model.pageSize,
      currentPage: model.page
    };

    setCurrentPage(model.page);
    setIsLoading(true);
    setPaginationModel((prev) => ({
      ...prev,
      pageSize: model.pageSize, // total num of data
      page: model.page // current page
    }));

    dispatch(fetchPaginationClientList(paginationData)) // initial API Render
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err,
            type: "error"
          })
        );
        setIsLoading(false);
      });
    setPageSize(model.pageSize);
  };

  const searchValue = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);

    const paginationData = {
      searchData: searchVal || "*",
      pageSize: pageSize || 10,
      currentPage
    };
    if (searchVal.length > 0) {
      dispatch(fetchSearchClientList(paginationData))
        .unwrap()
        .then((resp) => {
          setFilteredList(resp);
        })
        .catch((err) =>
          dispatch(
            closeSnackBar({
              open: true,
              message: err,
              type: "error"
            })
          )
        );
    } else {
      dispatch(fetchClientList())
        .unwrap()
        .then((resp) => {
          setFilteredList(resp);
        })
        .catch((err) =>
          dispatch(
            closeSnackBar({
              open: true,
              message: err,
              type: "error"
            })
          )
        );
    }
  };

  return (
    <>
      <TextField
        size="small"
        sx={{ mb: 2, width: "299px" }}
        label={locales[language].SEARCH_CLIENT}
        onChange={searchValue}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />
      <Box component="div" sx={{ height: 400, width: "100%" }}>
        {clientDetailsList && (
          <DataGrid
            rows={clientTableList()}
            columns={columnsData}
            loading={isLoading}
            pageSizeOptions={rowsPerPageOptions} // option for page size
            rowCount={clientDetailsListCount} // total no of data //api
            sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0", height: 650 }}
            getRowId={(row) => row[id]}
            onPaginationModelChange={(model) => onPageChange(model)}
            paginationModel={paginationModelData} // intial page 0 and page size 5 coming from api
            autoHeight={autoHeight}
            initialState={{
              sorting: {
                sortModel: [{ field: sortColumn, sort: sortBy }]
              }
            }}
            slots={{
              toolbar: Toolbar
            }}
            hideFooter={false}
            disableRowSelectionOnClick
            onCellClick={(row) => handleRowClick(row)}
          />
        )}
      </Box>
    </>
  );
};
ClientTable.defaultProps = defaultProps;
export default ClientTable;

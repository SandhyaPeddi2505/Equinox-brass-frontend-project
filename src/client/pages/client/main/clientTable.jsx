import React, { useState, lazy } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, Chip, Typography, TextField, InputAdornment } from "@mui/material";
import { ACTION_OPTIONS, sampleCrudRoutes } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import DoneIcon from "@mui/icons-material/Done";
import PropTypes from "prop-types";
import ClientStyles from "../ClientStyleConstants";
import { Search } from "@mui/icons-material";
import { fetchSearchClientList, fetchClientList } from "@redux/slices/addNewClient";

const defaultProps = {
  columns: [],
  rows: [],
  id: "id",
  paginationModel: { page: 0, pageSize:5 },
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
  const columnsData = [
    {
      field: "clientId", headerName: "Client ID", headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "firstName",
      headerName: "Client Name",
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
      field: "defaultLocation", headerName: "Default Location", minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "email", headerName: "Email", headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "lastVisited",
      headerName: "Last Visit",
      headerAlign: "left",
      minWidth: 250,
      flex: 1,
      align: "left"
    },
    {
      field: "status",
      headerName: "Status", headerAlign: "left",
      minWidth: 100,
      flex: 1,
      align: "left"
    }
  ];

  const {
    id,
    rows,
    columns,
    paginationModel,
    rowsPerPageOptions,
    autoHeight,
    sortColumn,
    sortBy,
    filters,
    title,
    toggleTitle,
    hideFooter,
    hiddenColumnData
  } = props;
  const clientDetailsList = useSelector((state) => state.addNewClientReducer.clientListing.data);

  const [filteredList, setFilteredList] = useState(clientDetailsList);
  const [pageSize, setPageSize] = useState(paginationModel);
  const [searchedValue, setsearchedValue] = useState("");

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
    if (filteredList?.length > 0) {
      return filteredList || "";
    } else if (searchedValue !== "" && filteredList?.length < 1) {
      return [];
    } else return clientDetailsList || "";
  };
  const handleRowClick = (row) => {
    navigate(`/client/details/:${row.row.clientId}`);
  };

  const navigate = useNavigate();

  const onPageChange = (model) => {
    console.log('model', model);
    setPageSize(model)
  }
  const searchValue = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);

    if (searchVal.length > 3) {
      dispatch(fetchSearchClientList(searchVal)).unwrap()
        .then((resp) => {
          setFilteredList(resp)
        })
        .catch((err) => {
        });
    } else {
      dispatch(fetchClientList()).unwrap()
        .then((resp) => {
          setFilteredList(resp)
        })
        .catch((err) => {
        });;
    }
    if (searchVal === "") {
      setFilteredList(clientDetailsList);
      return;
    }
  };

  return (
    <>
      <TextField
        size="small"
        sx={{ mb: 2, mt: 4, ml: 5, width: "299px" }}
        label="Search Client"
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
            pageSize={9}
            rowsPerPageOptions={[10]}
            sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0" }}
            getRowId={(row) => row[id]}
            onPaginationModelChange={(model) => onPageChange(model)}
            pageSizeOptions={rowsPerPageOptions}
            paginationModel={pageSize}
            autoHeight={autoHeight}
            initialState={{
              sorting: {
                sortModel: [{ field: sortColumn, sort: sortBy }]
              }
            }}
            slots={{
              toolbar: Toolbar
            }}
            hideFooter={hideFooter}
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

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

const propTypes = {
  columns: PropTypes.array.isRequired,
  rows: PropTypes.array.isRequired,
  id: PropTypes.string.isRequired,
  paginationModel: PropTypes.objectOf(PropTypes.number.isRequired),
  rowsPerPageOptions: PropTypes.array,
  height: PropTypes.number,
  autoHeight: PropTypes.bool,
  sortColumn: PropTypes.string,
  sortBy: PropTypes.string,
  filters: PropTypes.bool,
  title: PropTypes.string,
  toggleTitle: PropTypes.bool,
  hideFooter: PropTypes.bool,
  emptyData: PropTypes.string,
  hiddenColumnData: PropTypes.object
};

const defaultProps = {
  columns: [],
  rows: [],
  id: "id",
  paginationModel: { page: 0, pageSize: 5 },
  rowsPerPageOptions: [5, 10, 25, 50, 75, 100],
  height: 372,
  autoHeight: false,
  sortColumn: "",
  sortBy: "desc",
  filters: false,
  title: "",
  toggleTitle: true,
  hideFooter: false,
  emptyData: "No Data Found",
  hiddenColumnData: {}
};

const ClientTable = (props) => {
  const columnsData = [
    { field: "clientId", headerName: "Client ID" },
    {
      field: "firstName",
      headerName: "Client Name",
      renderCell: (params) => {
        return (
          <Box>
            {params.row.firstName} {params.row.lastName}
          </Box>
        );
      }
    },
    { field: "defaultLocation", headerName: "Default Location" },
    { field: "email", headerName: "Email" },
    {
      field: "lastVisited",
      headerName: "Last Visit"
    },
    {
      field: "status",
      headerName: "Status"
    }
  ];

  const rowsData = [
    {
      id: 1,
      externalId: "10015",
      lastName: "Snow",
      firstName: "Jon",
      email: "trainer1@gmail.com",
      phoneNumber: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 2,
      externalId: "10015",
      lastName: "Lannister",
      firstName: "Cersei",
      email: "trainer1@gmail.com",
      phoneNumber: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 3,
      externalId: "10015",
      lastName: "Lannister",
      firstName: "Jaime",
      email: "trainer1@gmail.com",
      phoneNumber: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 4,
      externalId: "10015",
      lastName: "Stark",
      firstName: "Arya",
      email: "trainer1@gmail.com",
      phoneNumber: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 5,
      externalId: "10015",
      lastName: "Targaryen",
      firstName: "Daenerys",
      email: "trainer1@gmail.com",
      phoneNumber: "+1 335 245 6345",
      city: "Dallas"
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
  const clientDetailsList = useSelector((state) => state.addNewClientReducer.clientListing.data.data);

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
    console.log("handleRowClick", row.row);
  };

  const navigate = useNavigate();

  const searchValue = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);

    if (event.target.value.length > 3) {
      dispatch();
    }

    if (searchVal === "") {
      setFilteredList(clientDetailsList);
      return;
    }
    const filterBySearch = clientDetailsList?.filter((item) => {
      if (item.firstName.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else if (item.lastName.includes(searchVal)) {
        return item;
      }
    });
    setFilteredList(filterBySearch);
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
        {console.log("clientDetailsList", clientDetailsList)}
        {clientDetailsList && (
          <DataGrid
            //  rows={clientTableList()}
            rows={clientDetailsList}
            columns={columnsData}
            pageSize={9}
            rowsPerPageOptions={[10]}
            sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0" }}
            getRowId={(row) => row[id]}
            onPaginationModelChange={(model) => setPageSize(model)}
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

ClientTable.propTypes = propTypes;
ClientTable.defaultProps = defaultProps;
export default ClientTable;

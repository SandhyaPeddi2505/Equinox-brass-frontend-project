import { ADD_CLIENT_TYPE_VALIDATION, MEMBERSHIP_TYPE } from "@config/app-config";
import { Box, Chip, InputAdornment, TextField, Typography, TablePagination } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import React, { useEffect, useState, useRef } from "react";
import { closeSnackBar } from "@redux/slices/global";
import { fetchSearchClientList } from "@redux/slices/addNewClient";
import { useDispatch, useSelector } from "react-redux";

import ClientStyles from "../ClientStyleConstants";
import { Search } from "@mui/icons-material";
import { locales } from "@translations";
import { useNavigate } from "react-router-dom";

import "../index.scss";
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
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "firstName",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].CLIENT_NAME}</Box>,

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
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "email",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].EMAIL}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "lastVisited",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].LAST_VISIT}</Box>,
      headerAlign: "left",
      minWidth: 250,
      flex: 1,
      align: "left"
    },
    {
      field: "status",
      renderHeader: () => <Box sx={ClientStyles().tableHead}>{locales[language].STATUS}</Box>,
      headerAlign: "left",
      minWidth: 100,
      flex: 1,
      align: "left",
      renderCell: (params) => {
        return <Box>{renderMemberStatus(params.row.status)}</Box>;
      }
    }
  ];

  const { id, autoHeight, sortColumn, sortBy, filters, title, toggleTitle } = props;
  const [clientList, setClientList] = useState([]);
  const [passengersCount, setPassengersCount] = useState(0);
  const [controller, setController] = useState({
    page: 0,
    rowsPerPage: 10
  });

  const [searchedValue, setsearchedValue] = useState("");
  const [isLoading, setIsLoading] = useState(props.isLoading); // loading of data
  const dispatch = useDispatch();
  const isSkip = useRef(true);
  useEffect(() => {
    if (isSkip.current) {
      isSkip.current = false;
      return;
    }
    if (searchedValue) {
      fetchData();
    }
  }, [controller]);

  const fetchData = () => {
    setIsLoading(true);
    const paginationModelData = {
      searchData: searchedValue || "*",
      page: controller.page,
      pageSize: controller.rowsPerPage
    };
    setClientList([]);
    dispatch(fetchSearchClientList(paginationModelData))
      .unwrap()
      .then((resp) => {
        setClientList(resp.data.filteredClient);
        setPassengersCount(resp.data.totalNoOfElements);
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
  };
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

  const handleRowClick = (row) => {
    navigate(`/client/details/${row.row.clientId}`);
  };

  const navigate = useNavigate();

  const searchValue = (event) => {
    setsearchedValue(event.target.value);
    setController({ ...controller, page: 0 });
  };

  const handlePageChange = (event, newPage) => {
    setController({
      ...controller,
      page: newPage
    });
  };

  const handleChangeRowsPerPage = (event) => {
    setController({
      ...controller,
      rowsPerPage: parseInt(event.target.value, 10),
      page: 0
    });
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
      {clientList && (
        <>
          <DataGrid
            rows={clientList}
            columns={columnsData}
            getRowId={(row) => row[id]}
            loading={isLoading}
            pagination={false}
            hideFooter={true}
            sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0", height: 600 }}
            autoHeight={autoHeight}
            initialState={{
              sorting: {
                sortModel: [{ field: sortColumn, sort: sortBy }]
              }
            }}
            slots={{
              toolbar: Toolbar
            }}
            disableRowSelectionOnClick
            onCellClick={(row) => handleRowClick(row)}
          />
          <TablePagination
            component="div"
            onPageChange={handlePageChange}
            page={controller.page}
            count={passengersCount}
            rowsPerPage={controller.rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}
    </>
  );
};
ClientTable.defaultProps = defaultProps;
export default ClientTable;

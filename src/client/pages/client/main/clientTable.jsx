import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { closeSnackBar } from "@redux/slices/global";
import { fetchSearchClientList } from "@redux/slices/addNewClient";
import { useDispatch, useSelector } from "react-redux";

import ClientStyles from "../ClientStyleConstants";
import { Search } from "@mui/icons-material";
import { locales } from "@translations";
import debounce from "lodash.debounce";
import { useNavigate } from "react-router-dom";

import "../index.scss";
import { renderMemberStatus } from "@utils/calender";
import PropTypes from "prop-types";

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
  hiddenColumnData: PropTypes.object,
  rowClickAction: PropTypes.func
};

const defaultProps = {
  columns: [],
  rows: [],
  id: "externalId",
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
  hiddenColumnData: {},
  rowClickAction: () => {}
};

const ClientTable = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const searchCustomer = useCallback(
    debounce((e) => searchValue(e), 1000),
    []
  );
  const columnsData = [
    {
      field: "externalId",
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

  const {
    id,
    autoHeight,
    sortColumn,
    sortBy,
    filters,
    title,
    toggleTitle,
    paginationModel,
    rowsPerPageOptions,
    hiddenColumnData,
    rowClickAction
  } = props;
  const [pageSize, setPageSize] = useState(paginationModel);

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
      pageSize: controller.rowsPerPage,
      isClientSearch: true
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
            message: searchedValue?.includes("#") ? locales[language].HASH_ERROR : locales[language].USER_ERROR_MESSAGE,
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
    navigate(`/client/details/${row?.row?.externalId}`);
  };

  const navigate = useNavigate();

  const [columnVisibilityModel, setColumnVisibilityModel] = React.useState(hiddenColumnData);

  const searchValue = (event) => {
    if (event?.target?.value?.length > 2) {
      setsearchedValue(event?.target?.value?.replace(/[\/\\]/g, "  "));
      setController({ ...controller, page: 0 });
    }
  };

  return (
    <>
      <TextField
        size="small"
        sx={{ mb: 2, width: "299px" }}
        label={locales[language].SEARCH_CLIENT}
        onChange={searchCustomer}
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
          <Box component="div" sx={ClientStyles().dataGridHeightWidth}>
            <DataGrid
              rows={clientList}
              columns={columnsData}
              pageSize={9}
              rowsPerPageOptions={[10]}
              getRowId={(row) => row[id]}
              loading={isLoading}
              onPaginationModelChange={(model) => setPageSize(model)}
              pageSizeOptions={rowsPerPageOptions}
              paginationModel={pageSize}
              sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0" }}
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
              hideFooter={false}
              hideFooterPagination={false}
              onCellClick={(row) => handleRowClick(row)}
              columnVisibilityModel={columnVisibilityModel}
              onColumnVisibilityModelChange={(newModel) => setColumnVisibilityModel(newModel)}
            />
          </Box>
        </>
      )}
    </>
  );
};
ClientTable.propTypes = propTypes;
ClientTable.defaultProps = defaultProps;
export default ClientTable;

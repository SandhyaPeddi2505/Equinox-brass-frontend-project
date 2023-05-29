import { Box, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import React, { useState } from "react";
import { getTechnicianDetails } from "@redux/slices/technicianSlice";
import { useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";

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
  hiddenColumnData: {},
  rowClickAction: () => {}
};

const PractitionerGridTable = (props) => {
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
    hiddenColumnData,
    hideFooter,
    rowClickAction
  } = props;
  const [pageSize, setPageSize] = useState(paginationModel);
  const dispatch = useDispatch();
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
  const [columnVisibilityModel, setColumnVisibilityModel] = React.useState(hiddenColumnData);
  const handleSearchValue = (event) => {};
  const handleRowClick = (e) => {
    rowClickAction(e?.row?.employeeId);
    //API call on this 
    dispatch(getTechnicianDetails(e?.row?.employeeId))
    .unwrap()
    .then((resp) => {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].SUCCESSFULLY,
          type: "success"
        })
      );
    
    })
    .catch((err) => {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].LOCATION_ERROR_MESSAGE,
          type: "error"
        })
      );
    });
  };
  return (
    <>
      <Box component="div" sx={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={9}
          rowsPerPageOptions={[10]}
          sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0", borderBottom: "0" }}
          getRowId={(row) => row.employeeId}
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
          hideFooter={false}
          hideFooterPagination={false}
          disableRowSelectionOnClick
          onCellClick={handleRowClick}
          columnVisibilityModel={columnVisibilityModel}
          onColumnVisibilityModelChange={(newModel) => setColumnVisibilityModel(newModel)}
        />
      </Box>
    </>
  );
};

PractitionerGridTable.propTypes = propTypes;
PractitionerGridTable.defaultProps = defaultProps;
export default PractitionerGridTable;

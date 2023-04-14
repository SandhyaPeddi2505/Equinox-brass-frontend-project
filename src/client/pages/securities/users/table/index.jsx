import React, { useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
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
  emptyData: PropTypes.string
};

const defaultProps = {
  columns: [],
  rows: [],
  id: "userId",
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
  emptyData: "No Data Found"
};

const DataGridTable = (props) => {
  const {
    columns,
    rows,
    id,
    paginationModel,
    rowsPerPageOptions,
    height,
    autoHeight,
    sortColumn,
    sortBy,
    filters,
    title,
    toggleTitle,
    hideFooter,
    handleCellClick
  } = props;

  const [pageSize, setPageSize] = useState(paginationModel);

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
  const handleRowClick = (rowData) => {
    if (rowData.field !== "actions") {
      handleCellClick(rowData.row);
    }
  };
  return (
    <Paper style={{ height: autoHeight ? "auto" : height, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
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
        onCellClick={handleRowClick}
        sx={{
          "& .MuiDataGrid-columnHeaders": { bgcolor: "background.default" },
          "& .MuiDataGrid-toolbarContainer": {
            p: 0,
            "& .MuiButton-root": {
              py: 0.75,
              px: 1.5,
              backgroundColor: "primary.main",
              color: "primary.contrastText"
            }
          }
        }}
      />
    </Paper>
  );
};

DataGridTable.propTypes = propTypes;
DataGridTable.defaultProps = defaultProps;

export default DataGridTable;

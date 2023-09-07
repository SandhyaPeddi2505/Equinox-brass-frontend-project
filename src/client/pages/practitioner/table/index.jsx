import { Box, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { styleData } from "../practitionerStyles";

import PropTypes from "prop-types";
import { getTechnicianDetails } from "@redux/slices/technicianSlice";
import { showSnackBar } from "@redux/slices/global";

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
  hideFooterPagination: false,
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
    hideFooterPagination,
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
    rowClickAction(e?.row);
  };
  return (
    <>
      <Box component="div" sx={styleData.dataGridHeightWidth}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={9}
          rowsPerPageOptions={[10]}
          sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0", borderBottom: "0" }}
          getRowId={(row) => (row.employeeId ? row.employeeId : row.id)}
          onPaginationModelChange={(model) => setPageSize(model)}
          pageSizeOptions={rowsPerPageOptions}
          paginationModel={pageSize}
          autoHeight={autoHeight}
          initialState={{
            sorting: {
              sortModel: [{ field: sortColumn, sort: sortBy }]
            },
            pagination: { paginationModel: { pageSize: 5 } }
          }}
          slots={{
            toolbar: Toolbar
          }}
          hideFooter={hideFooter}
          hideFooterPagination={hideFooterPagination}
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

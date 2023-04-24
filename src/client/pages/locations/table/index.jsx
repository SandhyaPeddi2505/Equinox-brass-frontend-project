
import React, { useState, lazy } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, Chip, Typography } from "@mui/material";
import { ACTION_OPTIONS, sampleCrudRoutes } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import DoneIcon from "@mui/icons-material/Done";
import PropTypes from "prop-types";
const UserEditDialog = lazy(() => import("@components/dialog/userDialog"));
const DetailLocation = lazy(() => import("@pages/locations/Dialog/detailLocation"));
const ActionMenu = lazy(() => import("@components/actionMenu"));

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
  emptyData: "No Data Found"
};

const DataGridTable = (props) => {
  const [openEdit, setEditDialogBoxOpen] = useState(false);
  const [openRow, setRow] = useState(false);
  const [rowData, setRowData] = useState([]);

  const handleClickOpenEditDialog = () => {
    setEditDialogBoxOpen(true);
  };

  const handleCloseEditDialog = () => {
    setEditDialogBoxOpen(false);
  };

  const closeRowDialog = () => {
    setRow(false);
  };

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
    hideFooter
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
  const navigate = useNavigate();
  const handleRowClick = (e) => {
    if (e.field !== "actions") {
      setRowData(e.row)
      setRow(true);
    }
  };
  return (
    <>
      <div style={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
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
          onCellClick={handleRowClick}
        />
      </div>
      <UserEditDialog open={openEdit} handleCloseDialog={handleCloseEditDialog} />
      <DetailLocation openRow={openRow} closeRowDialog={closeRowDialog} data={rowData} />
    </>
  );
};

DataGridTable.propTypes = propTypes;
DataGridTable.defaultProps = defaultProps;
export default DataGridTable;

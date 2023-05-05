import React, { useState, lazy } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, Chip, Typography } from "@mui/material";
import { ACTION_OPTIONS, sampleCrudRoutes } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import DoneIcon from "@mui/icons-material/Done";
import PropTypes from "prop-types";
const UserEditDialog = lazy(() => import("@components/dialog/userDialog"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const RowDetails = lazy(() => import("@pages/eventTypes/dialog/rowDetailsDialog"));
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

const DataGridTable = (props) => {
  const [openEdit, setEditDialogBoxOpen] = useState(false);
  const [openRowDetails, setOpenRowDetails] = useState(false);
  const [rowData, setRowDetails] = useState();
  const handleClickOpenEditDialog = () => {
    setEditDialogBoxOpen(true);
  };

  const handleCloseEditDialog = () => {
    setEditDialogBoxOpen(false);
  };
  const rowhandleClose = () => {
    setOpenRowDetails(!openRowDetails);
  };
  const columnsData = [
    { field: "id", headerName: "User ID", width: 62 },
    { field: "externalId", headerName: "External ID", width: 102 },
    { field: "firstName", headerName: "First Name", width: 118 },
    { field: "lastName", headerName: "Last Name", width: 118 },
    {
      field: "email",
      headerName: "Email",
      width: 175
    },
    {
      field: "phoneNumber",
      headerName: "Phone Number",
      width: 160
    },
    { field: "city", headerName: "City", width: 82 },
    {
      field: "accessLocked",
      headerName: "Access Locked",
      width: 144,
      renderCell: (params) => {
        return (
          <div>
            <Chip
              label="YES"
              icon={<DoneIcon />}
              sx={{
                backgroundColor: "#16D5A5",
                color: (theme) => theme.palette.success.contrastText
              }}
            ></Chip>
            {/* <Chip label="NO" icon={<CloseIcon/> sx={{
              backgroundColor: "#F26469",
              color: (theme) => theme.palette.success.contrastText
            }}} /> */}
          </div>
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 104,
      renderCell: (params) => {
        return (
          <Box>
            <ActionMenu
              options={[ACTION_OPTIONS.EDIT, ACTION_OPTIONS.DELETE]}
              handleAction={handleClickOpenEditDialog}
              rowData={params.row}
              isIconMenu={true}
              openPopUp={handleClickOpenEditDialog}
            />
          </Box>
        );
      }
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
    setRowDetails(e);
    if (e.field !== "actions") {
      setOpenRowDetails(true);
    }
  };
  const [columnVisibilityModel, setColumnVisibilityModel] = React.useState(hiddenColumnData);
  return (
    <>
      <Box component="div" sx={{ height: 400, width: "100%" }}>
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
          columnVisibilityModel={columnVisibilityModel}
          onColumnVisibilityModelChange={(newModel) => setColumnVisibilityModel(newModel)}
        />
      </Box>
      <UserEditDialog open={openEdit} handleCloseDialog={handleCloseEditDialog} />
      <RowDetails openRowDetails={openRowDetails} rowhandleClose={rowhandleClose} rowData={rowData} />
    </>
  );
};

DataGridTable.propTypes = propTypes;
DataGridTable.defaultProps = defaultProps;
export default DataGridTable;

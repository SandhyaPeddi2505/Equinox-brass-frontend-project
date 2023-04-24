import React, { useState, lazy } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, FormControlLabel, Chip, Typography,Checkbox} from "@mui/material";
import { ACTION_OPTIONS, sampleCrudRoutes } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { IconButton } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";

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

const LocationGridTable = (props) => {
  const [editcheck, seteditCheck] = useState(false);

  const columnsData = [
    {
      field: "Location",
      headerName: "Location",
      width: 212
    },
    {
      field: "Stock",
      headerName: "Stock",
      width: 34,
      renderCell: (params) => {
        return (
          <Box>
            <Checkbox checked={params.row}  inputProps={{ "aria-label": "controlled" }} />
          </Box>
        );
      }
    },
    { field: "Taxgroup", headerName: "Tax group", width: 88 },
    { field: "Price", headerName: "Price", width: 57 },
    {
      field: "actions",
      headerName: "Actions",
      width: 38,
      renderCell: (params) => {
        return (
          <Box>
            {!editcheck ? (
              <IconButton>
                <MatEdit index={params.row} />
              </IconButton>
            ) : (
              <Box>
                <IconButton>
                  <DoneIcon index={params.row} />
                </IconButton>
                <IconButton>
                  <CloseIcon index={params.row} />
                </IconButton>
              </Box>
            )}
          </Box>
        );
      }
    }
  ];

  const MatEdit = ({ index }) => {
    const handleEditClick = () => {
      console.log("index", index);
      seteditCheck(true);
    };

    return (
      <FormControlLabel
        control={
          <IconButton color="secondary" aria-label="edit" onClick={handleEditClick}>
            <EditOutlinedIcon />
          </IconButton>
        }
      />
    );
  };

  const rowsData = [
    {
      id: 1,
      SrNo: "10015",
      Location: "Snow",
      Stock: true,
      Taxgroup: "CA Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 2,
      SrNo: "10015",
      Location: "Lannister",
      Stock: false,
      Taxgroup: "No Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 3,
      SrNo: "10015",
      Location: "Lannister",
      Stock: true,
      Taxgroup: "No Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 4,
      SrNo: "10015",
      Location: "Stark",
      Stock: true,
      Taxgroup: "NY Service Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 5,
      SrNo: "10015",
      Location: "Targaryen",
      Stock: true,
      Taxgroup: "NY Service Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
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
    setRowDetails(e);
    if (e.field !== "actions") {
      setOpenRowDetails(true);
    }
  };
  return (
    <>
      <Box component="div" sx={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rowsData}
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
          onCellClick={handleRowClick}
        />
      </Box>
    </>
  );
};

LocationGridTable.propTypes = propTypes;
LocationGridTable.defaultProps = defaultProps;
export default LocationGridTable;

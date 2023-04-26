import React, { useState, lazy } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, TextField, FormControlLabel, Chip, Typography, Checkbox } from "@mui/material";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { IconButton } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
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

const PractitionerGridTable = (props) => {
  const columnsData = [
    {
      field: "IDNo",
      headerName: "ID No.",
      width: 200
    },
    {
      field: "PractitionerName",
      headerName: "Practitioner Name",
      width: 200
    },
    { field: "Gender", headerName: "Gender", width: 300 },
    { field: "Location", headerName: "Location", width: 300 },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      renderCell: (params) => {
        return (
          <Box>
            {
              <>
                <IconButton>
                  <MatEdit index={params.row} />
                </IconButton>
                <IconButton>
                  <MatDelete index={params.row}></MatDelete>
                </IconButton>
              </>
            }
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

  const MatDelete = ({ index }) => {
    const handleDeleteClick = () => {
      setDelID(index);
      setOpen(!isOpen);
    };
    return (
      <FormControlLabel
        control={
          <IconButton color="secondary" aria-label="delete" onClick={handleDeleteClick}>
            <DeleteOutlineOutlinedIcon />
          </IconButton>
        }
      />
    );
  };

  const rowsData = [
    {
      id: 1,
      IDNo: "10015",
      PractitionerName: "Snow",
      Stock: true,
      Gender: "CA Tax",
      Location: "$200"
    },
    {
      id: 2,
      IDNo: "10015",
      PractitionerName: "Lannister",
      Stock: false,
      Gender: "No Tax",
      Location: "$200"
    },
    {
      id: 3,
      IDNo: "10015",
      PractitionerName: "Lannister",
      Stock: true,
      Gender: "No Tax",
      Location: "$200"
    },
    {
      id: 4,
      IDNo: "10015",
      PractitionerName: "Stark",
      Stock: true,
      Gender: "NY Service Tax",
      Location: "$200"
    },
    {
      id: 5,
      IDNo: "10015",
      PractitionerName: "Targaryen",
      Stock: true,
      Gender: "NY Service Tax",
      Location: "$200"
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
  const handleSearchValue = (event) => {
   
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
      <Box display="flex" sx={{ justifyContent: "end" }}>
        <TextField
          size="small"
          sx={{ mb: 2, mt: 4  , width:"299px"}}
          label="Search employee ID, Name, email"
          onChange={handleSearchValue}
          value={''}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <AttachMoneyIcon />
              </InputAdornment>
            )
          }}
        />
      </Box>
      <Box component="div" sx={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rowsData}
          columns={columnsData}
          pageSize={9}
          rowsPerPageOptions={[10]}
          sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0",borderBottom:"0" }}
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
            hideFooter={true}
          hideFooterPagination={true}
          disableRowSelectionOnClick
          onCellClick={handleRowClick}
        />
      </Box>
    </>
  );
};

PractitionerGridTable.propTypes = propTypes;
PractitionerGridTable.defaultProps = defaultProps;
export default PractitionerGridTable;

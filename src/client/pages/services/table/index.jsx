import React, { useState } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, FormControlLabel, Chip, Typography, Checkbox, IconButton, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useDispatch, useSelector } from "react-redux";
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
  const [rowDetails, setRowDetails] = useState();
  const [age, setAge] = React.useState("");

  const AvailabilityDrop = [
    { key: "1", label: "AVAILABLE", value: true },
    { key: "2", label: "UNAVAILABLE", value: false }
  ];
  const locationTaxData = useSelector((state) => state.locationDefultReducer.taxListing.data);
  console.log("locationTaxData", locationTaxData);
  const onEditDone = (details) => {
    console.log("rowDetails", details);

    const editLocationObj = {
      // Location: rowDetails.row.Location
    };
    console.log("editLocationObj", editLocationObj);
  };
  const onEditClose = () => {
    seteditCheck(false);
    console.log("event");
  };

  console.log("editcheck", editcheck);
  const handleChange = (event) => {
    setAge(event.target.value);
    // seteditCheck(true)
    console.log("event", event.target.value);
  };
  const columnsData = [
    {
      field: "Location",
      headerName: "Location",
      width: 212
    },
    {
      field: "Stock",
      headerName: "Availability",
      width: 130,
      renderCell: (params) => {
        return (
          <Box>
            {editcheck && params.row.id === rowDetails?.id ? (
              <Box>
                <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                  <InputLabel id="demo-simple-select-standard-label">Availability</InputLabel>
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={age}
                    onChange={handleChange}
                    label="Availability"
                  >
                    {AvailabilityDrop &&
                      AvailabilityDrop.map((option) => (
                        <MenuItem key={option.key} value={option.value} sx={{ minWidth: "100%" }}>
                          {option.label}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Box>
            ) : (
              <Box>
                <Chip
                  label={params.row.Stock === true ? "AVAILABLE" : "UNAVAILABLE"}
                  sx={{
                    backgroundColor: (theme) => theme.palette.success.contrastText,
                    color: (theme) => theme.palette.success.main,
                    border: 1,
                    borderColor: (theme) => theme.palette.success.main
                  }}
                ></Chip>
                {/* <Chip
                  label={params.row.Stock === true ? "AVAILABLE" : "UNAVAILABLE"}
                  sx={{
                    backgroundColor: (theme) => theme.palette.error.contrastText,
                    color: (theme) => theme.palette.error.main, border: 1, borderColor: (theme) => theme.palette.error.main
                  }}
                ></Chip> */}
              </Box>
            )}
          </Box>
        );
      }
    },
    {
      field: "Taxgroup",
      headerName: "Tax group",
      width: 150,

      renderCell: (params) => {
        return (
          <Box>
            {params.row.id === rowDetails?.id && editcheck ? (
              <Box>
                <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                  <InputLabel id="demo-simple-select-standard-label">Age</InputLabel>
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={age}
                    onChange={handleChange}
                    label="Age"
                  >
                    {locationTaxData &&
                      locationTaxData.map((option) => (
                        <MenuItem key={option.id} value={option.id} sx={{ minWidth: "100%" }}>
                          {option.name}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Box>
            ) : (
              params.row.Taxgroup
            )}
          </Box>
        );
      }
    },
    {
      field: "Price",
      headerName: "Price",
      width: 100,

      renderCell: (params) => {
        return (
          <Box>
            {params.row.id === rowDetails?.id && editcheck ? (
              <Box>
                <TextField id="outlined-basic" label="Outlined" size="small" variant="outlined" />
              </Box>
            ) : (
              params.row.Price
            )}
          </Box>
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      renderCell: (params) => {
        return (
          <Box>
            {params.row.id === rowDetails?.id && editcheck ? (
              <Box>
                <IconButton onClick={() => onEditDone(params.row)}>
                  <DoneIcon index={params.row} />
                </IconButton>
                <IconButton onClick={() => onEditClose()}>
                  <CloseIcon index={params.row} />
                </IconButton>
              </Box>
            ) : (
              <IconButton>
                <MatEdit index={params.row} />
              </IconButton>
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
      setRowDetails(index);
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
  // const handleRowClick = (e) => {

  //   console.log("getting called", e.field);
  //   setRowDetails(e);
  //   if (e.field !== "actions") {
  //     if (e.field === "Stock" || "Taxgroup" || "Price") {
  //       seteditCheck(true);
  //     } else seteditCheck(false);
  //   }
  //   if (e.field === "Location") {
  //     seteditCheck(false);
  //   }
  // };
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
          // onCellClick={handleRowClick}
        />
      </Box>
    </>
  );
};

LocationGridTable.propTypes = propTypes;
LocationGridTable.defaultProps = defaultProps;
export default LocationGridTable;

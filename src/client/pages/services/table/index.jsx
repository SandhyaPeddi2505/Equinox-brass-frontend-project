import React, { useState, useEffect } from "react";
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
import _ from 'lodash';
import { useTheme } from "@mui/material/styles";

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
  const { locationDetailsData } = props;
  const [editcheck, seteditCheck] = useState(false);
  const [rowDetails, setRowDetails] = useState();
  const [price, setPrice] = React.useState("");
  const [taxes, setSelectedTaxes] = useState("");
  const [availability, setAvailability] = useState("");
  const [isDefault, setIsDefault] = useState(false);
  const AvailabilityDrop = [
    { key: "1", label: "AVAILABLE", value: true },
    { key: "2", label: "UNAVAILABLE", value: false }
  ];
  const theme = useTheme();
  const myConstant = () => {
    setIsDefault(theme.palette.isLocationDefault);
  };

  useEffect(() => {
    myConstant();
  }, []);

  const locationTaxData = useSelector((state) => state.locationDefultReducer.taxListing.data);
  const onEditDone = (details) => {
    const editLocationArray = _.map(locationDetailsData, (obj) => {
      if (obj.locationId === rowDetails.locationId) {
        return {
          ...obj,
          Availability: availability,
          taxGroupId: taxes,
          price: price,
          eventTypeId:5
        };
      }
      return obj;
    });

    console.log('newArray',editLocationArray);
  };

  const onSelectAllHandler = () => {
    const chekAllAvailability = _.map(locationDetailsData, (obj) => {
      return {
        ...obj,
        eventTypeId: 5,
        Availability: true
      };
    });
    console.log("chekAllAvailability", chekAllAvailability);
  };
  const onEditClose = () => {
    seteditCheck(false);
  };

  const handlePriceChange =(event)=>{
    setPrice(event.target.value)
  }
  const handleAvailabilityChange = (event) => {
    setAvailability(event.target.value);
  };
  const handleTaxChange = (event) => {
    setSelectedTaxes(event.target.value);
  };
  const columnsData = [
    {
      field: "Location",
      headerName: "Location",
      width: 212
    },
    {
      field: "Availability",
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
                    value={availability}
                    onChange={handleAvailabilityChange}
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
                {params.row.Availability === true ? (
                  <Chip
                    label="AVAILABLE"
                    sx={{
                      backgroundColor: (theme) => theme.palette.success.contrastText,
                      color: (theme) => theme.palette.success.main,
                      border: 1,
                      borderColor: (theme) => theme.palette.success.main
                    }}
                  ></Chip>
                ) : (
                  <Chip
                    label="UNAVAILABLE"
                    sx={{
                      backgroundColor: (theme) => theme.palette.error.contrastText,
                      color: (theme) => theme.palette.error.main,
                      border: 1,
                      borderColor: (theme) => theme.palette.error.main
                    }}
                  ></Chip>
                )}
              </Box>
            )}
          </Box>
        );
      }
    },
    {
      field: "taxGroupId",
      headerName: "Tax group",
      width: 150,

      renderCell: (params) => {
        return (
          <>
            {params.row.id === rowDetails?.id && editcheck ? (
              <Box>
                <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                  <InputLabel id="demo-simple-select-standard-label">Select Taxes</InputLabel>
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={taxes}
                    onChange={handleTaxChange}
                    label="select Taxes"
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
              <Box>{locationTaxData?.find((e) => e?.id === params?.row.taxGroupId)?.name}</Box>
            )}
          </>
        );
      }
    },
    {
      field: "price",
      headerName: "Price",
      width: 100,

      renderCell: (params) => {
        return (
          <Box>
            {params.row.id === rowDetails?.id && editcheck ? (
              <Box>
                <TextField onChange={(e)=>handlePriceChange(e)} id="outlined-basic" label="Outlined" size="small" variant="outlined" />
              </Box>
            ) : (
              params.row.price
            )}
          </Box>
        );
      }
    },
    isDefault
      ?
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
    }:''
  ];

  const MatEdit = ({ index }) => {
    const handleEditClick = () => {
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
      Location: "Snow",
      Availability: true,
      Taxgroup: "CA Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 2,
      Location: "Lannister",
      Availability: false,
      Taxgroup: "No Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 3,
      Location: "Lannister",
      Availability: true,
      Taxgroup: "No Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 4,
      Location: "Stark",
      Availability: true,
      Taxgroup: "NY Service Tax",
      Price: "$200",
      actions: "+1 335 245 6345",
      city: "Dallas"
    },
    {
      id: 5,
      Location: "Targaryen",
      Availability: true,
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

  return (
    <>
      <Box component="div" sx={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={locationDetailsData}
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

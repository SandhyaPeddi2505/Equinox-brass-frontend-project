import React, { useState, useEffect } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, FormControlLabel, Chip, Typography, Checkbox, IconButton, TextField, FilledInput, InputAdornment } from "@mui/material";
import PropTypes from "prop-types";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useDispatch, useSelector } from "react-redux";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import _ from "lodash";
import { useTheme } from "@mui/material/styles";
import { showSnackBar } from "@redux/slices/global";
import { editLocationDetails } from "@redux/slices/locationDefultSlice";
import { locationDefault } from "@config/app-config";
import { locales } from "@translations";
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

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
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const theme = useTheme();
  const dispatch = useDispatch();
  const [isDefault, setIsDefault] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const { locationDetailsData } = props;
  const [editCheck, setEditCheck] = useState(false);
  const [rowDetails, setRowDetails] = useState();
  const [price, setPrice] = React.useState("");
  const [taxes, setSelectedTaxes] = useState("");
  const [availability, setAvailability] = useState("");
  const [defaultLocations, setDefaultLocations] = useState(locationDetailsData);
  const [dropAvailability, setDropAvailability] = useState();
  const [dropTax, setDropTax] = useState();
  const [textPrice, setTextPrice] = useState();
  const [selectedTaxId, setSelectedTaxId] = useState();
  const myConstant = () => {
    setIsDefault(theme.palette.isLocationDefault);
  };

  useEffect(() => {
    myConstant();
  }, []);

  const AvailabilityDrop = [
    { key: "1", label: locationDefault.AVAILABLE, value: true },
    { key: "2", label: locationDefault.UNAVAILABLE, value: false }
  ];
  const locationTaxData = useSelector((state) => state.locationDefultReducer.taxListing.data.TaxGroup);
  console.log('locationDetailsData', locationDetailsData);
  const onEditDone = (details) => {
    const editLocationArray = _.map(defaultLocations, (locationDetails) => {
      if (locationDetails.locationId === rowDetails.locationId) {
        return {
          ...locationDetails,
          Availability: availability !== "" ? availability : locationDetails.Availability,
          taxGroupId: taxes ? taxes : locationDetails.taxGroupId,
          price: price ? price : locationDetails.price,
          eventTypeId: 5
        };
      }
      return locationDetails;
    });

    // setDropAvailability()
    setDefaultLocations(editLocationArray);
    setPrice("");
    setSelectedTaxes("");
    setAvailability("");
    setEditCheck(false);
    dispatch(editLocationDetails(editLocationArray))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locationDefault.SUCCESS_MESSAGE,
            type: "success"
          })
        );
        setPrice("");
        setSelectedTaxes("");
        setAvailability("");
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const onEditClose = () => {
    setEditCheck(false);
  };

  const onSelectAllHandler = () => {
    const chekAllAvailability = _.map(defaultLocations, (locationData) => {
      return {
        ...locationData,
        eventTypeId: 5,
        Availability: isChecked ? false : true
      };
    });
    setEditCheck(false);
    setIsChecked(!isChecked);
    setDefaultLocations(chekAllAvailability);
    dispatch(editLocationDetails(chekAllAvailability))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locationDefault.SUCCESS_MESSAGE,
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const handlePriceChange = (event) => {
    // setPrice(event.target.value);
    const regex = /^[0-9\b]+$/;
    if (event.target.value === "" || regex.test(event.target.value)) {
      setPrice(event.target.value);
      setTextPrice(event.target.value);
    }
  };
  const handleAvailabilityChange = (event) => {
    setAvailability(event.target.value);

  };
  const handleTaxChange = (event) => {
    setSelectedTaxes(event.target.value);
    setDropTax(event.target.value);
  };
  const columnsData = isDefault
    ? [
      {
        field: "Location",
        headerName: locales[language].LOCATION,
        width: 150
      },
      {
        field: "Availability",
        headerName: " ",
        sortable: false,
        renderHeader: () => (
          <Box>
            {isDefault ? <Checkbox sx={{
              borderRadius: 0, color: "#E4E4E4",
              "&.Mui-checked": {
                color: "#8C71DF"
              }

            }} checked={isChecked} onChange={onSelectAllHandler} /> : ""}
            {locales[language].AVAILABILITY}
          </Box>
        ),
        width: 140,
        sortable: false,
        renderCell: (params) => {
          const availableData = params.row.Availability;
          return (
            <Box>
              {editCheck && params.row.id === rowDetails?.id ? (
                <Box>
                  <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel id="demo-simple-select-standard-label"> {locales[language].AVAILABILITY}</InputLabel>
                    <Select
                      labelId="demo-simple-select-standard-label"
                      id="demo-simple-select-standard"
                      onChange={handleAvailabilityChange}
                      label={locales[language].AVAILABILITY}
                      defaultValue={availableData}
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
                <>
                  <Chip
                    label={availableData === true ? locationDefault.AVAILABLE : locationDefault.UNAVAILABLE}
                    sx={{
                      height: "20px",
                      width: "100px",
                      backgroundColor: (theme) =>
                        availableData === true
                          ? theme.palette.success.contrastText
                          : theme.palette.error.contrastText,
                      color: (theme) =>
                        availableData === true ? theme.palette.success.main : theme.palette.error.main,
                      border: 1,
                      borderColor: (theme) =>
                        availableData === true ? theme.palette.success.main : theme.palette.error.main
                    }}
                  ></Chip>
                </>
              )}
            </Box>
          );
        }
      },
      {
        field: "taxGroupId",
        headerName: locales[language].TAX_GROUP,
        width: 100,

        renderCell: (params) => {
          return (
            <>
              {params.row.id === rowDetails?.id && editCheck ? (
                <Box>
                  <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel id="demo-simple-select-standard-label">{locales[language].SELECT_TAXES}</InputLabel>
                    <Select
                      labelId="demo-simple-select-standard-label"
                      id="demo-simple-select-standard"
                      onChange={handleTaxChange}
                      label={locales[language].SELECT_TAXES}
                      defaultValue={selectedTaxId}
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
        headerName: locales[language].PRICE,
        width: 100,

        renderCell: (params) => {
          return (
            <Box>
              {params.row.id === rowDetails?.id && editCheck ? (
                <Box>
                  <FilledInput
                    // id="filled-adornment-amount"
                    startAdornment={<InputAdornment position="start">$</InputAdornment>}
                    onChange={(e) => handlePriceChange(e)}
                    InputProps={{ inputProps: { min: 0 } }}
                    label={locales[language].PRICE}
                    // size="small"
                    variant="outlined"
                    type="number"
                    value={textPrice}
                  />
                </Box>
              ) : (
                <Typography sx={{
                  paddingTop: "6px"
                }}>
                  <AttachMoneyIcon sx={{ height: "15px" }} />
                  {params.row.price}
                </Typography>
              )}
            </Box>
          );
        }
      },
      {
        field: "actions",
        headerName: locales[language].ACTIONS,
        width: 100,
        renderCell: (params) => {
          return (
            <Box>
              {params.row.id === rowDetails?.id && editCheck ? (
                <Box>
                  <IconButton className="iconButton doneIcon" onClick={() => onEditDone(params.row)}>
                    <DoneIcon index={params.row} />
                  </IconButton>
                  <IconButton className="iconButton cancelIcon" onClick={() => onEditClose()}>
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
    ]
    : [
      {
        field: "Location",
        headerName: locales[language].LOCATION_DEFAULT,
        width: 150
      },
      {
        field: "Availability",
        headerName: " ",
        renderHeader: () => (
          <Box>
            {isDefault ? <Checkbox checked={isChecked} onChange={onSelectAllHandler} /> : ""}
            {locales[language].AVAILABILITY}
          </Box>
        ),
        width: 160,

        renderCell: (params) => {
          const availableData = params.row.Availability;
          return (
            <Box>
              {editCheck && params.row.id === rowDetails?.id ? (
                <Box>
                  <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel id="demo-simple-select-standard-label">{locales[language].AVAILABILITY}</InputLabel>
                    <Select
                      labelId="demo-simple-select-standard-label"
                      id="demo-simple-select-standard"
                      onChange={handleAvailabilityChange}
                      label={locales[language].AVAILABILITY}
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
                <>
                  <Chip
                    label={availableData === true ? locationDefault.AVAILABLE : locationDefault.UNAVAILABLE}
                    sx={{
                      height: "20px",
                      width: "100px",
                      backgroundColor: (theme) =>
                        availableData === true
                          ? theme.palette.success.contrastText
                          : theme.palette.error.contrastText,
                      color: (theme) =>
                        availableData === true ? theme.palette.success.main : theme.palette.error.main,
                      border: 1,
                      borderColor: (theme) =>
                        availableData === true ? theme.palette.success.main : theme.palette.error.main
                    }}
                  ></Chip>
                </>
              )}
            </Box>
          );
        }
      },
      {
        field: "taxGroupId",
        headerName: locales[language].TAX_GROUP,
        width: 150,

        renderCell: (params) => {
          return (
            <>
              {params.row.id === rowDetails?.id && editCheck ? (
                <Box>
                  <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel id="demo-simple-select-standard-label">{locales[language].SELECT_TAXES}</InputLabel>
                    <Select
                      labelId="demo-simple-select-standard-label"
                      id="demo-simple-select-standard"
                      value={taxes}
                      onChange={handleTaxChange}
                      label={locales[language].SELECT_TAXES}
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
        headerName: locales[language].PRICE,
        width: 100,

        renderCell: (params) => {
          return (
            <Box>
              {params.row.id === rowDetails?.id && editCheck ? (
                <Box>
                  <TextField
                    onChange={(e) => handlePriceChange(e)}
                    id="outlined-basic"
                    label="Price"
                    size="small"
                    variant="outlined"
                    type="tel"
                  />
                </Box>
              ) : (
                params.row.price
              )}
            </Box>
          );
        }
      }
    ];

  const MatEdit = ({ index }) => {
    const handleEditClick = () => {
      setEditCheck(true);
      setRowDetails(index);
      setDropAvailability(index.Availability ? "AVAILABLE" : "UNAVAILABLE");
      setDropTax(locationTaxData?.find((e) => e?.id === index.taxGroupId)?.name);
      setTextPrice(index.price);
      setSelectedTaxId(index.taxGroupId);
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
          rows={defaultLocations}
          columns={columnsData}
          pageSize={9}
          rowsPerPageOptions={[10]}
          sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0", borderBottom: 'none', borderTop: 'none' }}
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
        />
      </Box>
    </>
  );
};

LocationGridTable.propTypes = propTypes;
LocationGridTable.defaultProps = defaultProps;
export default LocationGridTable;
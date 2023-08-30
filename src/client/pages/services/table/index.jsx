import "../index.scss";
import { Box, Checkbox, Chip, FilledInput, FormControlLabel, IconButton, TextField, Typography } from "@mui/material";
import { DATE_CONFIG, REGEX, TaxGroup, locationDefault } from "@config/app-config";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
import { editLocationDetails, editLocationRowDetails, fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import { useDispatch, useSelector } from "react-redux";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import PropTypes from "prop-types";
import Select from "@mui/material/Select";
import ServiceStyles from "@pages/services/ServicesStyleConstants";
import _ from "lodash";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { useTheme } from "@mui/material/styles";
import { hasAccess } from "@utils/client";
import { PERMISSIONS } from "@config/app-config";
import { decryptBase64ToJSONArray } from "@utils/common.js";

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
  id: "locationId",
  paginationModel: { page: 0, pageSize: 10 },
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
  const locationDetailsRecord = useSelector((state) => state.locationDefultReducer.LocationListing.data);
  const isloaded = useSelector((state) => state.locationDefultReducer.LocationListing.loading);
  const [isDefault, setIsDefault] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const { locationDetailsData, selectedService } = props;
  const [editCheck, setEditCheck] = useState(false);
  const [rowDetails, setRowDetails] = useState();
  const [price, setPrice] = useState("");
  const [taxes, setSelectedTaxes] = useState("");
  const [availability, setAvailability] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);

  const [defaultLocations, setDefaultLocations] = useState(() => {
    const initialState = locationDetailsData ? locationDetailsData : locationDetailsRecord ? locationDetailsRecord : "";
    return locationDetailsRecord;
  });
  const [textPrice, setTextPrice] = useState();
  const [selectedTaxId, setSelectedTaxId] = useState();
  const myConstant = () => {
    setIsDefault(theme.palette.isLocationDefault);
  };
  let userLocations = [];

  if (!_.isEmpty(localStorage.getItem("userLocationRoles"))) {
    userLocations = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles")) || [];
  }
  useEffect(() => {
    dispatch(fetchLocationDetails(selectedService?.serviceId));
    myConstant();
  }, []);

  const AvailabilityDrop = [
    { key: "1", label: locationDefault.AVAILABLE, value: true },
    { key: "2", label: locationDefault.UNAVAILABLE, value: false }
  ];

  // const locationTaxData = useSelector((state) => state.locationDefultReducer.taxListing.data.TaxGroup);
  const locationTaxData = TaxGroup;

  const onEditDone = (details) => {
    const createdBy = getCachedUser().username;
    const createdOn = moment().format(DATE_CONFIG.DATE_TIME_FORMAT);
    const editLocationArray = _.map(locationDetailsRecord, (locationDetails) => {
      if (locationDetails.locationId === rowDetails.locationId) {
        return {
          ...locationDetails,
          inStock: availability !== "" ? availability : locationDetails.inStock,
          taxGroupId: taxes || locationDetails.taxGroupId,
          basePrice: price || locationDetails.basePrice,
          eventTypeId: selectedService?.serviceId,
          createdOn,
          createdBy
        };
      }
      return locationDetails;
    });

    const singleEditRow = [
      {
        id: details.id,
        eventTypeId: selectedService?.serviceId,
        locationId: details.locationId,
        locationName: details.locationName,
        inStock: availability !== "" ? availability : details.inStock,
        taxGroupId: (taxes && taxes) || details.taxGroupId || 1,
        basePrice: (price && price) || details.basePrice,
        createdOn: createdOn || details.createdOn,
        modifiedOn: details.modifiedOn,
        modifiedBy: details.modifiedBy,
        createdBy
      }
    ];

    setEditCheck(false);
    dispatch(editLocationRowDetails(singleEditRow))
      .unwrap()
      .then((resp) => {
        dispatch(fetchLocationDetails(selectedService?.serviceId));
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_SUCCESS_MESSAGE,
            type: "success"
          })
        );
        setPrice("");
        setSelectedTaxes("");
        setAvailability("");
      })
      .catch((err) => {
        dispatch(fetchLocationDetails(selectedService?.serviceId));
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_ERROR_MESSAGE,
            type: "error"
          })
        );
      });
  };
  const onEditClose = () => {
    setEditCheck(false);
  };

  const onSelectAllHandler = () => {
    setIsDisabled(true);
    const createdOn = moment().format(DATE_CONFIG.DATE_TIME_FORMAT);
    const createdBy = getCachedUser().username;
    const chekAllAvailability = _.map(locationDetailsRecord, (locationData) => {
      return {
        ...locationData,
        eventTypeId: selectedService?.serviceId,
        inStock: !isChecked,
        createdOn: createdOn || details.createdOn,
        createdBy
      };
    });

    setEditCheck(false);
    setIsChecked(!isChecked);
    dispatch(editLocationDetails(chekAllAvailability))
      .unwrap()
      .then((resp) => {
        dispatch(fetchLocationDetails(selectedService?.serviceId))
          .unwrap()
          .then((newresp) => {})
          .catch((err) => {
            dispatch(
              showSnackBar({
                open: true,
                message: locales[language].LOCATION_ERROR_MESSAGE,
                type: "error"
              })
            );
          });
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_SUCCESS_MESSAGE,
            type: "success"
          })
        );
        setIsDisabled(false);
      })
      .catch((err) => {
        dispatch(fetchLocationDetails(selectedService?.serviceId))
          .unwrap()
          .then((newresp) => {})
          .catch((err) => {
            dispatch(
              showSnackBar({
                open: true,
                message: locales[language].LOCATION_ERROR_MESSAGE,
                type: "error"
              })
            );
          });
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_ERROR_MESSAGE,
            type: "error"
          })
        );
        setIsDisabled(false);
      });
  };
  const handlePriceChange = (event) => {
    const regex = REGEX.NUMERICVALUE;
    if (regex.test(event.target.value) || event.target.value === "") {
      setPrice(event.target.value);
      setTextPrice(event.target.value);
    }
  };
  const handleAvailabilityChange = (event) => {
    setAvailability(event.target.value);
  };
  const handleTaxChange = (event) => {
    setSelectedTaxes(event.target.value);
  };
  const columnsData =
    isDefault || hasAccess(PERMISSIONS.ManageSKULocations, userLocations)
      ? [
          {
            field: "locationName",
            renderHeader: () => <Box sx={ServiceStyles().tableHead}>{locales[language].LOCATION}</Box>,
            width: 130
          },
          {
            field: "inStock",
            headerName: " ",
            sortable: false,
            renderHeader: () => (
              <Box sx={ServiceStyles().tableHead}>
                {isDefault ? (
                  <Checkbox
                    sx={ServiceStyles().checkBoxMeta}
                    checked={isChecked}
                    onChange={onSelectAllHandler}
                    disabled={isDisabled}
                  />
                ) : (
                  ""
                )}
                {locales[language].AVAILABILITY}
              </Box>
            ),
            width: 135,
            sortable: false,
            renderCell: (params) => {
              const availableData = params.row.inStock;
              return (
                <Box>
                  {editCheck && params.row.locationId === rowDetails?.locationId ? (
                    <Box>
                      <FormControl variant="standard" sx={ServiceStyles().serviceAvailablityData}>
                        <InputLabel id="demo-simple-select-standard-label">
                          {" "}
                          {locales[language].AVAILABILITY}
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-standard-label"
                          id="demo-simple-select-standard"
                          onChange={handleAvailabilityChange}
                          label={locales[language].AVAILABILITY}
                          defaultValue={availableData ? availableData : false}
                          sx={ServiceStyles().serviceAvailablitySelect}
                        >
                          {AvailabilityDrop &&
                            AvailabilityDrop.map((option) => (
                              <MenuItem key={option.key} value={option.value} sx={ServiceStyles().availabilityDrop}>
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
            renderHeader: () => <Box sx={ServiceStyles().tableHead}>{locales[language].TAX_GROUP}</Box>,
            width: 100,

            renderCell: (params) => {
              return (
                <>
                  {params.row.locationId === rowDetails?.locationId && editCheck ? (
                    <Box>
                      <FormControl variant="standard" sx={ServiceStyles().taxGroupIdStyle}>
                        <InputLabel id="demo-simple-select-standard-label">{locales[language].SELECT_TAXES}</InputLabel>
                        <Select
                          labelId="demo-simple-select-standard-label"
                          id="demo-simple-select-standard"
                          onChange={handleTaxChange}
                          label={locales[language].SELECT_TAXES}
                          defaultValue={selectedTaxId ? selectedTaxId : 1}
                          sx={ServiceStyles().serviceAvailablitySelect}
                        >
                          {locationTaxData &&
                            locationTaxData?.map((option) => (
                              <MenuItem key={option.id} value={option.id} sx={ServiceStyles().locationTaxDataStyle}>
                                {option.name}
                              </MenuItem>
                            ))}
                        </Select>
                      </FormControl>
                    </Box>
                  ) : (
                    <Box>
                      {locationTaxData?.find((e) => e?.id == params?.row.taxGroupId)?.name || params?.row.taxGroupId}
                    </Box>
                  )}
                </>
              );
            }
          },
          {
            field: "basePrice",
            renderHeader: () => <Box sx={ServiceStyles().tableHead}>{locales[language].PRICE}</Box>,
            width: 100,

            renderCell: (params) => {
              return (
                <Box>
                  {params.row.locationId == rowDetails?.locationId && editCheck ? (
                    <Box>
                      <FilledInput
                        sx={ServiceStyles().priceStyle}
                        startAdornment={<AttachMoneyIcon sx={ServiceStyles().StyleTypographyDoller}></AttachMoneyIcon>}
                        onChange={(e) => handlePriceChange(e)}
                        InputProps={{ inputProps: { min: 0 } }}
                        label={locales[language].PRICE}
                        variant="outlined"
                        type="text"
                        value={textPrice}
                      />
                    </Box>
                  ) : (
                    <Typography sx={ServiceStyles().priceStyleTypography}>
                      <AttachMoneyIcon sx={ServiceStyles().priceStyleTypographyDoller} />
                      {params.row.basePrice}
                    </Typography>
                  )}
                </Box>
              );
            }
          },
          {
            field: "actions",
            renderHeader: () => <Box sx={ServiceStyles().tableHead}>{locales[language].ACTIONS}</Box>,
            width: 100,
            renderCell: (params) => {
              return (
                <Box>
                  {params.row.locationId === rowDetails?.locationId && editCheck ? (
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
            field: "locationName",
            renderHeader: () => <Box sx={ServiceStyles().locationDefaultHeader}>{locales[language].LOCATION}</Box>,
            headerAlign: "left",
            minWidth: 150,
            flex: 1,
            align: "left"
          },
          {
            field: "inStock",
            headerName: " ",
            headerAlign: "left",
            minWidth: 150,
            flex: 1,
            align: "left",
            renderHeader: () => (
              <Box sx={ServiceStyles().locationDefaultHeader}>
                {isDefault ? <Checkbox checked={isChecked} onChange={onSelectAllHandler} /> : ""}
                {locales[language].AVAILABILITY}
              </Box>
            ),
            width: 160,

            renderCell: (params) => {
              const availableData = params.row.inStock;
              return (
                <Box>
                  {editCheck && params.row.locationId === rowDetails?.locationId ? (
                    <Box>
                      <FormControl variant="standard" sx={ServiceStyles().stdAvailablityData}>
                        <InputLabel id="demo-simple-select-standard-label">{locales[language].AVAILABILITY}</InputLabel>
                        <Select
                          labelId="demo-simple-select-standard-label"
                          id="demo-simple-select-standard"
                          onChange={handleAvailabilityChange}
                          label={locales[language].AVAILABILITY}
                        >
                          {AvailabilityDrop &&
                            AvailabilityDrop.map((option) => (
                              <MenuItem key={option.key} value={option.value} sx={ServiceStyles().locationTaxDataStyle}>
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
            renderHeader: () => <Box sx={ServiceStyles().locationDefaultHeader}>{locales[language].TAX_GROUP}</Box>,

            width: 150,

            renderCell: (params) => {
              return (
                <>
                  {params.row.locationId === rowDetails?.locationId && editCheck ? (
                    <Box>
                      <FormControl variant="standard" sx={ServiceStyles().stdAvailablityData}>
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
                              <MenuItem key={option.id} value={option.id} sx={{ minWidth: "100%", fontSize: "12px" }}>
                                {option.name}
                              </MenuItem>
                            ))}
                        </Select>
                      </FormControl>
                    </Box>
                  ) : (
                    <Box>
                      {locationTaxData?.find((e) => e?.id == params?.row.taxGroupId)?.name || params?.row.taxGroupId}
                    </Box>
                  )}
                </>
              );
            }
          },
          {
            field: "basePrice",
            renderHeader: () => <Box sx={ServiceStyles().locationDefaultHeader}>{locales[language].PRICE}</Box>,

            width: 100,

            renderCell: (params) => {
              return (
                <>
                  {params.row.locationId === rowDetails?.locationId && editCheck ? (
                    <>
                      <TextField
                        onChange={(e) => handlePriceChange(e)}
                        id="outlined-basic"
                        label="Price"
                        size="small"
                        variant="outlined"
                        type="tel"
                      />
                    </>
                  ) : (
                    <Box>
                      <AttachMoneyIcon size="inherit" sx={{ fontSize: "inherit" }}></AttachMoneyIcon>
                      {params.row.basePrice}
                    </Box>
                  )}
                </>
              );
            }
          }
        ];

  const MatEdit = ({ index }) => {
    const handleEditClick = () => {
      setEditCheck(true);
      setRowDetails(index);
      setTextPrice(index.basePrice);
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
      <Box component="div" sx={{ height: 600, width: "100%" }}>
        {locationDetailsRecord ? (
          <DataGrid
            rows={locationDetailsRecord}
            loading={isloaded}
            columns={columnsData}
            pageSize={9}
            rowsPerPageOptions={[10]}
            sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0", borderBottom: "none", borderTop: "none" }}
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
        ) : (
          <Typography variant="h5" mt="25px" align="center">
            {locales[language].DATA_NOT_FOUND}
          </Typography>
        )}
      </Box>
    </>
  );
};

LocationGridTable.propTypes = propTypes;
LocationGridTable.defaultProps = defaultProps;
export default LocationGridTable;

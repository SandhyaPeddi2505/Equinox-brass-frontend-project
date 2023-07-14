import { useDispatch, useSelector } from "react-redux";
import React, { useState } from "react";
import CommonStyleConstants from "@components/CommonStyleConstants";
import moment from "moment";
import SearchIcon from "@mui/icons-material/Search";
import { showSnackBar } from "@redux/slices/global";
import { successMessage } from "@config/app-config";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import TuneIcon from "@mui/icons-material/Tune";
import { updateServices } from "@redux/slices/technicianSlice";
import ServicesTreeView from "@pages/practitioner/common/servicesTreeView";
import { findServiceElementId, getAllFathers } from "@utils/appointment";
import SearchInput from "@pages/appointment/components/searchInput";
import { isEmpty } from "lodash";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  Grid,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Typography
} from "@mui/material";
import { locales } from "@translations";
const PractitionerServices = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [expanded, setExpanded] = useState([]);
  const [searchParam, setSearchParam] = useState(null);
  const dispatch = useDispatch();
  const { technicianDetails, selectedLocation, getTechniciansData, isLoading, setIsLoading, data } = props;
  const getSelectedIds = () => {
    const selectedLoc = technicianDetails?.locations?.filter((loc) => {
      if (String(loc.id) === String(selectedLocation)) {
        return loc;
      }
    });
    const selected = [];
    if (selectedLoc?.length !== 0) {
      selectedLoc &&
        selectedLoc[0].services?.map((ser) => {
          ser.subGroup.map((s) => {
            const numericId = Number(s.id);
            selected.push({ id: numericId });
          });
        });
    }
    return selected;
  };
  // const array = [{id:""}, {id=""}]
  const selectedIds = getSelectedIds();
  const uniqueIds = [...new Set(selectedIds)];
  const saveCompleData = (data, services) => {
    setIsLoading(true);
    const payload = [];
    services?.map((service) => {
      const serviceGroupId = service.serviceGroupId;
      const selectedServiceIds = [];
      service?.services?.map((subGroup) => {
        data?.map((id) => {
          if (id === subGroup.id) {
            selectedServiceIds.push(id);
          }
        });
      });
      if (selectedServiceIds.length > 0) {
        payload.push({ serviceGroupId, selectedServiceIds });
      }
    });
    const finalPayload = {
      employeeId: technicianDetails?.employeeId,
      locationId: selectedLocation,
      services: payload,
      createdBy: "string",
      createdOn: moment.utc(moment().utc()).format(),
      modifiedOn: moment.utc(moment().utc()).format(),
      modifiedBy: "string"
    };
    dispatch(updateServices(finalPayload))
      .unwrap()
      .then((response) => {
        getTechniciansData(true);
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.employeeDetailsUpdate,
            type: "success"
          })
        );
      })
      .catch((err) => {
        getTechniciansData(true);
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const handleServiceGroup = (data, service) => {
    console.log(data.target.value, service, data.target.checked);
  };

  const getAllServices = () => {
    let services = [];
    data?.data?.map((dt) => {
      services = services.concat(dt.services);
    });
    return services;
  };

  const handleSearch = (value) => {
    let nodeIds = [];
    const allServices = getAllServices();
    if (value) {
      const listOfIds = findServiceElementId(value, allServices);
      // Collecting all parent ID's to expand the tree
      nodeIds = nodeIds.concat(listOfIds.map((item) => item.parentServiceId));
      getAllFathers(nodeIds[0], allServices, nodeIds);
    }
    setExpanded(nodeIds);

    setSearchParam(value);
  };
  const isServiceGroupSearched = (grpName) => {
    return !searchParam || grpName?.toLowerCase().includes(searchParam?.toLowerCase());
  };
  const isServiceAvailable = (services, serviceAvialability, grpId) => {
    // if (services?.length) {
    //   services.forEach((item) => {
    //     console.log("Services", item, expanded);
    //     if (expanded.includes(item.id)) {
    //       console.log("success");
    //       serviceAvialability.push(grpId);
    //       return true;
    //     } else if (item.services?.length) {
    //       console.log("recursion");
    //       isServiceAvailable(item.services, serviceAvialability);
    //     }
    //   });
    // }
    let isAvailable = false;
    services.map((ser) => {
      if (expanded.some((ex) => ex === ser.parentServiceId)) {
        if (ser.parentServiceId === 0) {
          isAvailable = ser.name.toLowerCase().includes(searchParam.toLowerCase());
        } else {
          isAvailable = true;
        }
      } else if (services?.services?.length > 0) {
        isServiceAvailable(services?.services);
      }
    });
    return isAvailable;
  };
  const serviceAvialability = [];
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedFilterIds, setSelected] = React.useState([]);
  // ON FILTER BUTTON CLICK
  const showHideFilter = (e) => {
    setAnchorEl(e.currentTarget);
  };
  // FILTER BUTTON CLOSE
  const handleClose = () => setAnchorEl(null);
  const filterVisibleState = Boolean(anchorEl);
  const showHideFilterCheckBoxClick = (e) => {
    console.log(e.target.id, e.target.checked);
    if (e.target.checked) {
      console.log("checked");
      selectedFilterIds.push(e.target.id);
      setSelected([...selectedFilterIds]);
    } else {
      const newSelected = [];
      selectedFilterIds.forEach((id) => {
        if (id !== event.target.id) {
          newSelected.push(id);
        }
      });
      setSelected([...newSelected]);
    }
  };
  console.log(selectedFilterIds);
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
        <TextField
          size="small"
          placeholder={locales[language].SEARCH_SERVICES}
          sx={{ justifyContent: "end", width: "250px" }}
          label={locales[language].SEARCH_SERVICES}
          onChange={(e) => handleSearch(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />{" "}
        <Button
          id="basic-button"
          size="medium"
          aria-controls={filterVisibleState ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={filterVisibleState ? "true" : undefined}
          sx={CommonStyleConstants().filterButton}
          onClick={showHideFilter}
        >
          <TuneIcon sx={{ color: (theme) => theme.palette.button.main }} /> {locales[language].FILTER}
          <KeyboardArrowDownIcon sx={{ color: (theme) => theme.palette.background.filterColor }} />
        </Button>
        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={filterVisibleState}
          onClose={handleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button"
          }}
        >
          {!isEmpty(data?.data) &&
            data?.data?.map(({ serviceGroupId, serviceGroupName }) => {
              return (
                <MenuItem
                  sx={{
                    backgroundColor: (theme) => theme.palette.button.backgroundFilterList
                  }}
                  key={serviceGroupId}
                >
                  <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>
                    <Checkbox
                      sx={{
                        borderRadius: 0,
                        color: "#E4E4E4",
                        "&.Mui-checked": { color: "#8C71DF" }
                      }}
                      id={serviceGroupId}
                      onClick={(e) => showHideFilterCheckBoxClick(e)}
                      defaultChecked={selectedIds.includes(serviceGroupId)}
                    />
                    {serviceGroupName}
                  </Box>
                </MenuItem>
              );
            })}
        </Menu>
      </Box>

      {/* <Box position="relative"> */}
      <Grid container x={CommonStyleConstants().gridContainer} spacing={3}>
        {data?.data?.map((grp) => {
          return (
            <>
              <Grid item md={6}>
                <Box>
                  {(isServiceGroupSearched(grp.serviceGroupName) || isServiceAvailable(grp.services)) && (
                    <Typography sx={CommonStyleConstants().checkBoxGroupName}>{grp.serviceGroupName}</Typography>
                  )}

                  <ServicesTreeView
                    treeData={grp.services}
                    serviceSelection={selectedIds}
                    handleServiceGroup={handleServiceGroup}
                    expanded={expanded}
                    searchParam={isServiceGroupSearched(grp.serviceGroupName) ? null : searchParam}
                    setExpanded={setExpanded}
                    selectedGroupId={grp.serviceGroupId}
                    serviceGroupName={grp.serviceGroupName}
                  />
                </Box>
              </Grid>
            </>
          );
        })}
        <Grid item md={12}>
          <Toolbar sx={CommonStyleConstants().saveChangesButtonDiv}>
            <Button sx={CommonStyleConstants().cancelButton} color="info" type="button">
              {locales[language].CANCEL}
            </Button>
            <Button sx={CommonStyleConstants().saveChangesButton}>Save</Button>
          </Toolbar>
        </Grid>
      </Grid>
    </>
  );
};

export default PractitionerServices;

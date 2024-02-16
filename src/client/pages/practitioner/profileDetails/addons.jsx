import {
  Box,
  Button,
  Checkbox,
  Grid,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { findServiceElementId, getAllFathers } from "@utils/appointment";
import { useDispatch, useSelector } from "react-redux";

import CommonStyleConstants from "@components/CommonStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import ServicesTreeViewAddon from "@pages/practitioner/common/servicesTreeViewAddon";
import filterIcon from "@assets/images/svg/filter-icon.svg";
import { getCachedUser } from "@config/msal-auth";
import { isEmpty } from "lodash";
import { locales } from "@translations";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { successMessage } from "@config/app-config";
import { updateServices } from "@redux/slices/technicianSlice";

const getSelectedIds = (technicianDetails, selectedLocation) => {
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

const PractitionerAddons = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [expanded, setExpanded] = useState([]);
  const [searchParam, setSearchParam] = useState(null);
  const dispatch = useDispatch();
  const { technicianDetails, selectedLocation, getTechniciansData, isLoading, setIsLoading, data , setSelectedLocation} = props;
  const [selectedIds, setSelectedIds] = useState(() => {
    const selected = getSelectedIds(technicianDetails, selectedLocation);
    return selected;
  });
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  useEffect(() => {
    setSelectedIds(getSelectedIds(technicianDetails, selectedLocation));
  }, [technicianDetails]);

  const handleServiceGroup = (e, service) => {
    if (!showSaveButton) setShow(true);
    if (e.target.checked) {
      selectedIds.push({ id: Number(service.id) });
      setSelectedIds([...selectedIds]);
    } else {
      const newSelected = [];
      selectedIds.forEach((sel) => {
        if (Number(sel.id) !== Number(service.id)) {
          newSelected.push({ id: Number(sel.id) });
        }
      });
      setSelectedIds([...newSelected]);
    }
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
  const isServiceAvailable = (services) => {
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
    if (e.target.checked) {
      selectedFilterIds.push(Number(e.target.id));
      setSelected([...selectedFilterIds]);
    } else if (!e.target.checked) {
      const newSelected = [];
      selectedFilterIds.forEach((id) => {
        if (Number(id) !== Number(e.target.id)) {
          newSelected.push(Number(id));
        }
      });
      setSelected([...newSelected]);
    }
  };

  const getSelectedServiceIds = (data) => {
    const ids = [];
    data?.map((dt) => {
      const grpServiceIds = [];
      dt?.services?.length > 0 &&
        dt.services.map((s) => {
          if (selectedIds.some((sel) => sel?.id === s?.id)) grpServiceIds.push(s?.id);
          s?.services?.length > 0 &&
            s.services.map((ss) => {
              if (selectedIds.some((sel) => sel.id === ss.id)) grpServiceIds.push(ss.id);
              ss?.services?.length > 0 &&
                ss.services.map((sss) => {
                  if (selectedIds.some((sel) => sel.id === sss.id)) grpServiceIds.push(sss.id);
                });
            });
        });
      ids.push({
        serviceGroupId: dt.serviceGroupId,
        selectedServiceIds: [...new Set(grpServiceIds)]
      });
    });
    return ids;
  };
  const saveData = () => {
    setIsLoading(true);
    const servicesData = getSelectedServiceIds(data?.data);
    const finalPayload = {
      employeeId: technicianDetails?.employeeId,
      locationId: parseInt(selectedLocation),
      services: servicesData,
      createdBy,
      createdOn: moment.utc(moment().utc()).format(),
      modifiedOn: moment.utc(moment().utc()).format(),
      modifiedBy: createdBy
    };
    dispatch(updateServices(finalPayload))
      .unwrap()
      .then((response) => {
        getTechniciansData(true);
        setIsLoading(false);
        setSelectedLocation(selectedLocation);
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
  const cancel = () => {
    setShow(false);
    const initialIds = getSelectedIds(technicianDetails, selectedLocation);
    setSelectedIds(initialIds);
  };
  const [showSaveButton, setShow] = useState(false);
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
                <SearchIcon sx={{ fontSize: "16px" }} />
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
          <img src={filterIcon} style={{ marginLeft: "4px" }} /> {locales[language].FILTER}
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
          sx={{
            ".MuiMenu-paper": {
              backgroundColor: "#fff"
            }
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
                      defaultChecked={selectedFilterIds.includes(serviceGroupId)}
                    />
                    {serviceGroupName}
                  </Box>
                </MenuItem>
              );
            })}
        </Menu>
      </Box>
      <Grid container x={CommonStyleConstants().gridContainer} spacing={3}>
        {data?.data?.map((grp) => {
          return (
            <>
              {(selectedFilterIds.length === 0 ||
                (selectedFilterIds.length > 0 && selectedFilterIds.includes(grp.serviceGroupId))) && (
                <Grid item md={6}>
                  <Box>
                    {(isServiceGroupSearched(grp.serviceGroupName) || isServiceAvailable(grp.services)) && (
                      <Typography sx={CommonStyleConstants().checkBoxGroupName}>{grp.serviceGroupName}</Typography>
                    )}
                    
                    <ServicesTreeViewAddon
                      treeData={grp.services}
                      serviceSelection={selectedIds}
                      handleServiceGroup={handleServiceGroup}
                      expanded={expanded}
                      searchParam={isServiceGroupSearched(grp.serviceGroupName) ? null : searchParam}
                      setExpanded={setExpanded}
                      selectedGroupId={grp.serviceGroupId}
                      serviceGroupName={grp.serviceGroupName}
                      isDisableFormValues={false}
                    />
                  </Box>
                </Grid>
              )}
            </>
          );
        })}
        {showSaveButton && (
          <Grid item md={12}>
            <Toolbar sx={CommonStyleConstants().saveChangesButtonDiv}>
              <Button
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1,
                  m: 1,
                  textTransform: "capitalize",
                  padding: "8px 18px"
                }}
                onClick={cancel}
                color="info"
                type="button"
              >
                {locales[language].CANCEL}
              </Button>
              <Button sx={CommonStyleConstants().saveChangesButton} onClick={saveData}>
                Save
              </Button>
            </Toolbar>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default PractitionerAddons;

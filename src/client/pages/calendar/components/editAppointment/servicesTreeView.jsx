import "../../index.scss";

import { Box, FormControl, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { ChevronRight, ExpandMore } from "@mui/icons-material";
import { TreeItem, TreeView } from "@mui/lab";

import React from "react";
import { SERVICE_TYPES } from "@config/app-config";
import { getAllChild } from "@utils/appointment";
import { useSelector } from "react-redux";
import { Controller } from "react-hook-form";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { getServiceBasedOnId } from "@utils/appointment";
import CustomTooltip from "../../../appointment/components/tootlTip";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import { locales } from "@translations";
import { isEmpty as _isEmpty } from "lodash";

function ServicesTreeView({
  expanded,
  treeData,
  setExpanded,
  searchParam,
  selectedGroupId,
  isDisableFormValues,
  control,
  selectedService,
  setSelectedServiceData,
  servicesByLocation,
  isServiceOrAddonAvailableInPackages
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  // searching if service is available in nested services or not
  const isNodeAvailable = (searchParam, node) => {
    if (node?.isServiceGroup || node?.eventServiceType === SERVICE_TYPES.REGULAR) {
      if (searchParam) {
        return node?.name?.includes(searchParam) || getAllChild([node], searchParam)?.length;
      }
      return !searchParam && node?.serviceGroupId === selectedGroupId;
    }
    return false;
  };
  const handleExpandClick = (serviceId) => {
    if (expanded.includes(serviceId)) {
      setExpanded((prevExpandedNodes) => prevExpandedNodes.filter((id) => ![serviceId].includes(id)));
    } else {
      setExpanded((prev) => [...prev].concat(serviceId));
    }
  };

  const renderTree = (nodes) => {
    const isDisabled = nodes?.isServiceGroup || isDisableFormValues;
    return (
      <TreeItem
        key={nodes?.eventTypeId}
        nodeId={nodes?.eventTypeId}
        onClick={() => handleExpandClick(nodes?.eventTypeId)}
        label={
          <Box sx={{ pointerEvents: isDisabled ? "none" : "", display: "flex" }}>
            <FormControl>
              <Controller
                name="service"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <RadioGroup aria-labelledby="demo-radio-buttons-group-label" {...field}>
                    {" "}
                    <FormControlLabel
                      sx={{ ...DialogStyles().radioLabel, display: "flex" }}
                      control={
                        <Radio
                          onChange={(e) => {
                            setSelectedServiceData({
                              ...getServiceBasedOnId(servicesByLocation, Number(e?.target?.value)),
                              parentServiceName: getServiceBasedOnId(servicesByLocation, Number(nodes?.parentServiceId))
                                ?.displayName,
                              rate: nodes?.unitCostBeforeTax,
                              isServicePackage: !_isEmpty(isServiceOrAddonAvailableInPackages(nodes?.eventCode))
                            });
                          }}
                          checked={nodes?.isServiceGroup || nodes?.eventTypeId === Number(selectedService)}
                          sx={nodes?.isServiceGroup ? AppointmentStyles().disabledCheckBoxStyle : {}}
                        />
                      }
                      label={nodes?.displayName || nodes?.name}
                      value={nodes?.eventTypeId}
                    />
                  </RadioGroup>
                )}
              />
            </FormControl>
            {isServiceOrAddonAvailableInPackages(nodes?.eventCode) && (
              <CustomTooltip
                title={locales[language].PART_OF_PACKAGE}
                placement="right"
                size="lg"
                variant="outline"
                color=""
              >
                <img src={ServiceToolTipIcon} style={AppointmentStyles().serviceToolTipIcon} />
              </CustomTooltip>
            )}
          </Box>
        }
      >
        {Array.isArray(nodes?.services)
          ? nodes?.services?.map((node) => {
              if (isNodeAvailable(searchParam, node)) {
                return renderTree(node);
              }
            })
          : null}
      </TreeItem>
    );
  };
  return (
    <TreeView
      defaultCollapseIcon={<ExpandMore />}
      defaultExpandIcon={<ChevronRight />}
      expanded={expanded}
      sx={{ maxHeight: "270px", overflow: "auto" }}
    >
      {treeData.map((node) => {
        if (isNodeAvailable(searchParam, node)) {
          return renderTree(node);
        }
      })}
    </TreeView>
  );
}

export default ServicesTreeView;

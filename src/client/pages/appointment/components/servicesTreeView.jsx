import React from "react";
import { TreeItem, TreeView } from "@mui/lab";
import { ChevronRight, ExpandMore } from "@mui/icons-material";
import { Checkbox } from "@mui/material";

function ServicesTreeView({
  expanded,
  serviceSelection,
  handleServiceGroup,
  treeData,
  setExpanded,
  selectedGroupId,
  serviceGroupName
}) {
  const handleExpandClick = (event, serviceId) => {
    // prevent the click event from propagating to the checkbox
    // event.stopPropagation();
    if (expanded.includes(serviceId)) {
      setExpanded((prevExpandedNodes) => prevExpandedNodes.filter((id) => ![serviceId].includes(id)));
    } else {
      setExpanded((prev) => [...prev].concat(serviceId));
    }
  };
  const renderTree = (nodes) => (
    <TreeItem
      key={nodes.serviceId}
      nodeId={nodes.serviceId}
      onClick={(e) => handleExpandClick(e, nodes.serviceId)}
      label={
        <>
          <Checkbox
            checked={
              serviceSelection?.length
                ? Boolean(serviceSelection.find((e) => e.serviceId === nodes.serviceId)?.serviceId)
                : false
            }
            tabIndex={-1}
            disableRipple
            onClick={(event) => {
              handleServiceGroup(event, {
                ...nodes,
                serviceGroupName
              });
            }}
          />
          {nodes.serviceName}
        </>
      }
    >
      {Array.isArray(nodes.services) ? nodes.services.map((node) => renderTree(node)) : null}
    </TreeItem>
  );
  return (
    <TreeView
      multiSelect
      defaultCollapseIcon={<ExpandMore />}
      defaultExpandIcon={<ChevronRight />}
      selected={serviceSelection}
      expanded={expanded}
    >
      {treeData.map((node) => renderTree(node))}
    </TreeView>
  );
}

export default ServicesTreeView;

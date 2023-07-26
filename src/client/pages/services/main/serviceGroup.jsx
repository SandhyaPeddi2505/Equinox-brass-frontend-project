import React, { useEffect, useState } from "react";
import { Box, Button, Typography, Tab } from "@mui/material";
import { useSelector } from "react-redux";
import Tabs, { tabsClasses } from "@mui/material/Tabs";
import Icons from "@assets/images/icons";
import { get, find as _find } from "lodash";
import { locales } from "@translations";
import EditServiceGroupDialog from "../dialog/editServiceGroup";
import ServiceGroupDialog from "../dialog/addNewServiceGroup";
import ServiceStyles from "../ServicesStyleConstants";
import EditIcon from "@assets/images/svg/editAction.svg";

function ServiceGroup(props) {
  const {
    serviceData,
    getSelectedGroupId,
    setRefreshServiceGroup,
    getSelectedGroupName,
    setSelectedGroupId,
    selectedGroupId
  } = props;
  const [open, setOpen] = useState(false);
  const [editDialogOpen, setEditOpen] = useState(false);
  const [editData, setEditData] = useState({});

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const count = serviceData?.length;

  useEffect(() => {
    setSelectedGroupId(get(serviceData[0], "serviceGroupId"));
  }, []);

  useEffect(() => {
    !selectedGroupId && setSelectedGroupId(get(serviceData[0], "serviceGroupId"));
  }, [selectedGroupId]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const getGroupData = (grpName, id) => {
    getSelectedGroupName(grpName);
    getSelectedGroupId(id);
    setSelectedGroupId(id);
  };

  const openEditDialog = (service) => {
    setEditData(service);
    setEditOpen(true);
  };

  const getGroupIconURL = (groupIconName = "na") => {
    const icn = _find(Icons, { name: groupIconName.toLowerCase() });
    return icn ? icn.url : "";
  };

  return (
    <>
      <Box sx={{ display: "flex", marginBottom: "18px" }}>
        <Tabs
          value={false}
          variant="scrollable"
          scrollButtons
          aria-label="visible arrows tabs example"
          sx={{
            flexGrow: 1,
            maxWidth: { xs: 700, sm: 700, lg: "100%" },
            paddingTop: "0",
            paddingBottom: "0",
            [`& .${tabsClasses.scrollButtons}`]: {
              color: "#FFF",
              width: "20px",
              height: "20px",
              margin: "13px",
              borderRadius: "50%",
              backgroundColor: "#8C71DF",
              "&.Mui-disabled": { opacity: 0 },
              display: count <= 4 ? "none" : "block"
            }
          }}
        >
          {serviceData?.length === 0 ? (
            <Typography variant="body2" sx={{ padding: "0 26px" }}>
              {locales[language].GROUPS_NOT_AVAILABLES}
            </Typography>
          ) : (
            serviceData?.length &&
            serviceData?.map((serviceGrp, index) => {
              const IconURL = getGroupIconURL(serviceGrp.iconURL ? serviceGrp.iconURL : "");

              return (
                <Tab
                  onClick={() => {
                    getGroupData(serviceGrp.serviceGroupName, serviceGrp.serviceGroupId);
                  }}
                  sx={
                    selectedGroupId === serviceGrp.serviceGroupId
                      ? ServiceStyles().activeServiceGroup
                      : ServiceStyles().deactiveServiceGroup
                  }
                  icon={
                    <Box sx={{ display: "flex" }}>
                      {IconURL && <img src={IconURL} alt="" />}
                      <Typography
                        variant="body2"
                        sx={
                          selectedGroupId === serviceGrp.serviceGroupId
                            ? ServiceStyles().selectedGroupText
                            : ServiceStyles().unSelectedGroupText
                        }
                      >
                        {serviceGrp.serviceGroupName}
                      </Typography>
                      {serviceGrp.serviceGroupId === selectedGroupId ? (
                        <img
                          src={EditIcon}
                          alt=""
                          style={ServiceStyles().selectedGroupEditIcon}
                          onClick={() => {
                            openEditDialog(serviceGrp);
                          }}
                        />
                      ) : null}
                    </Box>
                  }
                  key={index}
                ></Tab>
              );
            })
          )}
        </Tabs>
        <Button type="submit" sx={ServiceStyles().serviceGroupAddButton} onClick={handleClickOpen}>
          + {locales[language].ADD_NEW_SERVICE_GROUP}
        </Button>
      </Box>
      <ServiceGroupDialog
        open={open}
        setopen={setOpen}
        setRefreshServiceGroup={setRefreshServiceGroup}
      ></ServiceGroupDialog>
      <EditServiceGroupDialog
        open={editDialogOpen}
        seteditopen={setEditOpen}
        editdata={editData}
        setRefreshServiceGroup={setRefreshServiceGroup}
        setSelectedGroupId={setSelectedGroupId}
      ></EditServiceGroupDialog>
    </>
  );
}

export default ServiceGroup;

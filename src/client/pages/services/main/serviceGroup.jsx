import React, { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { REDUX_KEYS } from "@config/app-config";
import ServiceGroupDialog from "../dialog/addNewServiceGroup";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Icons from "@assets/images/icons";
import Tabs, { tabsClasses } from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import EditServiceGroupDialog from "../dialog/editServiceGroup";

function ServiceGroup(props) {
  const { getname } = props;
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const [open, setOpen] = useState(false);
  const [editDialogOpen, setEditOpen] = useState(false);
  const [editData, setEditData] = useState({});
  const [selectedGroupId, setSelectedGroupId] = useState();

  useEffect(() => {
    dispatch(getServiceGroups());
  }, []);

  useEffect(() => {
    setSelectedGroupId(serviceData[0]?.id);
  }, [serviceData]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const getGroupData = (grpName, id) => {
    setSelectedGroupId(id);
    getname(grpName);
  };

  const openEditDialog = (service) => {
    setEditData(service);
    setEditOpen(true);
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
              "&.Mui-disabled": { opacity: 0.3 }
            }
          }}
        >
          {serviceData.length &&
            serviceData.map((serviceGrp, index) => {
              return Icons.map((item, index) => {
                if (item.name === serviceGrp.iconUrl) {
                  return (
                    <Tab
                      onClick={() => {
                        getGroupData(serviceGrp.name, serviceGrp.id);
                      }}
                      sx={{
                        minWidth: "40px",
                        border: 1,
                        borderColor: (theme) => theme.palette.primary.main,
                        borderRadius: "4px",
                        marginRight: "8px",
                        bgcolor: (theme) => theme.palette.button.active
                      }}
                      icon={
                        <Box sx={{ display: "flex" }}>
                          <img src={item.url} alt="no-icon" />
                          <Typography variant="body2" sx={{ paddingLeft: "8px", paddingRight: "8px" }}>
                            {serviceGrp.name}
                          </Typography>
                          {serviceGrp.id === selectedGroupId ? (
                            <EditOutlinedIcon
                              sx={{ height: "16px", width: "16px" }}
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
                }
              });
            })}
        </Tabs>
        <Button
          type="submit"
          sx={{
            borderColor: (theme) => theme.palette.secondary.grey,
            borderRadius: "4px",
            border: 1,
            borderStyle: "dotted",
            bgcolor: (theme) => theme.palette.button.contrastText,
            color: (theme) => theme.palette.secondary.grey,
            fontSize: "12px",
            width: "220px"
          }}
          onClick={handleClickOpen}
        >
          + Add new service group
        </Button>
      </Box>
      <ServiceGroupDialog open={open} setopen={setOpen}></ServiceGroupDialog>
      <EditServiceGroupDialog
        open={editDialogOpen}
        seteditopen={setEditOpen}
        editdata={editData}
      ></EditServiceGroupDialog>
    </>
  );
}

export default ServiceGroup;

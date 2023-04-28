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

function ServiceGroup(props) {
  const { getname } = props;
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const [open, setOpen] = useState(false);

  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    dispatch(getServiceGroups());
  }, []);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const getGroupData = (grpName) => {
    getname(grpName);
  };

  const demo = () => {
    console.log("on click log");
  };

  return (
    <>
      <Box sx={{ display: "flex", marginBottom: "18px" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons
          aria-label="visible arrows tabs example"
          sx={{
            flexGrow: 1,
            maxWidth: { xs: 700, sm: 500, lg: "100%" },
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
                if (item.name == serviceGrp.iconUrl) {
                  return (
                    <Tab
                      onClick={() => {
                        getGroupData(serviceGrp.name);
                      }}
                      sx={{
                        border: 1,
                        borderColor: (theme) => theme.palette.button.main,
                        borderRadius: "4px",
                        marginRight: "8px",
                      

                      }}
                      key={index}
                      iconPosition="start"
                      icon={
                        <Box sx={{ display: "flex" }}>
                          <img src={item.url} alt="no-icon" />{" "}
                          <Typography
                            variant="body2"
                            sx={{ paddingLeft: "8px", paddingRight: "8px" }}
                          >
                            {serviceGrp.name}
                          </Typography>
                          <EditOutlinedIcon onClick={demo} />
                        </Box>
                      }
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
            fontSize: "12px", width: "220px"
          }}
          onClick={handleClickOpen}
        >
          + Add new service group
        </Button>
      </Box>
      <ServiceGroupDialog open={open} setopen={setOpen}></ServiceGroupDialog>
    </>
  );
}

export default ServiceGroup;

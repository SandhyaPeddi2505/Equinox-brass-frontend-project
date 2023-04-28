import React, { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import bodyworkIcon from "@assets/images/svg/bodywork-icon.svg";
import skincareIcon from "@assets/images/svg/skincare-icon.svg";
import specialitiesIcon from "@assets/images/svg/specialities-icon.svg";
import { useSelector, useDispatch } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { REDUX_KEYS } from "@config/app-config";
import ServiceGroupDialog from "../dialog/addNewServiceGroup";
import Icons from "@assets/images/icons";
import Tabs, { tabsClasses } from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

function ServiceGroup() {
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

  return (
    <>
      <Box sx={{ display: "flex", marginBottom: "18px" }}>
        <Box
          sx={{
            flexGrow: 1,
            maxWidth: { xs: 500, sm: 500 },
            bgcolor: "background.paper"
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons
            aria-label="visible arrows tabs example"
            sx={{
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
                      <Button
                        key={index}
                        type="submit"
                        sx={{
                          borderColor: (theme) => theme.palette.button.main,
                          borderRadius: "4px",
                          border: 1,
                          bgcolor: (theme) => theme.palette.button.active,
                          color: (theme) => theme.palette.dark.main,
                          borderWidth: "1px",
                          marginRight: "16px"
                        }}
                      >
                        <img src={item.url} alt="bodywork-icon" width="24" height="24" />
                        {serviceGrp.name}
                      </Button>
                    );
                  }
                });
              })}
          </Tabs>
        </Box>
        <Button
          type="submit"
          sx={{
            borderColor: (theme) => theme.palette.secondary.grey,
            borderRadius: "4px",
            border: 1,
            borderStyle: "dotted",
            bgcolor: (theme) => theme.palette.button.contrastText,
            color: (theme) => theme.palette.secondary.grey,
            borderWidth: "1px"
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

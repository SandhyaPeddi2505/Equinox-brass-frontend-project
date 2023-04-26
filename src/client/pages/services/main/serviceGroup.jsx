import React, { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import bodyworkIcon from "@assets/images/svg/bodywork-icon.svg";
import skincareIcon from "@assets/images/svg/skincare-icon.svg";
import specialitiesIcon from "@assets/images/svg/specialities-icon.svg";
import { useSelector, useDispatch } from "react-redux";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { REDUX_KEYS } from "@config/app-config";
// import ServiceGroupDialog from "../dialog/addNewServiceGroup";

function ServiceGroup() {
  const dispatch = useDispatch();
  const serviceData = useSelector((state) => state[REDUX_KEYS.SERVICE_GROUP].data);
  const [open,setOpen] = useState(false);

  useEffect(() => {
    dispatch(getServiceGroups());
  }, []);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };
  // const handleClose = () => {
  //   setOpen(false);
  // };

  return (
    <>
      <Box sx={{ display: "flex", marginBottom: "18px" }}>
        {serviceData.length &&
          serviceData.map((serviceGrp,index) => {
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
                <img src={bodyworkIcon} alt="bodywork-icon" width="24" height="24" />
                {serviceGrp.name}
              </Button>
            );
          })}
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
      {/* <ServiceGroupDialog open={open} handleClose={handleClose}></ServiceGroupDialog> */}
    </>
  );
}

export default ServiceGroup;

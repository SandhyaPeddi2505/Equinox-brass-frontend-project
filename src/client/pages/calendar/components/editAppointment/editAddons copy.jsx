import React from "react";
import { DialogContent, Divider, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { first as _first } from "lodash";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { getFullServiceName } from "@utils/appointment";

function EditAddons({ appointmentDetails, customerData }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <DialogContent sx={{ paddingTop: "0" }}>
      <Divider />
      <Typography sx={{ ...AppointmentStyles().checkBoxTitle, paddingTop: "8px" }}>
        {getFullServiceName({
          parentServiceName: appointmentDetails?.parentServiceName,
          name: customerData?.serviceDetail?.name
        })}
      </Typography>
    </DialogContent>
  );
}

export default EditAddons;

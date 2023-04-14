import React from "react";
import BodyHeader from "@components/layout/header/bodyHeader";
import { Button, Box } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import moment from "moment";

const ManageBooking = () => {
  const [value, setValue] = React.useState(moment("2022-04-17"));

  return (
    <React.Fragment>
      <BodyHeader heading="Manage Booking" subTitle="This is the sub title">
        <Button variant="contained">Create</Button>
      </BodyHeader>

      <Box mt={4}>
        <DatePicker label="Controlled picker" value={value} onChange={(newValue) => setValue(newValue)} />
      </Box>
    </React.Fragment>
  );
};

export default ManageBooking;

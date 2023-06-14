import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { Autocomplete, Typography, TextField, Box, Button } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import AddNewUser from "./addNewUser";

const NewAppointment = ({
  locations,
  setFormSelected,
  formSelected,
  setLoading,
  formEditMode,
  preferredLocationID,
  control,
  errors,
  register
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [preferredLocationName, setPreferredLocationName] = useState("");

  useEffect(() => {
    if (formEditMode) {
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  return (
    <>
      {!showCreateUser && (
        <Box sx={{ margin: "60px" }}>
          <Typography sx={AppointmentStyles().preferenceDialogTitle}>New Appointment</Typography>
          <Typography sx={AppointmentStyles().selectLocDesc}>Please select or add customer to continue</Typography>
          <Autocomplete
            id="disabled-options-demo"
            freeSolo
            value={{ locationName: preferredLocationName }}
            options={locations}
            sx={{ width: 540, marginRight: "12px" }}
            getOptionLabel={(option) => option.locationName}
            onChange={(e, v) => {
              if (v) {
                setFormSelected((prevData) => ({
                  ...prevData,
                  locationID: v.id,
                  location: v.locationName
                }));
                setPreferredLocationName(v.locationName);
              }
            }}
            renderOption={(props, option) => (
              <li {...props} key={option.id}>
                {option.locationName}
              </li>
            )}
            renderInput={(params) => <TextField {...params} size="small" label="Search by Name or Email" />}
          />
          <img src={customerServices} />
          <Typography sx={AppointmentStyles().customerServiceContent} mb={2}>
            If the customer is not a member, click the button below to schedule an appointment for the guest customer.
          </Typography>
          <Button sx={CommonStyleConstants().borderBlueButtons} onClick={() => setShowCreateUser(true)}>
            + Add New
          </Button>
        </Box>
      )}
      {showCreateUser && <AddNewUser control={control} errors={errors} register={register} />}
    </>
  );
};

export default NewAppointment;

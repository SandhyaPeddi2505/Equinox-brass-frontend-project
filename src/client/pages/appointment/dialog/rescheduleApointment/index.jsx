import React from "react";
import Practitioner from "./practitioner";

const RescheduleAppointment = ({ control, setSelectedGender, selectedGender, locationId }) => {
  return (
    <>
      <Practitioner
        control={control}
        setSelectedGender={setSelectedGender}
        selectedGender={selectedGender}
        locationId={locationId}
      />
    </>
  );
};
export default RescheduleAppointment;

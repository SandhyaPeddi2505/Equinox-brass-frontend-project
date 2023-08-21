import React, { useState } from "react";
import Practitioner from "./practitioner";
import { Typography } from "@mui/material";

const RescheduleAppointment = ({ control, setSelectedGender, selectedGender, locationId, appointmentDetails }) => {
  const [practitioner, setPractitioner] = useState([]);
  const [practitionerData, setPractitionerData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAny, setIsAny] = useState(false);
  const [showPractitioner, setShowPractitioner] = useState(false);
  const [selectedPractitionerTypes, setSelectedPractitionerTypes] = useState({
    anyGenderSpecific: [],
    selectedPractitioner: [],
    unSelectedPractitioner: [],
    allPractitioner: [],
    isAny: false
  });
  const initialPractitioner = appointmentDetails?.customer?.serviceDetail?.practitioner;

  console.log(selectedPractitionerTypes, "selectedPractitionerTypes");
  return (
    <>
      <Typography>Select Practitioner</Typography>
      <Typography>Practitioner Preference : {initialPractitioner.trainerPref}</Typography>
      {!showPractitioner && (
        <>
          <Typography>Selected Practitioner : {initialPractitioner.name}</Typography>
          <Typography onClick={() => setShowPractitioner(true)}>Edit</Typography>
        </>
      )}
      {showPractitioner && (
        <Practitioner
          control={control}
          setSelectedGender={setSelectedGender}
          selectedGender={selectedGender}
          locationId={locationId}
          appointmentDetails={appointmentDetails}
          practitioner={practitioner}
          setPractitioner={setPractitioner}
          practitionerData={practitionerData}
          setPractitionerData={setPractitionerData}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          isAny={isAny}
          setIsAny={setIsAny}
          setSelectedPractitionerTypes={setSelectedPractitionerTypes}
          selectedPractitionerTypes={selectedPractitionerTypes}
        />
      )}
    </>
  );
};
export default RescheduleAppointment;

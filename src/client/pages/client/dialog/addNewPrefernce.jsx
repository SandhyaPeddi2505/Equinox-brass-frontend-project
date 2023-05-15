import React, { useState, useEffect } from "react";
import { Button, Dialog, DialogActions } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import Stepper from "@components/stepper";
import dialogStyle from "../ClientStyleConstants";
import AddLocationPreference from "../components/addLocationPreference";
import SelectPractitionerPreference from "../components/selectPractitionerPreference";
import { REDUX_KEYS } from "@config/app-config";
import { getPrefFormData } from "@redux/slices/client/preferences.slice";

const AddNewPreference = ({ open, handleClose, serviceGroup }) => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [formData, setFormData] = useState([]);

  useEffect(() => {
    dispatch(getPrefFormData())
      .unwrap()
      .then((resp) => {
        console.log("🖖 ~ file: addNewPrefernce.jsx:20 ~ .then ~ resp:", resp);
        setFormData(resp);
      });
  }, []);

  // useEffect(() => {
  //   console.log("formadata", formData.allLocations)
  // }, [formData]);

  const stepDefinations = [
    {
      stepCount: 0,
      caption: "Select Location",
      renderComponent: (
        <AddLocationPreference locations={formData?.allLocations} handleClose={handleClose} setLoading={setLoading} />
      )
    },
    {
      stepCount: 1,
      caption: "Select Practitioner",
      renderComponent: <SelectPractitionerPreference groupwisePractitioners={formData?.groupwisePractitioners} />
    }
  ];

  return (
    <>
      <Dialog
        open={open}
        loading={isLoading}
        maxWidth={dialogStyle().dialogBoxMaxWidth}
        onClose={handleClose}
        PaperProps={dialogStyle().dialogBoxPaperProps}
        fullWidth
      >
        <Stepper
          stepDefinations={stepDefinations}
          handleClose={() => console.log("asdf")}
          submitButtonText="CREATE_SERVICE"
          // showBackButton={true}
        />
      </Dialog>
    </>
  );
};

export default AddNewPreference;

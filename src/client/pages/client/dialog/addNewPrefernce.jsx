import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dialog } from "@mui/material";
import dialogStyle from "../ClientStyleConstants";
import AddLocationPreference from "@pages/client/components/addLocationPreference";
import SelectPractitionerPreference from "@pages/client/components/selectPractitionerPreference";
import Stepper from "@components/stepper";

// import { REDUX_KEYS } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
import { addPreference, editPreference, getPrefFormData } from "@redux/slices/client/preferences.slice";

const AddNewPreference = ({ open, handleClose, formEditMode, clientPrefData }) => {
  console.log("🖖 ~ file: addNewPrefernce.jsx:13 ~ AddNewPreference ~ clientPrefData:", clientPrefData);
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  // FORM DATA FOR DROPDOWNS AND RADIO
  const [formInputs, setFormInputs] = useState([]);
  const [formSelected, setFormSelected] = useState({ location: "", practitioners: [] });

  useEffect(() => {
    dispatch(getPrefFormData())
      .unwrap()
      .then((resp) => {
        console.log("🖖 ~ file: addNewPrefernce.jsx:20 ~ .then ~ resp:", resp);
        setFormInputs(resp);
      });
  }, []);

  // useEffect(() => {
  //   console.log("formadata", formData.allLocations)
  // }, [formData]);

  useEffect(() => {
    console.log("formadata selected", formSelected);
  }, [formSelected]);

  const handleSubmitPreference = () => {
    if (!formSelected.practitioners.length) {
      dispatch(
        showSnackBar({
          open: true,
          message: "Please select Practitioner",
          type: "error"
        })
      );

      return;
    }

    dispatch(formEditMode ? editPreference(formSelected) : addPreference(formSelected))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: formEditMode
              ? "Location wise preferences updated Successfully"
              : "Location wise preferences saved Successfully",
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
    handleClose();
  };

  const stepDefinations = [
    {
      stepCount: 0,
      caption: `Select Location-${formSelected.location}`,
      renderComponent: (
        <AddLocationPreference
          locations={formInputs?.allLocations}
          setFormSelected={setFormSelected}
          setLoading={setLoading}
          formEditMode={formEditMode}
          preferredLocationID={clientPrefData?.locationID}
        />
      )
    },
    {
      stepCount: 1,
      caption: "Select Practitioner",
      renderComponent: (
        <SelectPractitionerPreference
          groupwisePractitioners={formInputs?.groupwisePractitioners}
          setFormSelected={setFormSelected}
          formEditMode={formEditMode}
          preferredData={clientPrefData?.practitioners}
        />
      )
    }
  ];

  return (
    <>
      <Dialog
        open={open}
        loading={isLoading}
        maxWidth={dialogStyle().dialogBoxMaxWidth}
        // onClose={handleClose}
        PaperProps={dialogStyle().dialogBoxPaperProps}
        fullWidth
      >
        <Stepper
          stepDefinations={stepDefinations}
          handleClose={handleClose}
          savePersonalDetails={() => console.log("save details")}
          submitButtonText="CREATE SERVICE"
          submitButtonCallBack={handleSubmitPreference}
          showBackButton={true}
        />
      </Dialog>
    </>
  );
};

export default AddNewPreference;

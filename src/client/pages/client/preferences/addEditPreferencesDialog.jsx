import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Container, Dialog } from "@mui/material";
import dialogStyle from "../ClientStyleConstants";
import AddLocationPreference from "@pages/client/preferences/locationPreferenceTab";
import SelectPractitionerPreference from "@pages/client/preferences/practitionersPreferenceTab";
import Stepper from "@components/stepper";
import { find as _find } from "lodash";

// import { REDUX_KEYS } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
import { addPreference, editPreference, getPrefFormData } from "@redux/slices/client/preferences.slice";

import "../index.scss";

const AddNewPreference = ({ open, handleClose, formEditMode, clientPrefData }) => {
  console.log(
    "🖖 ~ file: addEditPreferencesDialog.jsx:17 ~ AddNewPreference ~ formEditMode:",
    clientPrefData,
    formEditMode,
    open
  );
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  // FORM DATA FOR DROPDOWNS AND RADIO
  const [formInputs, setFormInputs] = useState([]);
  const [formSelected, setFormSelected] = useState({ location: "", practitioners: [] });

  useEffect(() => {
    dispatch(getPrefFormData())
      .unwrap()
      .then((resp) => {
        setFormInputs(resp);
      });
  }, []);

  useEffect(() => {
    if (formEditMode) {
      const locationObj = _find(formInputs?.allLocations, { id: clientPrefData?.locationID });
      setFormSelected({
        location: locationObj ? locationObj.locationName : "",
        practitioners: clientPrefData.practitioners
      });
    }
  }, [formInputs, formEditMode]);

  useEffect(() => {
    console.log("changed formSelected", formSelected);
  }, [formSelected]);

  const handleSubmitPreference = () => {
    console.log("formSelected", formSelected);
    var msgStr = "";

    if (!formSelected.location) {
      msgStr = "Location";
    }
    if (!formSelected.practitioners.length) {
      msgStr = msgStr ? msgStr + " & Practitioner " : " Practitioner";
    }
    if (!formSelected.practitioners.length) {
      dispatch(
        showSnackBar({
          open: true,
          message: "Please select " + msgStr,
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
          formSelected={formSelected}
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
          formSelected={formSelected}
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
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Stepper
            stepDefinations={stepDefinations}
            handleClose={handleClose}
            savePersonalDetails={() => console.log("save details")}
            submitButtonText="SAVE"
            submitButtonCallBack={handleSubmitPreference}
            showBackButton={true}
          />
        </Container>
      </Dialog>
    </>
  );
};

export default AddNewPreference;

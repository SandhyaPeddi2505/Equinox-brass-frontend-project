import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Dialog } from "@mui/material";
import dialogStyle from "../ClientStyleConstants";
import AddLocationPreference from "@pages/client/preferences/locationPreferenceTab";
import SelectPractitionerPreference from "@pages/client/preferences/practitionersPreferenceTab";
import Stepper from "@components/stepper";
import { find as _find } from "lodash";

// import { REDUX_KEYS } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
import { addPreference, editPreference, getPrefFormData } from "@redux/slices/client/preferences.slice";
import { locales } from "@translations";
import "../index.scss";

const AddNewPreference = ({ open, handleClose, formEditMode, clientPrefData }) => {

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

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

  const getCaptionName = () => "Select Location" + (formEditMode ? `-${formSelected.location}` : "");

  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SELECT.concat(" ", locales[language].LOCATION),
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
      caption: locales[language].SELECT.concat(" ", locales[language].PRACTITONER),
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
        PaperProps={dialogStyle().dialogBoxPaperProps}
        fullWidth
      >
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Stepper
            stepDefinations={stepDefinations}
            handleClose={handleClose}
            savePersonalDetails={{}}
            submitButtonText={locales[language].SAVE}
            submitButtonCallBack={handleSubmitPreference}
            showBackButton={true}
          />
        </Container>
      </Dialog>
    </>
  );
};

export default AddNewPreference;

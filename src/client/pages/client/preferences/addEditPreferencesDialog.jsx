import "../index.scss";

import { Button, Container, Dialog, DialogActions, DialogContent, DialogContentText, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { addPreference, editPreference, getPrefFormData } from "@redux/slices/client/preferences.slice";
import { masterLocationList } from "@redux/slices/master.slice";
import { useDispatch, useSelector } from "react-redux";

import AddLocationPreference from "@pages/client/preferences/locationPreferenceTab";
import ClientStyles from "../ClientStyleConstants";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import SelectPractitionerPreference from "@pages/client/preferences/practitionersPreferenceTab";
import Stepper from "@components/stepper";
import { find as _find } from "lodash";
import dialogStyle from "../ClientStyleConstants";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { current } from "@reduxjs/toolkit";

const AddNewPreference = ({ open, handleClose, formEditMode, clientPrefData }) => {
  console.log(clientPrefData);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  // FORM DATA FOR DROPDOWNS AND RADIO
  const [formInputs, setFormInputs] = useState([]);
  const [formSelected, setFormSelected] = useState({ location: "", practitioners: [] });
  const [operationDialog, setOperationDialog] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    dispatch(masterLocationList())
    .unwrap()
    .then((response) => {
      setFormInputs(response)
      console.log(response);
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

    dispatch(getPrefFormData())
      .unwrap()
      .then((resp) => {
        console.log(resp);
        setFormInputs(resp.data);
      });
  }, []);

  useEffect(() => {
    if (formEditMode) {
      const locationObj = _find(formInputs.data, { id: clientPrefData?.locationID });
      setFormSelected({
        location: locationObj ? locationObj.locationName : "",
        practitioners: clientPrefData.practitioners
      });
    }
  }, [formInputs, formEditMode]);

  const handleSetOperationDialog = () => {
    const msg = formEditMode ? locales[language].UPDATED : locales[language].ADDED;

    setOperationDialog({
      open: true,
      message: locales[language].NEW.concat(
        " ",
        locales[language].PREFERENCE,
        " ",
        msg,
        " ",
        locales[language].SUCCESSFULLY
      )
    });
  };

  const handleSubmitPreference = (proceed) => {
    let msgStr = "";
    if(currentStep === 0 && !formSelected.location) {
      msgStr = locales[language].LOCATION;
    }
    else {
      if(currentStep === 0 && formSelected.location) {
        typeof proceed === "function" && proceed();
        return false;
      }
      else if(currentStep === 1 && !formSelected.practitioners.length) {
        msgStr = msgStr ? msgStr + " & " + locales[language].PRACTITIONER : locales[language].PRACTITIONER
      }
    }

    if (msgStr!=="") {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].PLEASE.concat(" ", locales[language].SELECT) + msgStr,
          type: "error"
        })
      );
      return false;
    }

    console.log({formSelected});
    const tempTestArray = [{
      "clientPreferenceId": 1,
      "groupId": 1,
      "locationId": 1,
      "pracitioner": "1",
      "clientId": 1,
      "isActive": true,
      "practitionerName": "Shruti,Latthe",
      "serviceGroupName": "Body Massage"
    },
    {
      "clientPreferenceId": 2,
      "groupId": 1,
      "locationId": 1,
      "pracitioner": "1",
      "clientId": 1,
      "isActive": true,
      "practitionerName": "GDP",
      "serviceGroupName": "Body Massage"
    },
    {
      "clientPreferenceId": 1,
      "groupId": 1,
      "locationId": 1,
      "pracitioner": "1",
      "clientId": 1,
      "isActive": true,
      "practitionerName": "CID",
      "serviceGroupName": "Hair Treatment"
    }]

    dispatch(formEditMode ? editPreference(formSelected) : addPreference(tempTestArray))
      .unwrap()
      .then((resp) => {
        handleClose();
        handleSetOperationDialog();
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
  };

  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SELECT.concat(" ", locales[language].LOCATION),
      renderComponent: (
        <AddLocationPreference
          locations={formInputs}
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
      caption: locales[language].SELECT.concat(" ", locales[language].PRACTITIONER),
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
            submitButtonText={locales[language].SAVE}
            submitButtonCallBack={handleSubmitPreference}
            showBackButton={true}
            setCurrentStepInParent={setCurrentStep}
            isLoading={isLoading}
          />
        </Container>
      </Dialog>
      <Dialog open={operationDialog.open} loading={isLoading} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center", marginTop: "30px" }}>
            <img src={successDialogIcon} height="150" />
            <Typography variant="h6" sx={ClientStyles().operationDialogMsg}>
              {operationDialog.message}
            </Typography>

            <Button
              autoFocus
              onClick={() => setOperationDialog(!operationDialog)}
              sx={ClientStyles().doneSuccessModuleButton}
            >
              {locales[language].DONE}
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AddNewPreference;

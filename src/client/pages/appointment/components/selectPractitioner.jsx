import React, { useEffect, useState, useRef } from "react";
import { Box, Typography, Grid, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import PractitionerGroupTabs from "./practitionerTabs";
import { getPractitionerByServiceId } from "@redux/slices/technicianSlice";
import { PRACTITIONER_TYPES } from "@config/app-config";
import SearchInput from "@pages/appointment/components/searchInput";
import { showSnackBar } from "@redux/slices/global";
import { first as _first } from "lodash";

const SelectPractitioner = ({
  selectedGroupId,
  setSelectedGroupId,
  handleClose,
  serviceSelectionGrouped,
  setServiceSelectionGrouped,
  control,
  setSelectedGender,
  selectedGender,
  practitionerDetails,
  setPractitionerDetails,
  anyPractitioner,
  setAnyPractitioner,
  selectedPractitionerId,
  setSelectedPractitionerId,
  currentStep,
  isFormEditMode,
  practitionerId,
  locationId,
  setSelectedSlots,
  defaultService,
  trainerId
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const serviceGroupsData = useSelector((state) => state.serviceGroupDetails?.data?.data);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [searchParam, setSearchParam] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [practitioner, setPractitioner] = useState([]);
  const [practitionerData, setPractitionerData] = useState([]);
  const [serviceId, setServiceId] = useState(null);
  const [selectedCriteria, setSelectedCriteria] = useState({});
  const [practitionerValues, setPractitionerValues] = useState({ male: [], female: [], nonBinary: [] });

  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    if (serviceId && locationId) {
      setIsLoading(true);
      dispatch(getPractitionerByServiceId({ locationId, serviceId }))
        .unwrap()
        .then((resp) => {
          setIsLoading(false);
          if (resp) {
            setPractitionerData(resp.data);
          }
        })
        .catch((err) => {
          setIsLoading(false);
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
        });
    }
  }, [serviceId, locationId]);

  useEffect(() => {
    if (practitionerData?.length !== 0) {
      const data = practitionerData?.find((val) => val.id === serviceId);
      setPractitioner(data?.practitioners || []);
    }
  }, [serviceId, practitionerData]);

  useEffect(() => {
    if (practitioner.length) {
      const male = practitioner.filter((item) => item?.gender === PRACTITIONER_TYPES.MALE);
      const female = practitioner.filter((item) => item?.gender === PRACTITIONER_TYPES.FEMALE);
      const nonBinary = practitioner.filter((item) => item?.gender === PRACTITIONER_TYPES.NA);
      female.length > 0 && female.unshift(anyFemalePractitioner);
      male.length > 0 && male.unshift(anyMalePractitioner);
      nonBinary.length > 0 && nonBinary.unshift(anyNonBinaryPractitioner);

      setPractitionerValues({
        male,
        female,
        nonBinary
      });
    } else {
      setPractitionerValues({
        male: [],
        female: [],
        nonBinary: []
      });
    }
  }, [practitioner, currentStep]);

  useEffect(() => {
    if (serviceSelectionGrouped?.length) {
      setSelectedGroupId(_first(serviceSelectionGrouped)?.serviceGroupId);
    }
  }, [serviceSelectionGrouped]);

  useEffect(() => {
    if (serviceGroupsData?.length) {
      setServiceGroups(serviceGroupsData);
    }
  }, [serviceGroupsData]);

  const getGroupData = (groupId, serviceId) => {
    setServiceId(serviceId);
    setSelectedCriteria({ groupId, serviceId });
  };
  useEffect(() => {
    if (defaultService) {
      getGroupData(defaultService.serviceGroupId, defaultService.id);
    }
  }, [defaultService]);

  // for default selection of tabs while naviagting
  useEffect(() => {
    if (serviceSelectionGrouped?.length) {
      const serviceGrp = _first(serviceSelectionGrouped);
      if (serviceGrp.serviceGroupId) {
        if (serviceGrp.services?.length && _first(serviceGrp.services)) {
          setSelectedCriteria({
            serviceId: _first(serviceGrp.services)?.id,
            groupId: serviceGrp.serviceGroupId
          });
          setServiceId(_first(serviceGrp.services)?.id);
        }
      }
    }
  }, []);

  const anyFemalePractitioner = {
    firstName: locales[language].ANY,
    gender: "Female",
    id: -1,
    lastName: ""
  };
  const anyMalePractitioner = {
    firstName: locales[language].ANY,
    gender: "Male",
    id: -2,
    lastName: ""
  };

  const anyNonBinaryPractitioner = {
    firstName: locales[language].ANY,
    gender: "NA",
    id: -3,
    lastName: ""
  };

  return (
    <Box sx={AppointmentStyles().newAppointmentBox}>
      <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
        <Box>
          <Typography sx={AppointmentStyles().dialogTitle}>
            {locales[language].SELECT.concat(" ", locales[language].PRACTITIONER)}
          </Typography>
          <Typography sx={AppointmentStyles().dialogTitleDesc}>
            {locales[language].PLEASE.concat(
              " ",
              locales[language].SELECT,
              " ",
              locales[language].PROVIDER,
              " ",
              locales[language].TO_CONTINUE
            )}
          </Typography>
        </Box>
        <IconButton
          aria-label="close"
          color="inherit"
          onClick={handleClose}
          sx={AppointmentStyles().appointmentIconButton}
        >
          <CloseIcon sx={AppointmentStyles().appointmentClose} />
        </IconButton>
      </Box>
      <SearchInput
        placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        label={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        onChange={(e) => setSearchParam(e.target.value)}
        style={{ width: "60%" }}
      />
      <Grid container spacing={2} sx={{ marginTop: "40px" }}>
        <>
          <Grid item lg={8}>
            <PractitionerGroupTabs
              searchParam={searchParam}
              serviceGroups={serviceGroups}
              selectedGroupId={selectedGroupId}
              control={control}
              setSelectedGender={setSelectedGender}
              selectedGender={selectedGender}
              serviceSelectionGrouped={serviceSelectionGrouped}
              setServiceSelectionGrouped={setServiceSelectionGrouped}
              practitionerData={practitioner}
              serviceId={serviceId}
              setServiceId={setServiceId}
              practitionerDetails={practitionerDetails}
              setPractitionerDetails={setPractitionerDetails}
              selectedCriteria={selectedCriteria}
              getGroupData={getGroupData}
              anyPractitioner={anyPractitioner}
              setAnyPractitioner={setAnyPractitioner}
              selectedPractitionerId={selectedPractitionerId}
              setSelectedPractitionerId={setSelectedPractitionerId}
              isLoading={isLoading}
              practitionerValues={practitionerValues}
              isFormEditMode={isFormEditMode}
              practitionerId={practitionerId}
              setSelectedSlots={setSelectedSlots}
              trainerId={trainerId}
            />
          </Grid>
        </>
      </Grid>
    </Box>
  );
};

export default SelectPractitioner;

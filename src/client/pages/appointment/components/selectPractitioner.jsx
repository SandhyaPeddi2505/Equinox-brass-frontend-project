import React, { useEffect, useState } from "react";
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
import { first as _first, map as _map, find as _find } from "lodash";
import { getAnyGenderPractitioners } from "@utils/appointment";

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
  trainerId,
  clientId
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const serviceGroupsData = useSelector((state) => state.serviceGroupDetails?.data?.data);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [searchParam, setSearchParam] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [allPractitioners, setAllPractitioners] = useState([]);
  const [practitionersByServices, setPractitionersByServices] = useState([]);
  const [serviceId, setServiceId] = useState(null);
  const [addOnIds, setAddOnIds] = useState(null);
  const [selectedCriteria, setSelectedCriteria] = useState({});
  const [practitionerValues, setPractitionerValues] = useState({ male: [], female: [], nonBinary: [] });
  const [trainerPref, setTrainerPref] = useState(null);
  useEffect(() => {
    if (serviceId && locationId) {
      setIsLoading(true);
      dispatch(getPractitionerByServiceId({ locationId, serviceId, clientId, addOnIds }))
        .unwrap()
        .then((resp) => {
          setIsLoading(false);
          if (resp) {
            setPractitionersByServices(resp.data);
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
    if (practitionersByServices?.length !== 0) {
      const data = practitionersByServices?.find((val) => val.id === serviceId);
      setTrainerPref(data?.preferenceType);
      setAllPractitioners(data?.practitioners || []);
    }
  }, [serviceId, practitionersByServices]);

  useEffect(() => {
    if (allPractitioners.length && trainerPref) {
      let maleTrainers = allPractitioners.filter((item) => item?.gender === PRACTITIONER_TYPES.MALE);
      let femaleTrainers = allPractitioners.filter((item) => item?.gender === PRACTITIONER_TYPES.FEMALE);
      let nonBinaryTrainers = allPractitioners.filter((item) => item?.gender === PRACTITIONER_TYPES.NA);
      const trainersToMap = {
        femaleTrainers,
        maleTrainers,
        nonBinaryTrainers
      };

      if ([PRACTITIONER_TYPES.REQUEST, PRACTITIONER_TYPES.ANY, PRACTITIONER_TYPES.MALE].includes(trainerPref)) {
        trainersToMap["maleTrainers"] = maleTrainers.map((item) => {
          return { ...item, isVisible: true };
        });
      }
      if ([PRACTITIONER_TYPES.REQUEST, PRACTITIONER_TYPES.ANY, PRACTITIONER_TYPES.FEMALE].includes(trainerPref)) {
        trainersToMap["femaleTrainers"] = femaleTrainers.map((item) => {
          return { ...item, isVisible: true };
        });
      }
      if ([PRACTITIONER_TYPES.REQUEST, PRACTITIONER_TYPES.ANY, PRACTITIONER_TYPES.NA].includes(trainerPref)) {
        trainersToMap["nonBinaryTrainers"] = nonBinaryTrainers.map((item) => {
          return { ...item, isVisible: true };
        });
      }

      Object.keys(trainersToMap).forEach((key) => {
        if (trainersToMap[key]?.length) {
          trainersToMap[key] = trainersToMap[key].map((item) => ({
            ...item,
            isVisible: item.isVisible || false
          }));
        }
      });
      trainersToMap["femaleTrainers"].unshift(anyFemalePractitioner);
      trainersToMap["maleTrainers"].unshift(anyMalePractitioner);
      trainersToMap["nonBinaryTrainers"].unshift(anyNonBinaryPractitioner);

      setPractitionerValues({
        male: trainersToMap["maleTrainers"],
        female: trainersToMap["femaleTrainers"],
        nonBinary: trainersToMap["nonBinaryTrainers"]
      });
    } else {
      setPractitionerValues({
        male: [],
        female: [],
        nonBinary: []
      });
    }
  }, [allPractitioners, trainerPref, currentStep]);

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

  const getAddonIdsByService = (groupId, serviceId) => {
    const selectedService = _first(serviceSelectionGrouped, { serviceGroupId: groupId }).services;
    return _map(_find(selectedService, { id: serviceId })?.addOns || [], "id");
  };

  const getGroupData = (groupId, serviceId) => {
    const addOnIds = getAddonIdsByService(groupId, serviceId);
    setAddOnIds(addOnIds);
    setServiceId(serviceId);
    setSelectedCriteria({ groupId, serviceId, addOnIds });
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
          const addOnIds = getAddonIdsByService(serviceGrp.serviceGroupId, _first(serviceGrp.services)?.id);
          setSelectedCriteria({
            serviceId: _first(serviceGrp.services)?.id,
            groupId: serviceGrp.serviceGroupId,
            addOnIds
          });
          setServiceId(_first(serviceGrp.services)?.id);
          setAddOnIds(_map(_first(serviceGrp.services)?.addOns, "id"));
        }
      }
    }
  }, []);
  // while rebooking an appointment
  useEffect(() => {
    if (serviceSelectionGrouped?.length && isFormEditMode) {
      const serviceGrp = _first(serviceSelectionGrouped);
      if (serviceGrp.serviceGroupId) {
        if (serviceGrp.services?.length && _first(serviceGrp.services)) {
          const addOnIds = getAddonIdsByService(serviceGrp.serviceGroupId, _first(serviceGrp.services)?.id);
          setSelectedCriteria({
            serviceId: _first(serviceGrp.services)?.id,
            groupId: serviceGrp.serviceGroupId,
            addOnIds
          });
          setServiceId(_first(serviceGrp.services)?.id);
        }
      }
    }
  }, [serviceSelectionGrouped, isFormEditMode]);
  const { anyFemalePractitioner, anyMalePractitioner, anyNonBinaryPractitioner } = getAnyGenderPractitioners(language);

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
              practitionerData={allPractitioners}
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
              trainerPref={trainerPref}
            />
          </Grid>
        </>
      </Grid>
    </Box>
  );
};

export default SelectPractitioner;

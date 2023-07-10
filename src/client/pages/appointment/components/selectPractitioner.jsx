import React, { useEffect, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  InputAdornment,
  Radio,
  RadioGroup,
  Tab,
  Tabs,
  TextField,
  Typography,
  Grid
} from "@mui/material";

import AppointmentStyles from "../AppointmentStyleConstants";
import Icons from "@assets/images/icons";
import SearchIcon from "@mui/icons-material/Search";
import SkinCareIcon from "@assets/images/svg/skinCareIcon.svg";
import { locales } from "@translations";
import { tabsClasses } from "@mui/material/Tabs";
import { useDispatch, useSelector } from "react-redux";
import PractitionerGroupTabs from "./practitionerTabs";
import { getPrefFormData } from "@redux/slices/client/preferences.slice";
import { getPractitionerByServiceId } from "@redux/slices/technicianSlice";
import { PRACTITIONER_TYPES } from "@config/app-config";
import SearchInput from "@pages/appointment/components/searchInput";
import { showSnackBar } from "@redux/slices/global";

const SelectPractitioner = ({
  defaultServiceGroup,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  setServiceSelection,
  serviceSelectionGrouped,
  setServiceSelectionGrouped,
  getValues,
  control,
  errors,
  register,
  watch,
  setSelectedGender,
  selectedGender,
  practitionerDetails,
  setPractitionerDetails,
  anyPractitioner,
  setAnyPractitioner,
  selectedPractitionerId,
  setSelectedPractitionerId,
  currentStep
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

  useEffect(() => {
    if (serviceId) {
      setIsLoading(true);
      dispatch(getPractitionerByServiceId(serviceId))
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
  }, [serviceId]);

  useEffect(() => {
    if (practitionerData?.length !== 0) {
      const data = practitionerData?.find((val) => val.id === serviceId);
      setPractitioner(data?.practitioners || []);
    }
  }, [serviceId, practitionerData]);

  useEffect(() => {
    if (practitioner.length) {
      const male = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.MALE);
      const female = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.FEMALE);
      const nonBinary = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.NA);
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
      setSelectedGroupId(serviceSelectionGrouped[0]?.serviceGroupId);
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

  // for default selection of tabs while naviagting
  useEffect(() => {
    if (serviceSelectionGrouped?.length) {
      const serviceGrp = serviceSelectionGrouped[0];
      if (serviceGrp.serviceGroupId) {
        if (serviceGrp.services?.length && serviceGrp.services[0]) {
          setSelectedCriteria({
            serviceId: serviceGrp.services[0].id,
            groupId: serviceGrp.serviceGroupId
          });
          setServiceId(serviceGrp.services[0].id);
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

  // practitionerValues.female.length > 0 && practitionerValues.female.unshift(anyFemalePractitioner);
  // practitionerValues.male.length > 0 && practitionerValues.male.unshift(anyMalePractitioner);
  // practitionerValues.nonBinary.length > 0 && practitionerValues.nonBinary.unshift(anyNonBinaryPractitioner);

  return (
    <Box sx={{ marginLeft: "60px" }}>
      <Typography sx={AppointmentStyles().dialogTitle}>
        {locales[language].SELECT.concat(" ", locales[language].PRACTITIONER, " ", locales[language].PREFERENCE)}
      </Typography>
      <Typography sx={AppointmentStyles().dialogTitleDesc}>
        {locales[language].PLEASE.concat(
          " ",
          locales[language].SELECT,
          " ",
          locales[language].PRACTITIONER,
          " ",
          locales[language].TO_CONTINUE
        )}
      </Typography>
      <SearchInput
        placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        label={locales[language].SEARCH}
        onChange={(e) => setSearchParam(e.target.value)}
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
            />
          </Grid>
        </>
      </Grid>
    </Box>
  );
};

export default SelectPractitioner;

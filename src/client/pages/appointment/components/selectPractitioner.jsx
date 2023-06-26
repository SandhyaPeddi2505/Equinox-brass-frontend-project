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
import { isEmpty } from "lodash";
import { PRACTITIONER_TYPES } from "@config/app-config";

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
  selectedGender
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

  useEffect(() => {
    if (selectedGroupId) {
      dispatch(getPrefFormData())
        .unwrap()
        .then((resp) => setPractitionerData(resp.data))
        .catch((err) => console.log(err));
    }
  }, [selectedGroupId]);

  useEffect(() => {
    if (practitionerData.length !== 0) {
      const data = practitionerData.find((val) => val.id === selectedGroupId);
      setPractitioner(data.practitioners || []);
    }
  }, [selectedGroupId, practitionerData]);

  const male = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.MALE);
  const female = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.FEMALE);
  const nonBinary = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.NA);

  useEffect(() => {
    if (defaultServiceGroup) {
      setSelectedGroupId(defaultServiceGroup?.serviceGroupId);
    }
  }, [defaultServiceGroup]);

  useEffect(() => {
    if (serviceGroupsData?.length) {
      setServiceGroups(serviceGroupsData);
    }
  }, [serviceGroupsData]);

  const handleServiceGroup = (checked, service, selectedServiceData) => {
    if (checked) {
      setServiceSelection((prev) => [
        ...prev,
        {
          ...service,
          ...selectedServiceData
        }
      ]);
    } else {
      if (serviceSelection?.length) {
        const index = serviceSelection.findIndex((item) => item.serviceId === service.serviceId);
        serviceSelection.splice(index, 1);
        if (!serviceSelection.length) {
          setServiceSelectionGrouped([]);
        }
        setServiceSelection([...serviceSelection]);
      }
    }
  };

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
      <TextField
        size="small"
        fullWidth
        placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        sx={{ justifyContent: "end", width: "75%" }}
        label={locales[language].SEARCH}
        onChange={(e) => setSearchParam(e.target.value)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />
      <Grid container sx={{ marginTop: "40px" }}>
        <>
          <Grid item lg={7}>
            <PractitionerGroupTabs
              searchParam={searchParam}
              serviceGroups={serviceGroups}
              setSelectedGroupId={setSelectedGroupId}
              selectedGroupId={selectedGroupId}
              serviceSelection={serviceSelection}
              handleServiceGroup={handleServiceGroup}
              getValues={getValues}
              control={control}
              errors={errors}
              register={register}
              maleData={male}
              femaleData={female}
              nonBinaryData={nonBinary}
              watch={watch}
              setSelectedGender={setSelectedGender}
              selectedGender={selectedGender}
              serviceSelectionGrouped={serviceSelectionGrouped}
              setServiceSelectionGrouped={setServiceSelectionGrouped}
              practitionerData={practitioner}
            />
          </Grid>
        </>
      </Grid>
    </Box>
  );
};

export default SelectPractitioner;

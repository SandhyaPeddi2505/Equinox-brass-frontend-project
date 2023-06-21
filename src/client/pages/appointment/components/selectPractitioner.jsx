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
import { getAllTechnicians } from "@redux/slices/technicianSlice";
import { getPrefFormData } from "@redux/slices/client/preferences.slice";

const SelectPractitioner = ({
  defaultServiceGroup,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  setServiceSelection,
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
  const [maleData, setMaleData] = useState([]);
  const [femaleData, setFemaleData] = useState([]);
  const [nonBinaryData, setNonBinaryData] = useState([]);

  useEffect(() => {
    setIsLoading(true);
    dispatch(getPrefFormData())
      .unwrap()
      .then((resp) => console.log(resp, "practitioner by id"))
      .catch((err) => console.log(err));
    dispatch(getAllTechnicians())
      .unwrap()
      .then((response) => {
        setPractitioner(response.data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (practitioner) {
      const male = practitioner && practitioner.filter((item) => item?.gender === "Male");
      const female = practitioner && practitioner.filter((item) => item?.gender === "Female");
      const nonBinary = practitioner && practitioner.filter((item) => item?.gender === "NA");
      setMaleData(male);
      setFemaleData(female);
      setNonBinaryData(nonBinary);
    }
  }, [practitioner]);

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

  useEffect(() => {
    if (serviceSelection?.length) {
      const grouped_data = _.groupBy(serviceSelection, "serviceGroupName");
      setServiceSelectionGrouped(grouped_data);
    }
  }, [serviceSelection]);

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

  // const getCurrentGroupButtons = () => {
  //   return (
  //     <Tabs
  //       value={false}
  //       variant="scrollable"
  //       aria-label="visible arrows tabs example"
  //       sx={{
  //         flexGrow: 1,
  //         maxWidth: { xs: 700, sm: 700, lg: "100%" },
  //         paddingTop: "0",
  //         paddingBottom: "0",
  //         [`& .${tabsClasses.scrollButtons}`]: {
  //           color: "#FFF",
  //           width: "20px",
  //           height: "20px",
  //           margin: "13px",
  //           borderRadius: "50%",
  //           backgroundColor: "#8C71DF",
  //           "&.Mui-disabled": { opacity: 0 }
  //         }
  //       }}
  //     >
  //       (
  //       <Tab
  //         icon={
  //           <Box sx={AppointmentStyles().tabsButton}>
  //             <img src={SkinCareIcon} alt="no-icon" style={{ marginLeft: "15px" }} />
  //             <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
  //               SkinCare
  //             </Typography>
  //           </Box>
  //         }
  //       ></Tab>
  //       );
  //     </Tabs>
  //   );
  // };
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
      {/* <Box sx={{ marginTop: "45px" }}>{getCurrentGroupButtons()}</Box> */}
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
              maleData={maleData}
              femaleData={femaleData}
              nonBinaryData={nonBinaryData}
              watch={watch}
              setSelectedGender={setSelectedGender}
              selectedGender={selectedGender}
            />
          </Grid>
        </>
      </Grid>
    </Box>
  );
};

export default SelectPractitioner;

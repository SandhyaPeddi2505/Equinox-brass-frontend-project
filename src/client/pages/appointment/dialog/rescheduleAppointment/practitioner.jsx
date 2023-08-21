import React, { useState, useEffect, useRef } from "react";
import { getPractitionerByServiceId } from "@redux/slices/technicianSlice";
import { PRACTITIONER_TYPES } from "@config/app-config";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import { isEmpty } from "lodash";
import { Box, Checkbox, FormControl, FormControlLabel, Typography, RadioGroup, Radio, FormGroup } from "@mui/material";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Controller } from "react-hook-form";
import { showSnackBar } from "@redux/slices/global";
import Backdrop from "@components/loader";

const Practitioner = ({
  control,
  setSelectedGender,
  selectedGender,
  locationId,
  appointmentDetails,
  practitioner,
  setPractitioner,
  practitionerData,
  setPractitionerData,
  isAny,
  setIsAny,
  setSelectedPractitionerTypes
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [practitionerValues, setPractitionerValues] = useState({ male: [], female: [], nonBinary: [] });
  const initialServiceId = appointmentDetails?.customer?.serviceDetail?.id;
  const [isLoading, setIsLoading] = useState(false);

  //   const locationId = 3339;
  const serviceId = initialServiceId; // 995

  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    if (serviceId && locationId) {
      setIsLoading(true);
      dispatch(getPractitionerByServiceId({ locationId, serviceId })) // 3339, 309 locationId, serviceId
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
  }, [practitioner]);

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

  const handleRadioChange = (pId, data) => {
    setSelectedGender(pId);
    const selectedPractitioner = practitioner?.find((item) => item.id === parseInt(pId));
    const unSelectedPractitioner = practitioner?.filter((item) => item.id !== parseInt(pId));
    const anyGenderSpecific = data?.filter((item) => item.firstName !== "Any");
    setSelectedPractitionerTypes({
      anyGenderSpecific,
      selectedPractitioner,
      unSelectedPractitioner,
      allPractitioner: practitioner,
      isAny
    });
  };

  const getRadioOptions = (data, label) => {
    return data?.length ? (
      <Box sx={{ marginRight: "50px" }}>
        <Typography sx={AppointmentStyles().checkBoxTitle}>
          {practitionerValues?.male?.length
            ? label === PRACTITIONER_TYPES.MALE_LABEL &&
              locales[language].MALE.concat(" ", locales[language].PRACTITIONER)
            : ""}

          {practitionerValues?.female?.length
            ? label === PRACTITIONER_TYPES.FEMALE_LABEL &&
              locales[language].FEMALE.concat(" ", locales[language].PRACTITIONER)
            : ""}
          {practitionerValues?.nonBinary?.length
            ? label === PRACTITIONER_TYPES.NON_BINARY_LABEL &&
              locales[language].NON_BINARY.concat(" ", locales[language].PRACTITIONER)
            : ""}
        </Typography>
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="Any"
            name="radio-buttons-group"
            value={selectedGender}
            onChange={(e) => handleRadioChange(e.target.value, data)}
          >
            {!isEmpty(data) &&
              data.map((item) => {
                return (
                  <>
                    <FormControlLabel
                      disabled={isAny}
                      key={item.id}
                      value={item.id}
                      control={<Radio disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />}
                      label={item.firstName + " " + item.lastName}
                    />
                  </>
                );
              })}
          </RadioGroup>
        </FormControl>
      </Box>
    ) : (
      ""
    );
  };

  return (
    <>
      {isLoading ? (
        <Backdrop open={isLoading} />
      ) : (
        <React.Fragment>
          <FormGroup sx={AppointmentStyles().radioGroups}>
            <FormControlLabel
              sx={AppointmentStyles().anyPractitioner}
              control={<Checkbox disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />}
              value=""
              label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
              // checked={anyPractitioner.includes(serviceId)}
              onChange={(e) => {
                if (e.target.checked) {
                  setIsAny(true);
                  // setAnyPractitioner((prev) => [...prev, service.id]);
                } else {
                  setIsAny(false);
                  // const updateArr = anyPractitioner.filter((item) => item !== serviceId);
                  // setAnyPractitioner(updateArr);
                }

                setSelectedGender("");
              }}
            />
          </FormGroup>
          <Controller
            control={control}
            name="Practitioner"
            render={({ field }) => (
              <Box sx={{ display: "flex" }}>
                {Object.values(practitionerValues).length &&
                  getRadioOptions(practitionerValues.male, PRACTITIONER_TYPES.MALE_LABEL, field)}
                {Object.values(practitionerValues).length &&
                  getRadioOptions(practitionerValues.female, PRACTITIONER_TYPES.FEMALE_LABEL, field)}
                {Object.values(practitionerValues).length &&
                  getRadioOptions(practitionerValues.nonBinary, PRACTITIONER_TYPES.NON_BINARY_LABEL, field)}
              </Box>
            )}
          />
        </React.Fragment>
      )}
    </>
  );
};
export default Practitioner;

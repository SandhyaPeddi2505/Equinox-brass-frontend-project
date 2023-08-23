import React, { useState, useEffect, useRef } from "react";
import { getPractitionerByServiceId } from "@redux/slices/technicianSlice";
import { PRACTITIONER_TYPES } from "@config/app-config";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import { isEmpty, first as _first } from "lodash";
import { Box, Checkbox, FormControl, FormControlLabel, Typography, RadioGroup, Radio, FormGroup } from "@mui/material";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Controller } from "react-hook-form";
import { showSnackBar } from "@redux/slices/global";
import Backdrop from "@components/loader";
import { getSpecificPractioners } from "@utils/appointment";

const Practitioner = ({
  control,
  setSelectedPractitioner,
  selectedPractitioner,
  locationId,
  serviceId,
  isAny,
  setIsAny,
  practitionerData,
  setPractitionerData,
  setUnSelectedPractitioners,
  initialPractitioner
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [practitionerValues, setPractitionerValues] = useState({ male: [], female: [], nonBinary: [] });
  const [isLoading, setIsLoading] = useState(false);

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
            const data = _first(resp.data)?.practitioners;
            const preferences = [PRACTITIONER_TYPES.ANY, PRACTITIONER_TYPES.REQUEST];

            const filteredData = data?.filter(
              (e) =>
                (initialPractitioner?.trainerPref === PRACTITIONER_TYPES.MALE_LABEL &&
                  e.gender === PRACTITIONER_TYPES.MALE) ||
                (initialPractitioner?.trainerPref === PRACTITIONER_TYPES.FEMALE_LABEL &&
                  e.gender === PRACTITIONER_TYPES.FEMALE) ||
                (initialPractitioner?.trainerPref === PRACTITIONER_TYPES.NON_BINARY_LABEL &&
                  e.gender === PRACTITIONER_TYPES.NA) ||
                (preferences.includes(initialPractitioner?.trainerPref) && e.gender)
            );
            setPractitionerData(filteredData);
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
    if (practitionerData.length) {
      const male = practitionerData.filter((item) => item?.gender === PRACTITIONER_TYPES.MALE);
      const female = practitionerData.filter((item) => item?.gender === PRACTITIONER_TYPES.FEMALE);
      const nonBinary = practitionerData.filter((item) => item?.gender === PRACTITIONER_TYPES.NA);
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
  }, [practitionerData]);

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

  const handleRadioChange = (pId) => {
    setSelectedPractitioner(pId);
    setUnSelectedPractitioners([]);
    if (pId < 0 && !isAny) {
      const allPractitioners = getSpecificPractioners(practitionerData, [{ id: pId }]);
      setUnSelectedPractitioners(allPractitioners?.map((e) => e.id));
    }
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
          <Controller
            control={control}
            name={"practitioner"}
            render={({ field: { onChange, value } }) => (
              <RadioGroup
                aria-labelledby="demo-radio-buttons-group-label"
                defaultValue="Any"
                name="radio-buttons-group"
                value={selectedPractitioner}
                onChange={(e) => handleRadioChange(e.target.value)}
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
            )}
          />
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
          {practitionerData?.length > 0 && (
            <FormGroup sx={AppointmentStyles().radioGroups}>
              <FormControlLabel
                sx={AppointmentStyles().anyPractitioner}
                control={<Checkbox disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />}
                value=""
                label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
                onChange={(e) => {
                  setIsAny(e.target.checked);
                  if (e.target.checked) {
                    setUnSelectedPractitioners(practitionerData?.length ? practitionerData.map((e) => e.id) : []);
                  } else {
                    setUnSelectedPractitioners([]);
                  }
                  setSelectedPractitioner("");
                }}
              />
            </FormGroup>
          )}

          <Box sx={{ display: "flex" }}>
            {Object.values(practitionerValues).length &&
              getRadioOptions(practitionerValues.male, PRACTITIONER_TYPES.MALE_LABEL)}
            {Object.values(practitionerValues).length &&
              getRadioOptions(practitionerValues.female, PRACTITIONER_TYPES.FEMALE_LABEL)}
            {Object.values(practitionerValues).length &&
              getRadioOptions(practitionerValues.nonBinary, PRACTITIONER_TYPES.NON_BINARY_LABEL)}
          </Box>
        </React.Fragment>
      )}
    </>
  );
};
export default Practitioner;

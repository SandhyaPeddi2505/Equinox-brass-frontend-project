import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Typography, Box, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { locales } from "@translations";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import NewAppointmentDetails from "./newAppointmentDetails";
import { showSnackBar } from "@redux/slices/global";
import { fetchSearchClientList } from "@redux/slices/addNewClient";
import AddNewUser from "./addNewUser";
import AutoCompleteSearch from "./autoCompleteSearch";
import { USER_APPROACH } from "@config/app-config";
import { normalizePhoneNumber } from "@utils/common";

const NewAppointment = ({
  control,
  watch,
  handleClose,
  externalId,
  customers,
  errors,
  getValues,
  register,
  setExternalId,
  setCustomers,
  selectedCustomer,
  setSelectedCustomer,
  setIsShowAddAppointmentLine,
  setSelectUserApproach,
  selectUserApproach,
  setIsShowBackButton,
  isDisableFormValues,
  setSelectedStates,
  setPreferredLocationName,
  setHookFormName,
  isUpdateAppointment,
  isQuickBook
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const getSuggestions = async (e) => {
    const word = normalizePhoneNumber(e?.target?.value?.replace(/[\/\\]/g, "  "));
    const paginationData = {
      searchData: word || "*",
      page: 0,
      pageSize: 0,
      isClientSearch: false
    };
    if (word && typeof word === "string") {
      setLoading(true);
      setIsSuccess(false);
      dispatch(fetchSearchClientList(paginationData))
        .unwrap()
        .then((resp) => {
          setLoading(false);
          setIsSuccess(true);
          if (resp?.data?.filteredClient?.length) {
            const modifiedData = resp.data.filteredClient.map((item) => {
              const normalizedPhoneNo = normalizePhoneNumber(item?.phoneNo);
              return {
                ...item,
                normalizedPhoneNo: normalizedPhoneNo,
                value: item.externalId,
                name: `${item.firstName} ${item.lastName}`
              };
            });
            setCustomers(modifiedData);
          } else {
            setCustomers([]);
          }
        })
        .catch(() => {
          setLoading(false);
          setIsSuccess(false);
          dispatch(
            showSnackBar({
              open: true,
              message: word?.includes("#") ? locales[language].HASH_ERROR : locales[language].USER_ERROR_MESSAGE,
              type: "error"
            })
          );
        });
    }
  };

  return (
    <>
      {selectUserApproach !== USER_APPROACH.NEW ? (
        <Box sx={AppointmentStyles().newAppointmentBox}>
          <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
            <Box>
              <Typography sx={AppointmentStyles().preferenceDialogTitle}>
                {isUpdateAppointment ? locales[language].RESCHEDULE_APPOINTMENT : locales[language].NEW_APPOINTMENT}
              </Typography>
              <Typography sx={AppointmentStyles().selectLocDesc}>{locales[language].SELECT_OR_ADD_CUSTOMER}</Typography>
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

          <AutoCompleteSearch
            id="disabled-options-demo"
            loading={loading}
            disabled={isDisableFormValues}
            onChange={(event, value) => {
              if (event.target.value) {
                setSelectUserApproach(USER_APPROACH.EXISTING);
                setIsShowBackButton(true);
                setSelectedCustomer(value);
                setExternalId(value.externalId);
                setSelectedStates({});
                setPreferredLocationName(null);
              }
            }}
            resetField={() => {
              setCustomers([]);
            }}
            getSuggestions={getSuggestions}
            value={selectedCustomer}
            options={customers}
            optionId={"externalId"}
            optionLabel={"name"}
            isSuccess={isSuccess}
            setIsSuccess={setIsSuccess}
            noOptionsText={locales[language].NOCOUSTOMER}
          />
          {selectUserApproach === USER_APPROACH.EXISTING ? (
            <NewAppointmentDetails externalId={externalId} isQuickBook={isQuickBook} />
          ) : (
            !selectUserApproach && (
              <>
                <Typography sx={AppointmentStyles().customerServiceContent} mt={2} mb={2}>
                  {locales[language].SCHEDULE_APPOINTMENT}
                </Typography>
                <Button
                  sx={CommonStyleConstants().borderBlueButtonsAppointment}
                  onClick={() => {
                    setSelectUserApproach(USER_APPROACH.NEW);
                    setIsShowBackButton(true);
                    setExternalId(null);
                  }}
                >
                  {locales[language]._ADD_NEW}
                </Button>
              </>
            )
          )}
        </Box>
      ) : (
        selectUserApproach === USER_APPROACH.NEW && (
          <AddNewUser
            control={control}
            handleClose={handleClose}
            watch={watch}
            errors={errors}
            register={register}
            getValues={getValues}
            setIsShowAddAppointmentLine={setIsShowAddAppointmentLine}
            setHookFormName={setHookFormName}
          />
        )
      )}
    </>
  );
};

export default NewAppointment;

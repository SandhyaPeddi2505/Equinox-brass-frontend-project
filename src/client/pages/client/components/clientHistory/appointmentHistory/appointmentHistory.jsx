import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AppointmentHistoryTable from "@pages/client/components/clientHistory/appointmentHistory/appointmentHistoryTable.jsx";
import { useSelector, useDispatch } from "react-redux";
import { appointmentHistoryList } from "@redux/slices/client/clientHistory.slice";
import { REDUX_KEYS } from "@config/app-config";
import { locales } from "@translations";
import { useParams } from "react-router-dom";
import Backdrop from "@components/loader";
import RebookAppointmentDialog from "@pages/appointment/dialog/rebookAppointmentDialog";
import { getEventDetails } from "@redux/slices/universalCalendar.slice";
import { showSnackBar } from "@redux/slices/global";
import { reBookValidation } from "@redux/slices/appointmentSlice";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import { first as _first } from "lodash";

export default function AppointmentHistory() {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { clientId } = useParams();
  const cell = [
    locales[language].SERVICES,
    locales[language].DATE_TIME,
    locales[language].LOCATION,
    locales[language].TOTAL_AMOUNT,
    locales[language].STATUS
  ];
  const dispatch = useDispatch();
  const appointmentHistoryData = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]).data;
  const appointmentHistoryDataLoading = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY])?.loading;
  const [filteredList, setFilteredList] = useState(appointmentHistoryData);
  const [searchedValue, setSearchedValue] = useState("");
  // rebook utils
  const [isOpenAppointmentDialog, setIsOpenAppointmentDialog] = useState(false);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [appointmentDetails, setAppointmentDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(appointmentHistoryList({ clientId, flag: false }));
  }, []);

  const appointmentHistorySearch = (event) => {
    const searchVal = event.target.value;
    setSearchedValue(event.target.value);
    if (!searchVal) {
      setFilteredList(appointmentHistoryData.data);
      return;
    }

    const filterBySearch = appointmentHistoryData?.data?.filter((item) => {
      const servicePackage = `${item.serviceName}`.toLowerCase();
      const location = `${item.location}`.toLowerCase();

      return servicePackage.includes(searchVal.toLowerCase()) || location.includes(searchVal.toLowerCase());
    });
    setFilteredList(filterBySearch);
  };
  const appointmentTableList = () => {
    if (filteredList?.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList?.length < 1) {
      return [];
    }
    return appointmentHistoryData.data;
  };

  const handleRebook = (row) => {
    const serviceData = _first(row?.serviceDetails);
    const rebookValidationPayload = {
      locationId: row?.locationId,
      eventTypeId: serviceData?.serviceId,
      addons: serviceData?.addons?.length ? serviceData.addons.map((item) => item.id) : [],
      employees: [Number(row?.practitionerId)]
    };
    const appointmentDetailsPayload = {
      appointmentId: row?.eventInstanceId,
      clientId: row?.clientId
    };
    setIsLoading(true);
    dispatch(reBookValidation(rebookValidationPayload))
      .unwrap()
      .then((resp) => {
        if (resp) {
          dispatch(getEventDetails(appointmentDetailsPayload))
            .unwrap()
            .then((details) => {
              setIsLoading(false);
              if (details) {
                setAppointmentDetails(details);
                setIsOpenAppointmentDialog(!isOpenAppointmentDialog);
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
        } else {
          setIsLoading(false);
        }
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  };
  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setIsOpenAppointmentDialog(false);
  };
  return (
    <>
      {isOpenSuccessPopup && (
        <SuccessPopUp
          open={isOpenSuccessPopup}
          onClose={() => {
            setIsOpenSuccessPopup(false);
            dispatch(appointmentHistoryList({ clientId, flag: false }));
            setPage(0);
          }}
          successData={successData}
        />
      )}
      {isOpenAppointmentDialog && (
        <RebookAppointmentDialog
          appointmentDetails={appointmentDetails}
          isOpen={isOpenAppointmentDialog}
          onClose={() => setIsOpenAppointmentDialog(false)}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={(data) => setSuccessData(data)}
          isOpenSuccessPopup={isOpenSuccessPopup}
          setIsOpenSuccessPopup={setIsOpenSuccessPopup}
          successData={successData}
        />
      )}
      <Box p={0}>
        <TextField
          size="medium"
          onChange={appointmentHistorySearch}
          sx={{ mb: 2, mt: 1, width: "300px" }}
          label={locales[language].SEARCH_APPOINTMENT_HISTORY}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Search />
              </InputAdornment>
            )
          }}
        />
        <Backdrop open={isLoading || appointmentHistoryDataLoading} />
        <AppointmentHistoryTable
          cell={cell}
          appointmentHistoryData={appointmentTableList()}
          handleRebook={handleRebook}
          setPage={setPage}
          page={page}
        />
      </Box>
    </>
  );
}

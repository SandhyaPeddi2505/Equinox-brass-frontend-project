import React, { lazy, useEffect, useState } from "react";
import { Box } from "@mui/material";
import { ACTION_OPTIONS, successMessage } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { customAvaiablityList, deleteAvaiablity } from "@redux/slices/customAvaiablity.slice";
import { locales } from "@translations";
import { styleData } from "../../../practitionerStyles";
import { getDateTime, getDateFormatByCountry, convertTimeTo24Hour } from "@utils/date";
import map from "lodash.map";
import Backdrop from "@components/loader";
import { getSelectedCountryCode, getCountryCodeByLocationId } from "@utils/common";
import { convertTimeToAMPM } from "@utils/countDownTimer";
import moment from "moment";
const Table = lazy(() => import("../../../table"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));

const ActionMenu = lazy(() => import("@components/actionMenu"));
const CustomAvaliablity = ({ setCustomUpdateView, locationId, employeeId }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isLoading, setLoading] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [rowRecord, setRowRecord] = useState({});
  const [avaiablityList, setAvaiablityList] = useState([]);
  const dispatch = useDispatch();
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const countryCode = getCountryCodeByLocationId(locationId);
  const getCustomAvaiablityList = (locationId, employeeId) => {
    setLoading(true);
    dispatch(customAvaiablityList({ locationId, employeeId }))
      .unwrap()
      .then((response) => {
        let data = [];
        if (response?.empCustomWorkingHours?.length) {
          data = map(response?.empCustomWorkingHours, (value, key) => {
            const days =
              moment(value?.effectiveStartDate).format(dateFormat) +
              "-" +
              moment(value?.effectiveEndDate).format(dateFormat);
            let startTime;
            let endTime;
            if (value.startTime !== null && value.endTime !== null) {
              startTime =
                countryCode !== "UK" ? convertTimeToAMPM(value?.startTime) : convertTimeTo24Hour(value?.startTime);
              endTime = countryCode !== "UK" ? convertTimeToAMPM(value?.endTime) : convertTimeTo24Hour(value?.endTime);
            }
            return {
              id: value?.workinghoursId,
              fromDate: getDateTime(value?.effectiveStartDate, true),
              toDate: getDateTime(value?.effectiveEndDate, true),
              isDayOff: value?.isDayOff,
              days,
              startTime,
              endTime,
              note: value?.note,
              isDeleteAllowed: value?.isDeleteAllowed,
              isUpdateAllowed: value?.isUpdateAllowed
            };
          });
        }
        setAvaiablityList(data);
        setLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setLoading(false);
      });
  };

  useEffect(() => {
    if (locationId && employeeId) {
      getCustomAvaiablityList(locationId, employeeId);
    }
  }, [locationId, employeeId]);

  const deleteAvaiablityRecord = () => {
    setLoading(true);
    dispatch(deleteAvaiablity({ locationId, employeeId, availabilityId: rowRecord.id }))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.genericDelete,
            type: "success"
          })
        );
        getCustomAvaiablityList(locationId, employeeId);
        setDeleteOpen(!isDeleteOpen);
        setLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setDeleteOpen(!isDeleteOpen);
        setLoading(false);
      });
  };

  const handleAction = (rowData, option, event) => {
    setRowRecord(rowData);
    switch (option) {
      case ACTION_OPTIONS.DELETE:
        handleAlertDeleteOpen();
        break;
      case ACTION_OPTIONS.EDIT:
        setCustomUpdateView({ viewState: true, data: rowData });
        break;
    }
  };

  const handleAlertDeleteOpen = () => {
    setDeleteOpen(!isDeleteOpen);
  };

  const columns = [
    {
      field: "id"
    },
    {
      field: "fromDate"
    },
    {
      field: "toDate"
    },
    {
      field: "isDayOff"
    },
    {
      field: "days",
      headerName: locales[language].DAYS,
      headerAlign: "left",
      minWidth: 100,
      flex: 1,
      align: "left"
    },
    {
      field: "startTime",
      headerName: locales[language].START_TIME,
      headerAlign: "left",
      minWidth: 25,
      flex: 1,
      align: "left"
    },
    {
      field: "endTime",
      headerName: locales[language].END_TIME,
      headerAlign: "left",
      minWidth: 25,
      flex: 1,
      align: "left"
    },
    {
      field: "note",
      headerName: locales[language].NOTES,
      headerAlign: "left",
      minWidth: 70,
      flex: 1,
      align: "left"
    },
    {
      field: "actions",
      headerAlign: "left",
      align: "left",
      headerName: locales[language].ACTIONS,
      width: 100,
      renderCell: (params) => {
        const OptionsArray = [];
        if (params?.row?.isUpdateAllowed) {
          OptionsArray.push(ACTION_OPTIONS.EDIT);
        }
        if (params?.row?.isDeleteAllowed) {
          OptionsArray.push(ACTION_OPTIONS.DELETE);
        }
        return (
          <Box>
            <ActionMenu
              options={OptionsArray}
              handleAction={handleAction}
              rowData={params.row}
              isIconMenu={true}
            />
          </Box>
        );
      }
    }
  ];
  return (
    <>
      {isLoading && <Backdrop open={isLoading} />}{" "}
      {avaiablityList?.length > 0 ? (
        <Table
          hiddenColumnData={{
            // Hide columns status and traderName, the other columns will remain visible
            id: false,
            fromDate: false,
            toDate: false,
            isDayOff: false
          }}
          labelRowsPerPage={"Per"}
          rows={avaiablityList}
          columns={columns}
          hideFooter={false}
          hideFooterPagination={false}
        />
      ) : null}
      <ConfirmDialog
        open={isDeleteOpen}
        onClose={handleAlertDeleteOpen}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        onSave={() => deleteAvaiablityRecord(rowRecord)}
      >
        <Box component="div" sx={styleData.deleteBox}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default CustomAvaliablity;

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Typography
} from "@mui/material";
import { CALENDER_VIEWS, DATE_CONFIG, TIME_FORMAT } from "@config/app-config";
import { HeaderDateDayView, HeaderDateWeekView } from "../../../staff-calendar/calendar/components/customPickersDay";
import React, { useEffect } from "react";

import CloseIcon from "@mui/icons-material/Close";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { get as _get } from "lodash";
import { locales } from "@translations";
import moment from "moment";
import rightArrowBlue from "@assets/images/svg/right-arrow-blue.svg";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ClientCancelAppointment(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigate = useNavigate();
  const {
    open,
    closeDialog,
    cancelEventDialogData,
    selectedDate,
    practitionerDetails,
    endOfWeek,
    weekStartDate,
    calendarView,
    showMyCalendar
  } = props;

  cancelEventDialogData?.sort((a, b) => {
    const dateA = new Date(a.startTime);
    const dateB = new Date(b.startTime);
    return dateA - dateB;
  });

  const handleClose = () => {
    closeDialog();
  };
  const navigateToViewDetails = (item, key) => {
    item.practitionerDetails = practitionerDetails;
    item.start = selectedDate;
    if (calendarView === CALENDER_VIEWS.WEEK) {
      item.start = weekStartDate;
    }
    closeDialog();
    navigate("/appointment-details", { state: { selectedEvent: item, showMyCalendar, calendarView } });
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <Dialog
        fullWidth
        maxWidth="md"
        open={open}
        aria-labelledby="responsive-dialog-title"
        sx={DialogStyles().cancelDialog}
      >
        <Paper variant="outlined" sx={DialogStyles().cancelDialogPaper}>
          <DialogTitle id="responsive-dialog-title" sx={DialogStyles().cancelDialogPaper}>
            <Box sx={DialogStyles().cancelDialogBox}>
              <Typography sx={DialogStyles().cancelTypography}>Client Canceled Appointments</Typography>
              <CloseIcon onClick={handleClose} sx={DialogStyles().cancelCloseIcon}></CloseIcon>
            </Box>
            <Box sx={DialogStyles().textAlignCenter}>
              <Typography sx={DialogStyles().cancelBoxTypography}>
                {selectedDate && calendarView === "day"
                  ? moment(selectedDate).format(DATE_CONFIG.DATE_AND_MONTH_FORMAT) +
                    " " +
                    moment(selectedDate).format(DATE_CONFIG.DATE_YEAR_FORMAT)
                  : moment(weekStartDate).format("DD") +
                    "-" +
                    moment(endOfWeek).format(DATE_CONFIG.DATE_AND_MONTH_FORMAT) +
                    " " +
                    moment(endOfWeek).format(DATE_CONFIG.DATE_YEAR_FORMAT)}
              </Typography>
            </Box>
          </DialogTitle>
          {cancelEventDialogData &&
            cancelEventDialogData.map((item, key) => {
              return (
                <DialogContent key={key} sx={DialogStyles().cancelDialogContent}>
                  <Box sx={{ marginBottom: "24px" }}>
                    <Typography sx={DialogStyles().cancelDialogContentBox}>
                      {item?.firstName + " " + item?.lastName}
                    </Typography>
                    <Typography sx={DialogStyles().cancelClientType}>{item?.clientType}</Typography>
                    {item && item?.services && item?.services?.length && (
                      <>
                        <Typography sx={DialogStyles().cancelServiceName}>
                          {item.services.find((x) => x.eventInstanceId === item.eventInstanceId)?.parentServiceName}{" "}
                          {item.services.find((x) => x.eventInstanceId === item.eventInstanceId)?.name}
                        </Typography>
                        <Typography sx={DialogStyles().cancelServiceName}>
                          {item.services
                            .find((x) => x.eventInstanceId === item.eventInstanceId)
                            ?.addOn?.map((addOn) => addOn?.name)
                            .join(",")}
                        </Typography>
                      </>
                    )}
                    <Box sx={DialogStyles().cancelTime}>
                      <Typography sx={DialogStyles().cancelTimeContent}>
                        {calendarView === "week"
                          ? item?.start && moment(item?.start).format(DATE_CONFIG.DATE_MONTH_YEAR_FORMAT + " | ")
                          : ""}
                        {item?.start && moment(item?.start).format(TIME_FORMAT.TIME)}
                        {"-"}
                        {item?.end && moment(item?.end).format(TIME_FORMAT.TIME)} {"|"}{" "}
                        {item && _get(item, "services[0].name")}
                      </Typography>
                      <Button sx={DialogStyles().cancelSubmitBtn} onClick={() => navigateToViewDetails(item, key)}>
                        View Details
                        <img src={rightArrowBlue} style={DialogStyles().cancelImgDir} />
                      </Button>
                    </Box>
                  </Box>
                  <Box>
                    <Divider />
                  </Box>
                </DialogContent>
              );
            })}

          <DialogActions sx={DialogStyles().cancelActionBtn}>
            <Button onClick={handleClose} type="submit" sx={DialogStyles().cancelOkBtn}>
              Okay
            </Button>
          </DialogActions>
        </Paper>
      </Dialog>
    </>
  );
}

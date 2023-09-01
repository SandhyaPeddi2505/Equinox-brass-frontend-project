import React, { useEffect } from "react";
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
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import { useSelector } from "react-redux";
import rightArrowBlue from "@assets/images/svg/right-arrow-blue.svg";
import CloseIcon from "@mui/icons-material/Close";
import { locales } from "@translations";

export default function ClientCancelAppointment(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigate = useNavigate();
  const { open, closeDialog, cancelEventDialogData, selectedDate, practitionerDetails } = props;
  // console.log(practitionerDetails, "practitionerDetails");

  const handleClose = () => {
    closeDialog();
  };
  const navigateToViewDetails = (item, key) => {
    item.practitionerDetails = practitionerDetails;
    item.start = selectedDate;
    closeDialog();
    navigate("/appointment-details", { state: { selectedEvent: item } });
  };
  useEffect(() => {
    window.scroll(0, 0);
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
                {selectedDate && moment(selectedDate).format(DATE_CONFIG.DATE_MONTH_YEAR_FORMAT)}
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
                    <Typography sx={DialogStyles().cancelServiceName}>
                      {item && item.services[0]?.parentServiceName + " " + item.services[0]?.name}
                    </Typography>
                    <Box sx={DialogStyles().cancelTime}>
                      <Typography sx={DialogStyles().cancelTimeContent}>
                        {/* 8:00 AM - 9:30 AM | 90 min. */}
                        {item && item.services[0]?.name}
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
            <Button type="submit" autoFocus sx={DialogStyles().cancelOkBtn}>
              Okay
            </Button>
          </DialogActions>
        </Paper>
      </Dialog>
    </>
  );
}

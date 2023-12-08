import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { refreshClientInfo } from "@redux/slices/client/refreshClientInfo.slice";
import { getClientDetails } from "@redux/slices/client/details.slice";
import Backdrop from "@components/loader";
import AppointmentStyles from "../AppointmentStyleConstants";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import PropTypes from "prop-types";
function RefreshClientInfo({ clientDetails }) {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const navigations = useSelector((state) => state.navigationMenus);
  const { language } = globalReducer;
  const createdBy = navigations?.data?.userId;
  const [isLoading, setIsLoading] = useState(false);
  console.log(clientDetails, "clientDetails");
  const handleClick = () => {
    const payload = {
      clientId: null,
      clientExternalId: clientDetails?.externalId,
      modifiedBy: createdBy
    };
    setIsLoading(true);
    dispatch(refreshClientInfo(payload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        if (resp) dispatch(getClientDetails(clientDetails?.externalId));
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
  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <Box onClick={handleClick} sx={AppointmentStyles().refreshClientBox}>
      <RestartAltIcon sx={AppointmentStyles().refreshClientIcon} />{" "}
      <Typography sx={AppointmentStyles().refreshClientText}>{locales[language].REFRESH_CLIENT_INFO}</Typography>
    </Box>
  );
}
RefreshClientInfo.propTypes = {
  clientDetails: PropTypes.object.isRequired
};
export default RefreshClientInfo;

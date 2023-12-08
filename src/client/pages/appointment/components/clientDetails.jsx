import React from "react";
import { Typography, Box, Grid, Divider, Link } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { styled } from "@mui/material/styles";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";

import dialogUserImg from "@assets/images/user-img.png";
import VISA from "@assets/images/svg/visa.svg";
import MASTER from "@assets/images/svg/Mastercard.svg";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import CardsMenu from "./cardsMenu";
import moment from "moment";
import { first as _first, takeRight as _takeRight } from "lodash";
import { renderMemberStatus } from "@utils/calender";
import { renderCardIcon } from "@utils/client";
import ClientStyles from "../../client/ClientStyleConstants";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";
import RefreshClientInfo from "./refreshClientInfo";
import PropTypes from "prop-types";

const CustomTooltip = styled(({ className, ...props }) => <Tooltip {...props} classes={{ popper: className }} />)(
  ({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: "#232429",
      color: "#DDDEE4",
      fontSize: 11,
      borderRadius: "0px",
      fontWeight: "normal"
    }
  })
);

const ClientDetails = ({ detailsData }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const cardImages = {
    VISA,
    MASTER
  };
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;

  return (
    <>
      <div style={{ marginTop: "10px" }}>
        <Box sx={ClientStyles().userHeaderBoxContent}>
          <img
            src={detailsData?.profileImage || dialogUserImg}
            alt="logo-icon"
            style={ClientStyles().profileImageStyle}
          />
          <Typography sx={ClientStyles().profileTypography}>
            {`${detailsData?.firstName} ${detailsData?.lastName}`}
            <br />
            <Box sx={{ display: "flex", mt: 1 }}>
              <Typography sx={ClientStyles().userHeaderContent}>
                {locales[language].CLIENT_ID} -{" "}
                <span style={{ color: "rgba(35, 36, 41, 1)", marginRight: 15 }}>{detailsData?.externalId}</span>
              </Typography>

              <Typography sx={ClientStyles().userHeaderContent}>
                {renderMemberStatus(detailsData?.membershipStatus)}
              </Typography>
              <Box sx={{ marginLeft: "50px" }}>
                <RefreshClientInfo clientDetails={detailsData} />
              </Box>
            </Box>
          </Typography>
        </Box>
      </div>
      <Divider sx={AppointmentStyles().dividerStyle} />
      <Grid container spacing={2} mb={3}>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].PHONE}</Typography>
          <Typography sx={AppointmentStyles().userHeaderSubContent}>{detailsData?.phoneNo}</Typography>
        </Grid>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].EMAIL}</Typography>
          <CustomTooltip title={detailsData?.email}>
            <Typography sx={AppointmentStyles().userHeaderSubContent}>{detailsData?.email}</Typography>
          </CustomTooltip>
        </Grid>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].BIRTHDAY}</Typography>
          <Typography sx={AppointmentStyles().userHeaderSubContent}>
            {detailsData?.birthDate ? moment(detailsData?.birthDate).format(dateFormat) : ""}{" "}
          </Typography>
        </Grid>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].LAST_PRACTITIONER} </Typography>
          <CustomTooltip title={detailsData?.lastPractitioner}>
            <Typography sx={AppointmentStyles().userHeaderSubContent}>{detailsData?.lastPractitioner || ""}</Typography>
          </CustomTooltip>
        </Grid>
        <Grid item lg={4} md={4}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].CARD_DETAILS}</Typography>
          {detailsData?.cardOnFile?.length ? (
            <Typography sx={{ ...AppointmentStyles().userHeaderSubContent, ...AppointmentStyles().cardMenuLabelStyle }}>
              {renderCardIcon(_first(detailsData.cardOnFile)?.cardType) && (
                <img
                  src={renderCardIcon(_first(detailsData.cardOnFile)?.cardType)}
                  style={AppointmentStyles().visaIconStyle}
                  alt="card-icon"
                />
              )}
              XXXX XXXX XXXX {_takeRight(_first(detailsData.cardOnFile)?.cardNumber?.replace(/\s/g, ""), 4).join("")}
              {detailsData.cardOnFile.length - 1 > 0 ? (
                <Link sx={AppointmentStyles().linkStyle}>
                  <CardsMenu
                    cardImages={cardImages}
                    buttonLabel={`+${detailsData.cardOnFile.length - 1}`}
                    options={detailsData.cardOnFile}
                  />{" "}
                </Link>
              ) : (
                ""
              )}
            </Typography>
          ) : (
            ""
          )}
        </Grid>
      </Grid>
    </>
  );
};
ClientDetails.propTypes = {
  detailsData: PropTypes.object.isRequired
};
export default ClientDetails;

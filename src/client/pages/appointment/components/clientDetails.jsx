import React from "react";
import { Typography, Box, Grid, Divider, Link, Chip } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";

import dialogUserImg from "@assets/images/user-img.png";
import memberIdIcon from "@assets/images/svg/member-id-icon.svg";
import clientTypeIcon from "@assets/images/svg/client-type-icon.svg";
import VISA from "@assets/images/svg/visa.svg";
import MASTER from "@assets/images/svg/Mastercard.svg";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import CardsMenu from "./cardsMenu";
import moment from "moment";
import { DATE_CONFIG, MEMBERSHIP_TYPE } from "@config/app-config";
import { first as _first } from "lodash";
import ClientStyles from "@pages/client/ClientStyleConstants";

const ClientDetails = ({ detailsData }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const cardImages = {
    VISA,
    MASTER
  };

  return (
    <>
      <Box sx={AppointmentStyles().userHeaderBoxContent}>
        <Box>
          <img
            src={detailsData?.profileImage || dialogUserImg}
            alt="logo-icon"
            style={AppointmentStyles().profileImageStyle}
          />
        </Box>
        <Box>
          <Typography sx={AppointmentStyles().profileTypography}>
            {detailsData?.firstName} {detailsData?.lastName}
            <br />
            <Box sx={{ display: "flex", mt: 1 }}>
              <Typography sx={AppointmentStyles().userHeaderContent}>
                <img src={memberIdIcon} alt="logo-icon" style={AppointmentStyles().profileDetailsImageStyle} />{" "}
                {locales[language].MEMBER_ID} -{" "}
                <span style={AppointmentStyles().userHeaderSubContent}>{detailsData?.clientId}</span>
              </Typography>
              <Typography sx={AppointmentStyles().userHeaderContent}>
                <img src={clientTypeIcon} alt="logo-icon" style={AppointmentStyles().profileDetailsImageStyle} />{" "}
                {locales[language].CLIENT_TYPE} -{" "}
                {detailsData?.membershipStatus === MEMBERSHIP_TYPE.member && (
                  <Chip label={locales[language].MEMBER} size="small" sx={ClientStyles().profileChip}></Chip>
                )}
                {detailsData?.membershipStatus === MEMBERSHIP_TYPE.nonMember && (
                  <Chip
                    label={locales[language].NON_MEMBER}
                    size="small"
                    sx={ClientStyles().profileChipNonMember}
                  ></Chip>
                )}
                {(detailsData?.membershipStatus === MEMBERSHIP_TYPE.expired ||
                  detailsData?.membershipStatus === null) && (
                  <Chip label={locales[language].EXPIRED} size="small" sx={ClientStyles().profileChipExpired}></Chip>
                )}
              </Typography>
            </Box>
          </Typography>
        </Box>
      </Box>
      <Divider sx={AppointmentStyles().dividerStyle} />
      <Grid container spacing={2} mb={3}>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].PHONE}</Typography>
          <Typography sx={AppointmentStyles().userHeaderSubContent}>{detailsData?.phoneNo}</Typography>
        </Grid>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].EMAIL}</Typography>
          <Typography sx={AppointmentStyles().userHeaderSubContent}>{detailsData?.email}</Typography>
        </Grid>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].BIRTHDAY}</Typography>
          <Typography sx={AppointmentStyles().userHeaderSubContent}>
            {detailsData?.birthDate ? moment(detailsData?.birthDate).format(DATE_CONFIG.DATE_FORMAT) : ""}{" "}
          </Typography>
        </Grid>
        <Grid item lg={2} md={2}>
          <Typography sx={AppointmentStyles().userHeaderContent}>Last practitioner</Typography>
          <Typography sx={AppointmentStyles().userHeaderSubContent}>Leena, Mary</Typography>
        </Grid>
        <Grid item lg={4} md={4}>
          <Typography sx={AppointmentStyles().userHeaderContent}>{locales[language].CARD_DETAILS}</Typography>
          {detailsData?.cardOnFile?.length ? (
            <Typography sx={AppointmentStyles().userHeaderSubContent}>
              {cardImages[_first(detailsData.cardOnFile)?.cardType] && (
                <img
                  src={cardImages[_first(detailsData.cardOnFile)?.cardType]}
                  style={AppointmentStyles().visaIconStyle}
                  alt="card-icon"
                />
              )}
              XXXX XXXX XXXX {_first(detailsData.cardOnFile)?.cardNumber}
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
export default ClientDetails;

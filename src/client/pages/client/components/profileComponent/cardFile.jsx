import React from "react";
import { Box, FormControlLabel, Radio, Typography } from "@mui/material";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import { renderCardIcon } from "@utils/client";
import ClientStyles from "@pages/client/ClientStyleConstants";

function CardFile({ card, isEdit, ...rest }) {
  return (
    <>
      {isEdit && (
        <FormControlLabel
          sx={ClientStyles().cardOnRadio}
          value={card?.paySourceId}
          control={<Radio checked={card?.isChecked} {...rest} />}
        />
      )}
      <Box>
        <Typography sx={ClientStyles().cardType} gutterBottom>
          {card.cardType}
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: "500", color: (theme) => theme.palette.secondary.grey }}
          gutterBottom
        >
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="43px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={{ mr: 1, ...ClientStyles().dottedGreyCircle }} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={{ mr: 1, ...ClientStyles().dottedGreyCircle }} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={ClientStyles().dottedGreyCircle} />
          <FiberManualRecordRoundedIcon fontSize="3px" sx={{ mr: 1, ...ClientStyles().dottedGreyCircle }} />
          {card.cardNumber?.slice(-4)}
        </Typography>
      </Box>
      {renderCardIcon(card.cardType) ? (
        <img src={renderCardIcon(card.cardType)} style={ClientStyles().cardTypeImg} />
      ) : (
        <Box sx={{ marginTop: "12px" }}>
          <CreditCardOutlinedIcon />
        </Box>
      )}
    </>
  );
}

export default CardFile;

import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Box, Paper, Switch, Typography } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import EmailIcon from "@assets/images/svg/email-icon.svg";
import { locales } from "@translations";
import PropTypes from 'prop-types';

const EmailSettings = ({ onChange, isQuickReschedule, defaultValues }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [sendConfirmation, setSendConfirmation] = useState(defaultValues?.sendConfirmation ?? true);
  const [sendReminder, setSendReminder] = useState(defaultValues?.sendReminder ?? true);

  const handleSendConfirmationChange = (event) => {
    setSendConfirmation(event.target.checked);
    onChange('sendConfirmation', event.target.checked);
  };

  const handleSendReminderChange = (event) => {
    setSendReminder(event.target.checked);
    onChange('sendReminder', event.target.checked);
  };
  const renderEmaiIcon = () => {
    if(isQuickReschedule)
    {
        return <Typography sx={{fontSize: "12px"}}>{locales[language].EMAILS}</Typography>;
    } else {
        return (
            <>
                <img src={EmailIcon} alt="email icon" />
                <Typography sx={AppointmentStyles().notesTitle}>{locales[language].EMAILS}</Typography>
            </>
        )
    }
    
  }
  return (
    <Paper elevation={0} sx={AppointmentStyles().emailSettingPaper}>
        <Box sx={isQuickReschedule 
        ? AppointmentStyles().emailSettingPopupWrapper 
        : AppointmentStyles().emailSettingWrapper
      }>
            <Box sx={AppointmentStyles().emailSettingBlocks}>
                {renderEmaiIcon()}
            </Box>
            <Box sx={AppointmentStyles().emailSettingBlocks}>
                <Typography sx={isQuickReschedule ? { fontSize: "12px" } : {}}  >{locales[language].SEND_CONFIRMATION}</Typography>
                <Switch  
                sx={{
                    ".Mui-checked": {
                        ".MuiSwitch-thumb": {
                        color: "#8C71DF"
                        },
                        ".MuiSwitch-track": {
                        backgroundColor: "rgba(132, 133, 143, 0.8)"
                        }
                    }
                }} 
                checked={sendConfirmation} onChange={handleSendConfirmationChange} />
            </Box>
            <Box sx={AppointmentStyles().emailSettingBlocks}>
                <Typography sx={isQuickReschedule ? { fontSize: "12px" } : {}}>{locales[language].SEND_REMINDER}</Typography>
                <Switch sx={{
                    ".Mui-checked": {
                        ".MuiSwitch-thumb": {
                        color: "#8C71DF"
                        },
                        ".MuiSwitch-track": {
                        backgroundColor: "rgba(132, 133, 143, 0.8)"
                        }
                    }
                }} 
                checked={sendReminder} onChange={handleSendReminderChange} />
            </Box>
        </Box>
    </Paper>
  );
};

EmailSettings.propTypes = {
  onChange: PropTypes.func.isRequired,
  isQuickReschedule: PropTypes.bool.isRequired,
  defaultValues: PropTypes.shape({
    sendConfirmation: PropTypes.bool,
    sendReminder: PropTypes.bool,
  }),
};
export default EmailSettings;

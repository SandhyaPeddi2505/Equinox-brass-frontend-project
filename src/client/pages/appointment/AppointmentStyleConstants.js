const AppointmentStyles = () => {
  const dialogBoxMaxWidth = "xl";
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };
  const preferenceDialogTitle = {
    fontWeight: "600",
    fontSize: "16px",
    color: (theme) => theme.palette.header.groupText
  };

  const selectLocDesc = {
    marginBottom: "50px",
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const dateTimeText = {
    marginTop: "24px",
    marginBottom: "24px",
    fontWeight: "400",
    fontSize: "12px",
    color: "#232429"
  };
  const customerServiceContent = {
    fontWeight: "500",
    fontSize: "16px",
    color: "#55565E"
  };
  const paperForDateCalender = {
    bgcolor: "#FAFAFA",
    borderRadius: "10px",
    width: "100%"
  };
  const calendarnotesTitle = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.info.greyText,
    paddingRight: "12px"
  };
  const calendarnotesSubtitle = {
    fontWeight: "500",
    fontSize: "12px",
    color: (theme) => theme.palette.info.darkBlue
  };
  const badgeCircle = {
    "& .MuiBadge-anchorOriginBottomRightCircular": {
      right: "19px"
    }
  };
  const dividerText = {
    fontWeight: "400",
    fontSize: "12px",
    color: "#84858F"
  };
  return {
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    preferenceDialogTitle,
    customerServiceContent,
    selectLocDesc,
    paperForDateCalender,
    calendarnotesTitle,
    calendarnotesSubtitle,
    badgeCircle,
    dateTimeText,
    dividerText
  };
};
export default AppointmentStyles;

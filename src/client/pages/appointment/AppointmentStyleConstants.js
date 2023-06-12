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
    color: (theme) => theme.palette.header.main
  };
  const customerServiceContent = {
    fontWeight: "500",
    fontSize: "16px",
    color: "#55565E"
  };
  const tabsButton = {
    display: "flex",
    justifyContent: "end",
    border: "1px solid #EEE",
    padding: "10px",
    borderRadius: "12px"
  };
  const tabsTypography = { paddingLeft: "8px", paddingRight: "8px", fontWeight: "bold", marginTop: "2px" };
  const dialogTitle = { fontWeight: "600", fontSize: "16px", color: (theme) => theme.palette.header.groupText };
  const dialogTitleDesc = {
    marginBottom: "24px",
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const servicePackageButton = {
    marginLeft: "30px",
    backgroundColor: (theme) => theme.palette.button.active,
    color: (theme) => theme.palette.dark.main,
    height: "80%",
    "&:hover": { bgcolor: (theme) => theme.palette.button.active, cursor: "pointer" },
    padding: "8px 28px",
    textTransform: "capitalize"
  };
  const checkBoxTitle = {
    fontWeight: "700",
    fontSize: "13px",
    color: (theme) => theme.palette.header.groupText,
    marginBottom: "12px"
  };
  const checkBoxStyle = {
    color: "#E4E4E4",
    "&.Mui-checked": {
      color: "#8C71DF"
    }
  };
  const yourSelection = {
    marginBottom: "12px",
    marginLeft: "12px",
    fontWeight: "700",
    fontSize: "14px",
    color: (theme) => theme.palette.header.groupText
  };
  const yourSelectionDesc = {
    marginLeft: "12px",
    fontWeight: "400",
    fontSize: "12px",
    fontStyle: "italic",
    color: (theme) => theme.palette.secondary.grey
  };
  const checkBoxLabel = { fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText };
  const anyPractitioner = { fontWeight: "500", fontSize: "12px", color: (theme) => theme.palette.header.groupText };
  const serviceBalanceChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    width: "140px",
    height: "100%",
    pt: 0.3,
    pb: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const serviceAvailedChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    width: "140px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const collapseTableBody = {
    paddingBottom: 0,
    paddingTop: 0,
    backgroundColor: "#F3F1FC"
  };
  const tableBody = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    marginTop: "50px",
    width: "800px"
  };
  const tableHead = { fontWeight: "700", fontSize: "12px", color: (theme) => theme.palette.header.titleColor };
  const paperForDateCalender = {
    bgcolor: (theme) => theme.palette.background.paper,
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
    color: (theme) => theme.palette.secondary.grey
  };
  const locationRadioInfo = {
    fontWeight: "400",
    fontSize: "12px",
    color: "#A1A2AE",
    paddingTop: "9px"
  };
  const userHeaderBoxContent = {
    display: "flex",
    justifyContent: "start",
    marginTop: "28px"
  };
  const profileImageStyle = {
    width: "65px",
    marginRight: "12px"
  };
  const profileDetailsImageStyle = {
    width: "16px",
    marginRight: "6px",
    verticalAlign: "middle"
  };
  const visaIconStyle = {
    marginRight: "8px",
    verticalAlign: "sub"
  };
  const newAppointmentBox = { margin: "60px" };
  const dividerStyle = { margin: "18px 0" };
  const flexSpaceBetween = { display: "flex", justifyContent: "space-between" };
  const widthFull = { width: "100%" };
  const selectLocationPaper = { p: 2, marginTop: "42px", width: "536px" };
  const userHeaderContent = {
    color: "rgba(132, 133, 143, 1)",
    paddingRight: "8px",
    fontWeight: "400",
    fontSize: "12px"
  };
  const userHeaderSubContent = {
    color: "rgba(35, 36, 41, 1)",
    paddingRight: "8px",
    fontWeight: "400",
    fontSize: "12px"
  };
  const linkStyle = {
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "12px",
    color: "#8C71DF"
  };
  const profileTypography = { fontWeight: "700", fontSize: "14px" };
  const userDialogContainerWidth = {
    maxWidth: { xl: "1214px", lg: "1214px", md: "1214px", sm: "500px" },
    backgroundColor: "#fff"
  };
  return {
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    preferenceDialogTitle,
    customerServiceContent,
    selectLocDesc,
    tabsButton,
    tabsTypography,
    dialogTitle,
    dialogTitleDesc,
    servicePackageButton,
    checkBoxTitle,
    checkBoxStyle,
    checkBoxLabel,
    yourSelection,
    yourSelectionDesc,
    anyPractitioner,
    serviceBalanceChip,
    serviceAvailedChip,
    collapseTableBody,
    tableBody,
    tableHead,
    paperForDateCalender,
    calendarnotesTitle,
    calendarnotesSubtitle,
    badgeCircle,
    dateTimeText,
    locationRadioInfo,
    dividerText,
    userDialogContainerWidth,
    userHeaderBoxContent,
    userHeaderSubContent,
    profileImageStyle,
    profileDetailsImageStyle,
    visaIconStyle,
    newAppointmentBox,
    dividerStyle,
    flexSpaceBetween,
    widthFull,
    selectLocationPaper,
    profileTypography,
    userHeaderContent,
    linkStyle
  };
};
export default AppointmentStyles;

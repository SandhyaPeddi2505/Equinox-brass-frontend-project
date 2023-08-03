const FilterStyles = () => {
  const boxContentStyle = { width: "100%", height: "inherit", typography: "body1" };
  const boxContentChildStyle = { display: "block", marginBottom: "20px" };
  const profileTypography = {
    fontWeight: "700",
    fontSize: "16px",
    color: (theme) => theme.palette.header.groupText
  };
  const profileDesc = {
    fontWeight: "400",
    fontSize: "12px",
    marginTop: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const searchBar = { width: "500px", marginBottom: "26px" };
  const customerIdContainer = { display: "flex", marginTop: "4px" };
  const checkBoxStyle = {
    borderRadius: 0,
    color: "#E4E4E4",
    "&:hover": { backgroundColor: "transparent" },
    "&.Mui-checked": { color: "#8C71DF" }
  };
  const dateCalender = {
    width: "276px",
    maxHeight: "290px",
    "& .MuiDateCalendar-root": {}
  };
  const practitionerTabsBox = { marginBottom: "24px" };
  const appointmentTabs = {
    flexGrow: 1,
    backgroundColor: "transparent",
    maxWidth: { xs: 700, sm: 700, lg: 620 },
    paddingTop: "0",
    paddingBottom: "0",
    [`& .MuiTabs-scrollButtons`]: {
      color: "#fff",
      width: "20px",
      height: "20px",
      marginBottom: "13px",
      borderRadius: "50%",
      backgroundColor: "#8C71DF",
      "&.Mui-disabled": { opacity: 0 }
    },
    ".MuiPaper-root .MuiTabs-flexContainer button.MuiTab-root": { backgroundColor: "transparent" }
  };
  const tabsButtonAppointment = {
    display: "flex",
    justifyContent: "end",
    border: "1px solid #EEE",
    padding: "10px",
    borderRadius: "12px",
    backgroundColor: "#fafafa"
  };
  const tabsTypography = { paddingLeft: "8px", paddingRight: "8px", fontWeight: "bold", marginTop: "2px" };
  const tabWrapper = {
    backgroundColor: "background.paper",
    display: "flex"
  };
  const applyBtnWrapper = {
    display: "flex",
    position: "absolute",
    bottom: "0px",
    right: "0px",
    left: "200px",
    paddingBottom: "20px",
    "&:hover": {
      backgroundColor: "transparent"
    }
  };
  const verticalTab = {
    borderRight: "1px",
    borderColor: "divider",
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    minHeight: "80vh",
    minWidth: "210px"
  };
  const verticalTabZero = {
    p: "13px",
    paddingLeft: "18px",
    paddingBottom: "22px",
    borderBottom: "1px solid rgba(208, 209, 214, 0.1)",
    marginRight: "0px !important"
  };
  const addFiltersText = { fontWeight: "600", fontSize: "14px", color: "#1A1A1A", marginTop: "4px" };

  const dialogSuccessBoxPaperProps = { sx: { minHeight: "40vh" } };
  const appointmentDialogContent = {
    paddingTop: "0px",
    paddingLeft: "0px",
    paddingBottom: "0px"
  };
  const appointmentDoneBtn = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    display: "flex",
    marginLeft: "auto",
    marginRight: "auto"
  };
  const tabsTitle = {
    borderBottom: "1px solid rgba(208, 209, 214, 0.1)",
    marginRight: "0px !important",
    color: "#1A1A1A",
    fontWeight: "600",
    fontSize: "14px",
    alignItems: "flex-start",
    paddingLeft: "24px !important"
  };
  const clearAllText = {
    fontWeight: "600",
    fontSize: "12px",
    marginLeft: "12px",
    color: "#8C71DF",
    textTransform: "capitalize",
    textDecoration: "underline"
  };
  const selectedFilterText = { fontColor: "#484848", color: "#484848", fontWeight: "400", fontSize: "12px" };
  const checkBoxText = { fontWeight: "400", fontSize: "14px", color: (theme) => theme.palette.header.groupText };
  const customerIconClose = {
    left: "185px",
    bottom: "6px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const dateIconClose = {
    left: "409px",
    bottom: "6px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const genderIconClose = {
    left: "412px",
    bottom: "6px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const practitionerIconClose = {
    left: "185px",
    bottom: "6px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const servicesIconClose = {
    left: "65px",
    bottom: "6px",
    "&:hover": { backgroundColor: "transparent" }
  };
  return {
    boxContentStyle,
    boxContentChildStyle,
    profileTypography,
    searchBar,
    customerIdContainer,
    checkBoxStyle,
    dateCalender,
    practitionerTabsBox,
    appointmentTabs,
    tabsButtonAppointment,
    tabsTypography,
    tabWrapper,
    dialogSuccessBoxPaperProps,
    appointmentDialogContent,
    appointmentDoneBtn,
    verticalTab,
    applyBtnWrapper,
    profileDesc,
    tabsTitle,
    verticalTabZero,
    addFiltersText,
    clearAllText,
    selectedFilterText,
    checkBoxText,
    customerIconClose,
    dateIconClose,
    genderIconClose,
    practitionerIconClose,
    servicesIconClose
  };
};

export default FilterStyles;

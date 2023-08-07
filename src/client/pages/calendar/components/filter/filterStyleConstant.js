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
      marginTop: "12px",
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
    borderBottom: "0.50px #D0D1D6 solid",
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
    opacity: 0.6,
    color: "#1A1A1A",
    fontSize: "14px",
    fontWeight: "600",
    alignItems: "flex-start",
    paddingLeft: "24px !important",
    "&.MuiTab-root": {
      height: "70px"
    },
    "&.Mui-selected": {
      color: "#1A1A1A",
      fontWeight: "600",
      fontSize: "14px",
      opacity: "1"
    }
  };
  const clearAllText = {
    color: "#8C71DF",
    opacity: 0.5,
    fontWeight: "600",
    fontSize: "12px",
    marginLeft: "12px",
    textTransform: "capitalize",
    textDecoration: "underline"
  };
  const selectedFilterText = { color: "rgba(72, 72, 72, 0.28)", fontWeight: "400", fontSize: "12px" };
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

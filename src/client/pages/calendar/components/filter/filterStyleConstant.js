const FilterStyles = () => {
  const boxContentStyle = { width: "100%", height: "inherit", typography: "body1" };
  const boxContentChildStyle = { display: "block" };
  const profileTypography = {
    fontWeight: "700",
    fontSize: "16px",
    marginTop: "12px",
    color: (theme) => theme.palette.header.groupText
  };
  const profileDesc = {
    fontWeight: "400",
    fontSize: "12px",
    marginTop: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const searchBar = { width: "460px", marginTop: "20px", marginBottom: "24px" };
  const customerIdContainer = { display: "flex", mt: 1 };
  const checkBoxStyle = {
    borderRadius: 0,
    color: "#E4E4E4",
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
    maxWidth: { xs: 700, sm: 700, lg: 450 },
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
    marginTop: "12px"
  };
  const verticalTab = {
    borderRight: "1px",
    borderColor: "divider",
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    minHeight: "80vh"
  };
  const verticalTabZero = {
    p: 3,
    borderBottom: "1px solid rgba(208, 209, 214, 0.1)",
    marginRight: "0px !important"
  };
  const addFiltersText = { fontWeight: "600", fontSize: "14px", color: "#1A1A1A", marginTop: "4px" };

  const dialogSuccessBoxPaperProps = { sx: { minHeight: "40vh" } };
  const appointmentDialogContent = { paddingTop: "0px", paddingLeft: "0px", paddingBottom: "0px" };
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
    fontSize: "14px"
  };
  const clearAllText = { fontWeight: "600", fontSize: "12px", marginLeft: "12px", color: "#8C71DF" };
  const selectedFilterText = { fontColor: "#48484847", color: "#48484847", fontWeight: "400", fontSize: "12px" };
  const checkBoxText = { fontWeight: "400", fontSize: "14px", color: (theme) => theme.palette.header.groupText };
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
    checkBoxText
  };
};

export default FilterStyles;

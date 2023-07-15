const FilterStyles = () => {
  const boxContentStyle = { width: "100%", height: "inherit", typography: "body1" };
  const boxContentChildStyle = { display: "block" };
  const profileTypography = { fontWeight: "700", fontSize: "14px", marginTop: "12px" };
  const searchBar = { width: "100%" };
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
    maxWidth: { xs: 700, sm: 700, lg: "100%" },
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
    display: "flex"
  };
  const verticalTab = { borderRight: 1, borderColor: "divider" }
  const dialogSuccessBoxPaperProps = { sx: { minHeight: "40vh" } };
  const appointmentDialogContent = { paddingTop: "0px" };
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
    applyBtnWrapper
  };
};

export default FilterStyles;
const AppointmentStyles = () => {
  const dialogBoxMaxWidth = "xl";
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };
  const dialogBoxPaperPropsAppointment = {
    sx: {
      minHeight: {
        xxxl: "52vh",
        xxl: "67vh",
        xl: "67vh",
        tripplelg: "66vh",
        doublelg: "65vh",
        lg: "91vh",
        md: "67vh",
        sm: "67vh"
      },
      overflowY: "scroll",
      msOverflowStyle: "move",
      "&::-webkit-scrollbar": {
        display: "none"
      },
      scrollbarWidth: "none"
    }
  };
  const preferenceDialogTitle = {
    fontWeight: "600",
    fontSize: "16px",
    color: (theme) => theme.palette.header.groupText
  };
  const dropdownItem = {
    style: {
      backgroundColor: "#fff",
      paddingTop: "12px",
      "&:hover": {
        backgroundColor: "transparent"
      }
    }
  };
  const addNewCustomerWrapper = { margin: "32px 55px", height: "400px", overflowY: "auto" };
  const addNewCustomer = { marginBottom: "4px", color: "#232429", fontSize: "16px", fontWeight: "600" };
  const addNewCustomerSubtext = { marginBottom: "16px", color: "#84858F", fontSize: "12px", fontWeight: "400" };
  const yearText = { color: "#84858F" };
  const selectLocDesc = {
    marginBottom: "25px",
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const selectLocDescNote = {
    marginBottom: "50px",
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey,
    marginTop: "16px"
  };
  const dateTimeText = {
    marginTop: "24px",
    marginBottom: "24px",
    fontWeight: "400",
    fontSize: "14px",
    color: (theme) => theme.palette.header.groupText
  };
  const customerServiceContent = {
    fontWeight: "500",
    fontSize: "16px",
    width: "74%",
    color: "#55565E"
  };
  const tabsButton = {
    display: "flex",
    justifyContent: "end",
    border: "1px solid #EEE",
    padding: "10px",
    borderRadius: "12px"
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
  const dialogTitle = { fontWeight: "600", fontSize: "16px", color: (theme) => theme.palette.header.groupText };
  const dialogTitleDesc = {
    marginBottom: "24px",
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const servicePackageButton = {
    marginLeft: "22px",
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
    "&:hover": { backgroundColor: "transparent" },
    "&.Mui-checked": {
      color: "#8C71DF"
    },

    "&.MuiTreeItem-label": { color: "#232429", fontSize: "12px", fontWeight: "400" }
  };
  const disabledCheckBoxStyle = {
    color: "#E4E4E4",
    "&.Mui-checked": {
      color: "#ccc"
    },

    "&.MuiTreeItem-label": { color: "#232429", fontSize: "12px", fontWeight: "500" }
  };
  const otherAppointmentDialog = {
    width: "600px",
    margin: "auto"
  };
  const recurringCheckBox = {
    color: "#E4E4E4",
    "&:hover": { backgroundColor: "transparent" },
    "&.Mui-checked": {
      color: "#8C71DF"
    },
    "&.MuiTreeItem-label": { color: "#232429", fontSize: "12px", fontWeight: "400" }
  };
  const otherAppointmentDialogPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };
  const otherAppointmentDialogTitleWrapper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };
  const otherAppointmentDialogTitle = {
    fontSize: "14px",
    fontWeight: "bold",
    color: (theme) => theme.palette.header.titleColor
  };
  const otherAppointmentDialogWrapper = {
    display: "flex",
    justifyContent: "space-between",
    marginLeft: "4px",
    marginRight: "1px"
  };
  const otherAppointmentDialogClose = {
    color: (theme) => theme.palette.secondary.main,
    float: "right"
  };
  const otherAppointmentDialogContentBg = {
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };
  const otherAppointmentDialogContent = {
    display: "flex",
    justifyContent: "start",
    marginBottom: "40px"
  };
  const otherAppointmentTime = { color: "#232429", fontSize: "14px", fontWeight: "600" };

  const otherAppointmentDate = { color: "#232429", fontSize: "14px", fontWeight: "600", marginRight: "40px" };
  const otherAppointmentTabSection = { display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)", // 2 columns
  gridTemplateRows: "repeat(2, auto)", // 2 rows
  gridGap: "10px",
  marginBottom: "10px" };
  const otherAppointmentTabButton = {
    width: "100%",
    color: "#84858F",
    fontSize: "14px",
    fontWeight: "500",
    padding: "8px 20px",
    border: "0.50px #84858F solid",
    textTransform: "capitalize"
  };
  const otherApointmentErrorText = {
    color: (theme) => theme.palette.error.main,
    fontWight: "400",
    fontSize: "0.75rem",
    marginBottom: "10px"
  };
  const otherAppointmentTabButtonActive = {
    width: "100%",
    color: (theme) => theme.palette.button.contrastText,
    fontSize: "14px",
    fontWeight: "500",
    padding: "8px 20px",
    border: "0.50px #84858F solid",
    textTransform: "capitalize",
    bgcolor: (theme) => theme.palette.button.main,
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const otherAppointmentSubmitButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    mt: 0,
    mb: 3,
    pl: 3,
    pr: 3,
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize"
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
    marginTop: "0px",
    width: "800px"
  };
  const tableHead = { fontWeight: "700", fontSize: "12px", color: (theme) => theme.palette.header.titleColor };
  const paperForDateCalender = {
    bgcolor: (theme) => theme.palette.background.paper,
    borderRadius: "10px",
    width: "110%"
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
    fontSize: "14px",
    color: (theme) => theme.palette.secondary.grey
  };
  const profileSummaryBox = {
    padding: "24px",
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "100%",
    boxShadow: "none"
  };
  const profileName = { fontWeight: "600", fontSize: "13px", color: (theme) => theme.palette.header.groupText };
  const summarySubTitleDescription = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey,
    paddingBottom: "12px",
    borderBottom: "0.35px #BABAC0 solid"
  };
  const summarySubTitle = { fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey };
  const summaryDataLabel = { fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText };
  const bookingSummaryTitle = {
    marginTop: "24px",
    marginBottom: "24px",
    fontWeight: "600",
    fontSize: "16px",
    color: (theme) => theme.palette.header.groupText
  };
  const summaryClose = {
    left: "37px",
    color: (theme) => theme.palette.secondary.main,
    "&:hover": { backgroundColor: "transparent" }
  };
  const descriptionPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    border: 1,
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    borderRadius: "8px",
    boxShadow: "none !important",
    "&.MuiPaper-root": {
      boxShadow: "none"
    }
  };
  const descriptionTitle = {
    fontWeight: "600",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText,
    display: "flex"
  };
  const microdermabrasionBox = { backgroundColor: "#F9FAFD", padding: "8px" };
  const microdermabrasionRate = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText
  };
  const addOnOxygen = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const rateCloseButton = {
    marginLeft: "12px",
    color: (theme) => theme.palette.button.main,
    cursor: "pointer",
    width: "0.8em",
    height: "0.8em"
  };
  const addMoreLink = { marginTop: "12px", marginBottom: "12px" };
  const descriptionLabel = {
    fontWeight: "600",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText
  };
  const gratuityCollapseBox = {
    width: "10%",
    paddingLeft: "12px",
    paddingRight: "40px",
    paddingTop: "6px",
    paddingBottom: "6px",
    border: "1px solid rgba(0, 0, 0, 0.12)",
    height: "33px"
  };

  const gratuitySelected = {
    width: "10%",
    paddingLeft: "12px",
    paddingRight: "40px",
    paddingTop: "6px",
    paddingBottom: "6px",
    border: "1px solid #6391FC",
    height: "33px"
  };

  const gratuityInCashCollapseBox = {
    width: "25%",
    paddingLeft: "0px",
    paddingRight: "0px",
    paddingTop: "2px",
    paddingBottom: "2px",
    border: "1px solid rgba(0, 0, 0, 0.12)",
    height: "23px",
    textAlign: "center",
    cursor: "pointer"
  };
  const gratuityInCashSelected = {
    width: "25%",
    paddingLeft: "0px",
    paddingRight: "0px",
    paddingTop: "2px",
    paddingBottom: "2px",
    border: "1px solid #6391FC",
    height: "23px",
    textAlign: "center",
    cursor: "pointer"
  };
  const gratuityCustomBox = {
    width: "10%",
    paddingLeft: "5px",
    paddingRight: "60px",
    paddingTop: "6px",
    paddingBottom: "6px",
    border: "1px solid rgba(0, 0, 0, 0.12)"
  };
  const addMoreLinkText = {
    color: "#8C71DF  !important",
    textTransform: "capitalize",
    fontSize: "12px",
    fontWeight: "500",
    textDecoration: "underline",
    "&:hover": {
      textDecoration: "underline",
      backgroundColor: "transparent"
    }
  };
  const recurringCollapseBox = {
    backgroundColor: "#F7F5FD",
    paddingTop: "12px",
    paddingBottom: "12px",
    paddingLeft: "12px",
    paddingRight: "12px"
  };
  const recurringEventDetails = {
    fontWeight: "600",
    fontSize: "14px",
    color: (theme) => theme.palette.header.groupText
  };
  const subTotalTaxText = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText
  };
  const recurringCollapseText = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const paymentCardPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    border: 1,
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    borderRadius: "8px"
  };
  const summaryTotal = {
    fontWeight: "600",
    fontSize: "16px",
    color: (theme) => theme.palette.header.groupText
  };
  const paymentCardDescription = {
    fontWeight: "600",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText,
    textAlign: "center"
  };
  const addNewGiftCard = {
    border: "1px solid rgba(235, 235, 237, 1)",
    borderRadius: "4px",
    padding: 1,
    marginTop: "24px",
    marginBottom: "24px",
    fontWeight: "400",
    fontSize: "12px",
    textAlign: "center",
    cursor: "pointer",
    color: "#84858F",
    display: "flex",
    justifyContent: "center"
  };
  const notesSummaryPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    border: 1,
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    borderRadius: "8px"
  };
  const notesTitle = {
    fontWeight: "400",
    fontSize: "14px",
    color: (theme) => theme.palette.header.groupText
  };
  const notesDescription = {
    color: (theme) => theme.palette.secondary.grey,
    width: "100%",
    border: "none",
    "& .MuiOutlinedInputNotchedOutline": {
      border: "none"
    },
    "& .MuiInputBaseInput": {
      border: "none"
    }
  };
  const customGratuityDropdown = {
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none"
    }
  };
  const summaryBackButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    bordercolor: (theme) => theme.palette.button.main,
    padding: "8px 28px",
    textTransform: "capitalize",
    mr: 2,
    "&:hover": { backgroundColor: "transparent" }
  };
  const summarySelectButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    "&:disabled": {
      cursor: "not-allowed",
      pointerEvents: "unset"
    }
  };
  const emailSettingPaper = {
    ...notesSummaryPaper
  };
  const emailSettingWrapper = {
    display: "flex", flexDirection: "row", gap: 2, padding: 2, justifyContent: "space-between"
  };
  const emailSettingPopupWrapper = {
    display: "flex", flexDirection: "row", gap: 1, padding: 1, justifyContent: "space-between"
  };
  const emailSettingBlocks = { display: "flex", alignItems: "center", gap: 1 };
  const locationRadioInfo = {
    fontWeight: "400",
    fontSize: "12px",
    color: "#A1A2AE",
    paddingTop: "9px",
    lineHeight: 4
  };
  const userHeaderBoxContent = {
    display: "flex",
    justifyContent: "start",
    marginTop: "28px"
  };
  const profileImageStyle = {
    width: "65px",
    marginRight: "12px",
    borderRadius: "50%"
  };
  const profileDetailsImageStyle = {
    width: "16px",
    marginRight: "3px",
    verticalAlign: "middle"
  };
  const visaIconStyle = {
    marginRight: "8px",
    verticalAlign: "sub"
  };
  const newAppointmentBox = { margin: { lg: "60px", md: "22px" }, marginTop: "28px" };
  const dividerStyle = { margin: "18px 0" };
  const flexSpaceBetween = { display: "flex", justifyContent: "space-between" };
  const widthFull = { width: "100%" };
  const selectLocationPaper = { p: 2, marginTop: "42px", width: "536px", borderRadius: "10px" };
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
    fontSize: "12px",
    paddingTop: "5px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whitespace: "nowrap"
  };
  const servicePackageCollapseHead = {
    padding: "16px",
    fontWeight: "600",
    fontSize: "12px",
    color: "rgba(44, 46, 72, 0.8)"
  };
  const servicePackageCollapseFirst = {
    padding: "16px",
    fontWeight: "600",
    fontSize: "12px",
    color: "#131517"
  };
  const servicePackageCollapseSecond = { padding: "16px", fontWeight: "500", fontSize: "12px", color: "#232429" };
  const linkStyle = {
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "12px",
    color: "#8C71DF",
    marginTop: "-10px"
  };
  const profileTypography = { fontWeight: "700", fontSize: "14px", marginTop: "9px" };
  const userDialogContainerWidth = {
    maxWidth: { xl: "1214px", lg: "1214px", md: "1214px", sm: "500px" },
    backgroundColor: "#fff"
  };
  const selectedServiceHeader = {
    marginTop: "12px",
    marginBottom: "6px",
    marginLeft: "12px",
    fontWeight: "700",
    fontSize: "12px",
    display: "flex",
    color: "#8C71DF"
  };
  const selectedServiceIcon = {
    width: "20px"
  };
  const selectedServiceDesc = {
    marginBottom: "6px",
    marginLeft: "12px",
    color: "#232429",
    fontSize: "12px",
    fontWeight: "500",
    "&.MuiChip-root": { height: "24px" }
  };
  const activeServicePackageButton = {
    marginLeft: "22px",
    backgroundColor: (theme) => theme.palette.button.active,
    color: (theme) => theme.palette.dark.main,
    height: "80%",
    "&:hover": { bgcolor: (theme) => theme.palette.button.active, cursor: "pointer" },
    padding: "8px 28px",
    textTransform: "capitalize",
    border: 1,
    borderColor: (theme) => theme.palette.primary.main,
    borderRadius: "4px"
  };
  const appointmentLoader = {
    display: "flex",
    margin: "20px auto"
  };
  const appointmentDateChip = {
    minWidth: "244px",
    border: "0.15px #8C71DF solid",
    backgroundColor: "#F5F6FA",
    height: "42px",
    borderRadius: "40px",
    display: "flex",
    "& .MuiChip-label": {
      width: "100%",
      lineHeight: "18px"
    }
  };
  const servicePackageChip = {
    backgroundColor: "#EFEFEF",
    padding: "11px 16px",
    margin: "16px",
    display: "flex",
    borderRadius: "4px",
    justifyContent: "space-between"
  };
  const servicePackageChipHeader = {
    fontSize: "13px",
    fontWeight: 500,
    color: "#232429"
  };
  const servicePackageChipSubHeader = {
    color: "#84858F",
    fontWeight: 400,
    fontSize: "12px",
    paddingTop: "1px"
  };
  const servicePackageChipDelete = {
    backgroundColor: "rgba(0, 0, 0, 0.26)",
    color: "#fff",
    borderRadius: "40px",
    width: "0.7em",
    height: "0.7em",
    padding: "2px",
    "&:hover": { bgcolor: "rgba(0, 0, 0, 0.4)", cursor: "pointer" }
  };
  const servicePackageChipLink = {
    color: (theme) => theme.palette.error.main,
    marginTop: "12px",
    textDecoration: "underline",
    fontWeight: 500,
    fontSize: "11px",
    "&:hover": { cursor: "pointer" }
  };
  const serviceNoteText = {
    fontSize: "12px",
    fontStyle: "italic",
    color: "#84858F",
    fontWeight: "400",
    marginTop: "28px"
  };
  const serviceNoteToolTip = {
    width: "16px",
    marginRight: "5px",
    height: "12px"
  };
  const serviceToolTipIcon = {
    marginLeft: "5px",
    width: "15px"
  };
  const tooltipLink = {
    fontSize: "14px",
    color: (theme) => theme.palette.button.active,
    textDecoration: "underline",
    cursor: "pointer",
    padding: "0 5px"
  };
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
      marginTop: "13px",
      borderRadius: "50%",
      backgroundColor: "#8C71DF",
      "&.Mui-disabled": { opacity: 0 }
    },
    ".MuiPaper-root .MuiTabs-flexContainer button.MuiTab-root": { backgroundColor: "transparent" }
  };
  const servicePackageContainerStyle = { marginTop: "40px" };
  const servicePackageContainerStyle2 = { margin: "40px 0" };
  const servicePackageText = { marginRight: "15px", color: "#565656", fontSize: "12px", fontWeight: "600" };
  const newAppointmentDetailsWrapper = {};
  const newAppointmentDialogBox = { textAlign: "end", bgcolor: "#fafafa" };
  const selectPractitionerWrapper = { marginLeft: "60px" };
  const newAppointmentDialogCloseIcon = { textAlign: "end", width: "28px" };
  const practitionerTabs = {
    flexGrow: 1,
    maxWidth: { xs: 700, sm: 700, lg: "100%" },
    paddingTop: "0",
    paddingBottom: "0",
    [`& .MuiTabs-scrollButtons`]: {
      color: "#FFF",
      width: "20px",
      height: "20px",
      marginTop: "13px",
      borderRadius: "50%",
      backgroundColor: "#8C71DF",
      "&.Mui-disabled": { opacity: 0 }
    }
  };
  const radioGroups = { marginTop: "18px", marginBottom: "18px" };
  const practitionerTabsBox = { marginBottom: "24px" };
  const subTabsButton = {
    display: "flex",
    justifyContent: "end",
    border: "unset",
    padding: "10px"
  };
  const availabiltyTabs = {
    ...practitionerTabs,
    borderBottom: "1px solid #EEE"
  };
  const activeTabGroup = {
    minWidth: "40px",
    border: "unset",
    borderBottom: 3,
    borderColor: (theme) => theme.palette.primary.main,
    marginRight: "8px",
    color: (theme) => theme.palette.primary.main,
    "&.MuiTab-root": {
      backgroundColor: "#fafafa"
    }
  };

  const deactiveTabGroup = {
    minWidth: "40px",
    border: "unset",
    marginRight: "8px",
    bgcolor: (theme) => theme.palette.button.contrastText,
    "&.MuiTab-root": {
      backgroundColor: "#fafafa"
    }
  };
  const activeSlotButton = {
    backgroundColor: "#6391FC !important",
    color: (theme) =>  `${theme.palette.button.contrastText} !important`,
    border: 1,
    padding: "8px 20px",
    fontSize: "12px",
    borderColor: "#6391FC",
    textTransform: "capitalize",
    "&:hover": {
      color: "#6391FC"
    }
  };
  const appointmentDialogContent = { paddingLeft: "0px", paddingTop: "0px" };
  const appointmentBox = { backgroundColor: "#FAFAFA", borderRadius: 10 };
  const appointmentDialogWrapper = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "4px",
    marginLeft: "8px"
  };
  const appointmentCloseBtn = { color: (theme) => theme.palette.secondary.main, mt: 3, mr: 2.5 };
  const appointmentTypographyWrapper = { ml: 3, mr: 3, mt: 2, mb: 2, textAlign: "center" };
  const appointmentDoneTypography = { marginBottom: "16px", color: "#232429", fontSize: 18, fontWeight: "600" };
  const appointmentContentTypography = { marginBottom: "16px", color: "#84858F", fontSize: 14, fontWeight: "400" };
  const appointmentDataBox = {
    ml: 3,
    mr: 3,
    mt: 2,
    mb: 2,
    textAlign: "center",
    border: "1px #8C71DF solid",
    borderRadius: "4px"
  };
  const appointmentClientName = {
    marginTop: "32px",
    marginBottom: "32px",
    color: "#232429",
    fontSize: "16px",
    fontWeight: "600"
  };
  const appointmentDataboxTypography = {
    marginBottom: "24px",
    color: "#232429",
    opacity: 0.7,
    fontSize: "14px",
    fontWeight: "500"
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

  const datepickerStyle = {
    width: "220",
    marginRight: "12px",
    svg: { color: "#8C71DF" }
  };
  const leftSpace = { marginLeft: "60px" };

  const repeatTypography = {
    fontWeight: "500",
    fontSize: "14px",
    color: (theme) => theme.palette.dark.main,
    marginLeft: "20px"
  };
  const recurringTimeText = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey,
    textAlign: "right",
    marginTop: "27px"
  };
  const recurringSelectLine = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.info.greyText,
    marginTop: "15px",
    marginLeft: "21px"
  };
  const optionalText = { fontWeight: "500", fontSize: "14px", color: "#84858F" };
  const addonTitle = {
    color: (theme) => theme.palette.secondary.main,
    fontWeight: "600",
    fontSize: "12px",
    padding: "5px"
  };
  const appointmentIconButton = {
    bottom: "23px",
    left: "40px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const appointmentClose = { color: (theme) => theme.palette.secondary.main, fontSize: 25 };
  const titleCloseBoxAppointment = {
    display: "flex",
    justifyContent: "space-between",
    width: { lg: "100%", md: "94%" }
  };
  const titleCloseBoxFilter = {
    display: "flex",
    justifyContent: "space-between",
    width: "105.5%"
  };
  const chipStyle = { height: "21px", width: "107px", paddingTop: "3px", paddingBottom: "0.2px" };
  const memberChip = {
    ...chipStyle,
    backgroundColor: (theme) => theme.palette.success.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan
  };

  const nonMemberChip = {
    ...chipStyle,
    backgroundColor: (theme) => theme.palette.success.contrastText,
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight
  };
  const employeeChip = {
    ...chipStyle,
    color: "#FF5733",
    border: 1,
    borderColor: "#FF5733"
  };
  const cancelledChip = {
    ...chipStyle,
    color: (theme) => theme.palette.error.dark,
    border: 1,
    borderColor: (theme) => theme.palette.error.dark
  };

  const expiredChip = {
    ...chipStyle,
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.lightRed,
    border: 1,
    borderColor: (theme) => theme.palette.error.lightRed
  };
  const cardOptionDropdownStyle = {
    fontSize: "14px"
  };
  const cardMenuLabelStyle = {
    fontSize: "13px",
    fontWeight: "500"
  };
  const paymentCardBox = {
    display: "flex",
    justifyContent: "space-between",
    border: 1,
    borderColor: "#EBEBED",
    borderRadius: "4px",
    mt: 2,
    pr: 1
  };
  const addonToolTipIcon = {
    width: "25px"
  };
  const refreshClientText = {
    fontWeight: 600,
    marginTop: "5px"
  };
  const refreshClientIcon = {
    marginRight: "3px"
  };
  const refreshClientBox = {
    cursor: "pointer",
    display: "flex",
    alignItems: "center"
  };
  return {
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    dialogBoxPaperPropsAppointment,
    appointmentTabs,
    preferenceDialogTitle,
    customerServiceContent,
    dropdownItem,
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
    addMoreLinkText,
    yourSelectionDesc,
    anyPractitioner,
    serviceBalanceChip,
    serviceAvailedChip,
    collapseTableBody,
    titleCloseBoxFilter,
    servicePackageCollapseSecond,
    tableBody,
    tableHead,
    paperForDateCalender,
    calendarnotesTitle,
    calendarnotesSubtitle,
    badgeCircle,
    dateTimeText,
    dividerText,
    profileSummaryBox,
    profileName,
    summarySubTitle,
    summaryDataLabel,
    bookingSummaryTitle,
    summaryClose,
    descriptionPaper,
    servicePackageCollapseHead,
    servicePackageCollapseFirst,
    descriptionTitle,
    microdermabrasionBox,
    microdermabrasionRate,
    addOnOxygen,
    recurringCheckBox,
    subTotalTaxText,
    optionalText,
    rateCloseButton,
    addMoreLink,
    descriptionLabel,
    gratuityCollapseBox,
    gratuityCustomBox,
    recurringCollapseBox,
    recurringEventDetails,
    recurringCollapseText,
    summaryTotal,
    newAppointmentDialogBox,
    newAppointmentDialogCloseIcon,
    servicePackageContainerStyle,
    servicePackageContainerStyle2,
    servicePackageText,
    newAppointmentDetailsWrapper,
    selectPractitionerWrapper,
    paymentCardPaper,
    paymentCardDescription,
    addNewGiftCard,
    notesSummaryPaper,
    notesTitle,
    emailSettingPaper,
    emailSettingWrapper,
    emailSettingPopupWrapper,
    emailSettingBlocks,
    memberChip,
    nonMemberChip,
    expiredChip,
    notesDescription,
    summaryBackButton,
    summarySelectButton,
    summarySubTitleDescription,
    locationRadioInfo,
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
    linkStyle,
    selectedServiceHeader,
    selectedServiceDesc,
    activeServicePackageButton,
    selectedServiceIcon,
    appointmentLoader,
    appointmentDateChip,
    servicePackageChip,
    servicePackageChipHeader,
    servicePackageChipSubHeader,
    servicePackageChipDelete,
    servicePackageChipLink,
    addNewCustomerWrapper,
    addNewCustomer,
    addNewCustomerSubtext,
    serviceNoteText,
    serviceToolTipIcon,
    serviceNoteToolTip,
    tooltipLink,
    practitionerTabs,
    radioGroups,
    selectLocDescNote,
    practitionerTabsBox,
    subTabsButton,
    tabsButtonAppointment,
    availabiltyTabs,
    activeTabGroup,
    deactiveTabGroup,
    activeSlotButton,
    gratuitySelected,
    gratuityInCashCollapseBox,
    gratuityInCashSelected,
    appointmentDialogContent,
    appointmentBox,
    appointmentDialogWrapper,
    appointmentTypographyWrapper,
    appointmentDoneTypography,
    appointmentContentTypography,
    appointmentDataBox,
    appointmentDataboxTypography,
    appointmentDoneBtn,
    appointmentCloseBtn,
    appointmentClientName,
    leftSpace,
    customGratuityDropdown,
    datepickerStyle,
    disabledCheckBoxStyle,
    repeatTypography,
    recurringTimeText,
    recurringSelectLine,
    addonTitle,
    appointmentIconButton,
    appointmentClose,
    titleCloseBoxAppointment,
    otherAppointmentDialog,
    otherAppointmentDialogPaper,
    otherAppointmentDialogTitle,
    otherAppointmentDialogWrapper,
    otherAppointmentDialogTitleWrapper,
    otherAppointmentDialogClose,
    otherAppointmentDialogContentBg,
    otherAppointmentDialogContent,
    otherAppointmentTime,
    otherAppointmentDate,
    otherAppointmentTabSection,
    otherApointmentErrorText,
    otherAppointmentTabButtonActive,
    otherAppointmentTabButton,
    otherAppointmentSubmitButton,
    cardOptionDropdownStyle,
    cardMenuLabelStyle,
    paymentCardBox,
    addonToolTipIcon,
    employeeChip,
    cancelledChip,
    refreshClientBox,
    refreshClientText,
    refreshClientIcon,
    yearText
  };
};
export default AppointmentStyles;

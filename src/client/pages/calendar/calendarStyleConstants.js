const CalendarStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;
  const dialogBoxMaxWidth = "lg";
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };
  const collapseTableTitle = {
    color: (theme) => theme.palette.dark.titleColor,
    fontWeight: "600",
    fontSize: "15px"
  };
  const popOverMainBox = {
    position: "relative",
    mt: "10px",
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.10)",
    borderRadius: "10px",
    padding: "9px 15px 15px 27px",
    backgroundColor: "#FAFAFA",
    "&::before": {
      backgroundColor: "white",
      content: '""',
      display: "block",
      position: "absolute",
      width: 12,
      height: 12,
      top: "50%",
      transform: "translate(-50%, -50%) rotate(45deg)",
      left: "calc(1% - 6px)"
    }
  };
  const datePickerPopoverBox = {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.2) !important",
    transform: "translate(0px, 0)",
    "&.MuiPaper-root": {
      backgroundColor: "#fafafa"
    },
    "&.MuiPopover-root": {
      backgroundColor: "rgba(0,0,0,0.3)"
    }
  };
  const appointmentPopoverBox = {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
    "&.MuiPaper-root": {
      backgroundColor: "transparent",
      boxShadow: "none"
    },
    "&.MuiPopover-root": {
      backgroundColor: "rgba(0,0,0,0.3)"
    }
  };

  const collapseTableBody = {
    color: (theme) => theme.palette.info.greyText,
    fontWeight: "400",
    fontSize: "12px"
  };
  const chargeCardNowMessage = {
    color: "#4caf50", // Green color for success message
    fontWeight: "400",
    fontSize: "12px",
    textAlign: "start"
  };
  const textCaptilize = {
    textTransform: "capitalize"
  };
  const collapseTableBodyData = {
    color: (theme) => theme.palette.header.groupText,
    fontWeight: "500",
    fontSize: "12px"
  };
  const collapseTablePurchaseBold = {
    color: (theme) => theme.palette.header.groupText,
    fontWeight: "700",
    fontSize: "12px"
  };
  const chargeCardNowContainer = {
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'flex-end', 
    gap: 1 
  }
  const gratuityText = {
    color: (theme) => theme.palette.header.groupText,
    fontWeight: "500",
    fontSize: "12px",
    display: "inline-block"
  };

  const selectedCardText = {
    color: (theme) => theme.palette.header.groupText,
    fontWeight: "500",
    fontSize: "12px",
    display: "inline-block",
    marginLeft: "5px",
    alignSelf: "center"
  };
  const editIcon = {
    padding: "0px 5px",
    width: "20px",
    cursor: "pointer"
  };
  const collapseTablePurchaseText = {
    color: (theme) => theme.palette.header.groupText,
    fontWeight: "500",
    fontSize: "12px"
  };
  const collapseTablePurchaseTotal = {
    color: (theme) => theme.palette.header.groupText,
    fontWeight: "600",
    fontSize: "16px"
  };
  const popOverContainer = {
    padding: "18px",
    maxWidth: "428px"
  };
  const popOverContent = {
    display: "flex",
    justifyContent: "space-between"
  };
  const popOverHeader = {
    display: "flex",
    marginTop: "8px"
  };
  const popOverInitials = {
    width: "35px",
    height: "35px",
    background: "#F5F6FA",
    color: "#8C71DF",
    borderRadius: "18px",
    lineHeight: "34px",
    textAlign: "center",
    marginRight: "8px"
  };
  const dateAndTimeText = { color: "#84858F", fontSize: "12px", fontWeight: "600" };
  const invoiceText = { justifyContent: "end", width: "100%" };
  const divider = { mt: 1.5, mb: 2.2 };
  const validationText = {
    color: "red",
    fontSize: "12px"
  };
  const datePicker = {
    width: "100%",
    ".MuiInputBase-root": {
      flexDirection: "row-reverse",
      fontSize: "12px"
    }
  };
  const autoCompleteText = {
    width: 180,
    marginRight: "12px",
    ".MuiInputBase-root": {
      fontSize: "12px"
    },
    ".MuiInputBase-input": {
      cursor: "pointer"
    }
  };
  const gratuitySelected = {
    width: "15%",
    padding: "4px",
    border: "1px solid #6391FC",
    height: "33px"
  };
  const gratuityCollapseBox = {
    width: "10%",
    padding: "4px",
    border: "1px solid rgba(0, 0, 0, 0.12)",
    height: "33px"
  };
  const cashGratuitySelected = {
    width: "20%",
    padding: "6px",
    border: "1px solid #6391FC",
    height: "33px"
  };
  const cashGratuityCollapseBox = {
    width: "20%",
    padding: "8px",
    border: "1px solid rgba(0, 0, 0, 0.12)",
    height: "33px"
  };
  const gratuityCustomBox = {
    width: "10%",
    padding: "6px",
    border: "1px solid rgba(0, 0, 0, 0.12)"
  };
  const popOverHeaderText = {
    fontWeight: "600",
    marginBottom: "1px",
    fontSize: "14px",
    color: "#232429"
  };
  const customGratuityDropdown = {
    ".MuiOutlinedInput-notchedOutline": {
      border: "none",
      padding: "4px 0px"
    },
    ".MuiOutlinedInput-root": {
      padding: "4px 0px !important"
    },
    ".MuiSvgIcon-root": {
      right: "0px !important"
    },
    width: "45px"
  };
  const popOverMemberText = {
    color: "gray",
    fontSize: "10px",
    fontWeight: "300"
  };

  const backButtonContainer = {
    display: "inline-flex",
    color: "gray",
    fontSize: "12px",
    padding: "10px 0px",
    cursor: "pointer"
  };

  const smallFont = {
    fontSize: "12px"
  };
  const popOverCustomerIdText = {
    color: "#84858F",
    fontWeight: "400",
    fontSize: "12px"
  };
  const popOverCustomerIdSpan = {
    color: "gray",
    fontSize: "12px",
    fontWeight: "300"
  };

  const updateDialog = {
    ".MuiDialog-container": { ".MuiPaper-root": { padding: "12px 24px" } }
  };

  const fullWidth = { width: "100%" };

  const flexSpaceBetween = { display: "flex", justifyContent: "space-between" };
  const flexStart = { display: "flex", justifyContent: "start" };
  const userProfileImg = { marginRight: "16px" };
  const dialogTitleText = { color: "#84858F", fontSize: "14px", fontWeight: "600", textTransform: "capitalize" };
  const closeIcon = { color: "rgba(132, 133, 143, 1)", cursor: "pointer", width: "20px" };
  const popOverCheckInText = {
    fontWeight: "500",
    marginRight: "20px",
    fontSize: "14px",
    color: (theme) => theme.palette.success.accentGreen
  };
  const paymentGridPadding = {
    "&.MuiGrid-root": {
      paddingTop: "5px",
      paddingLeft: "16px"
    }
  };

  const noButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    bordercolor: (theme) => theme.palette.button.main,
    padding: "8px 28px",
    textTransform: "capitalize",
    mr: 2,
    width: "136px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const yesButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    width: "136px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const updateNoButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    bordercolor: (theme) => theme.palette.button.main,
    padding: "8px 28px",
    textTransform: "capitalize",
    mr: 2,
    width: "136px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const updateYesButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    width: "136px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const paymentSummaryContainer = { display: "flex", justifyContent: "space-between", marginBottom: "12px" };
  const grandTotalText = { color: "#232429", fontSize: "12px", fontWeight: "600" };
  const serviceContainer = { marginTop: "19px" };
  const eventServiceText = {
    fontSize: "12px",
    color: "#000",
    fontWeight: "400",
    paddingTop: "4px",
    lineHeight: "12px"
  };
  const eventDurationText = {
    fontWeight: "bold",
    fontSize: "12px",
    lineHeight: "10px",
    textIndent: 0, // Adjust this value based on the desired leading
    color: "#44455D",
    marginTop: "5px"
  };
  const shuffelIcon = {
    position: "absolute",
    right: "5px",
    bottom: "0px"
  };
  const popOverMainContainer = { width: "100%", height: "100%", transform: "translate(0px, 0)" };
  const serviceTitles = {
    fontWeight: "400",
    color: (theme) => theme.palette.secondary.grey,
    fontSize: "12px"
  };
  const footerButtons = {
    display: "flex",
    gap: "8px",
    justifyContent: "right",
    marginTop: "13px"
  };
  const viewDetails = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    textTransform: "capitalize",
    marginRight: "7px",
    paddingRight: "20px",
    paddingLeft: "20px"
  };
  const buttonAppointment = {
    textTransform: "capitalize",
    marginRight: "8px",
    color: "#232429",
    fontSize: "12px",
    fontWeight: "600",
    width: "100%",
    justifyContent: "left",
    "&:hover": { backgroundColor: "transparent" },
    padding: "12px 18px"
  };
  const buttonAppointmentOther = {
    textTransform: "capitalize",
    marginRight: "8px",
    color: "#232429",
    fontSize: "12px",
    fontWeight: "600",
    width: "100%",
    justifyContent: "left",
    "&:hover": { backgroundColor: "transparent" },
    padding: "0 18px 12px 18px"
  };
  const markAsPaidButton = {
    background: "#8c71df",
    color: "white",
    fontSize: "10px",
    height: "24px",
    width: "100px",
    textTransform: "capitalize",
    "&:hover": {
      cursor: "pointer",
      background: "#8c71df"
    }
  };
  const pauseJobButton = {
    background: "#cccccc",
    color: "#6d6d6d",
    fontSize: "10px",
    height: "28px",
    width: "125px",
    textTransform: "capitalize",
    alignItems: "baseline",
    "&:hover": {
      cursor: "pointer",
      background: "#E56D8D",
      color: "#ffffff",
      alignItems: "baseline",
    }
  };
  const jobpausedButton = {
    color: "#E56D8D",
    fontSize: "10px",
    fontWeight: "700",
    height: "28px",
    width: "125px",
    textTransform: "capitalize",
    border: "1.5px solid #E56D8D",
    alignItems: "baseline",
    "&:hover": {
      cursor: "pointer",
      background: "#E56D8D",
      color: "#ffffff",
      alignItems: "baseline"
    }
  };
  const warningConfirmContainer = { ".MuiDialog-container": { ".MuiPaper-root": { padding: "24px" } } };
  const paidButton = {
    background: "white",
    color: "#16d5a5",
    fontSize: "12px",
    fontWeight: "700",
    height: "20px",
    padding: "6px 20px 5px 20px",
    textTransform: "uppercase",
    borderRadius: "10px",
    border: "1px solid #16d5a5",
    "&:hover": {
      cursor: "pointer",
      backgroundColor: "white"
    }
  };
  const warningIcon = {
    fontSize: "50px",
    color: "#ffb400"
  };
  const gridAlignEnd = {
    textAlign: "end"
  };
  const gridAlignStart = {
    paddingLeft: "0",
    textAlign: "start"
  };
  const warningIconContainer = {
    textAlign: "center"
  };
  const warningTitle = {
    color: "#232429",
    fontSize: "19px",
    fontWeight: "600",
    marginTop: "32px",
    marginBottom: "32px"
  };
  const confirmDialog = {
    width: "100%",
    textAlign: "center",
    padding: "0 32px"
  };
  const warningText = {
    fontSize: "12px",
    color: "gray"
  };
  const warningTextViewDetails = {
    fontSize: "12px",
    color: "gray",
    width: "260px",
    wordWrap: "break-word"
  };
  const loginIcon = { color: "rgb(140 113 223)", marginRight: "5px", width: "15px" };

  const calendarHeaderContainer = {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "14px"
  };

  const totalAppointmentsText = {
    fontWeight: "700",
    fontSize: "18px",
    lineHeight: "22px",
    textTransform: "capitalize",
    color: "#E56D8D"
  };

  const calendarDateContainer = {
    fontWeight: "600",
    fontSize: "18px",
    color: "#39383B",
    display: "flex",
    width: "216px",
    lineHeight: "20px",
    minWidth: "250px"
  };

  const leftArrowImg = { marginRight: "8px", height: "20px", cursor: "pointer" };
  const RightArrowImg = { marginLeft: "8px", height: "20px", cursor: "pointer" };

  const customerIdContainer = { display: "flex", mt: 1 };
  const customerIdText = { color: "rgba(35, 36, 41, 1)" };
  const yearText = { color: "#84858F", marginLeft: "8px" };
  const filterContainer = {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px"
  };
  const resourceHeader = { display: "flex" };
  const resourceTitle = {
    width: "36px",
    height: "16px",
    marginTop: "3px",
    fontWeight: "700",
    fontSize: "12px",
    color: "#2C2E48"
  };
  const resourceSkills = {
    width: "12px",
    height: "16px",
    marginTop: "3px",
    fontWeight: "400",
    fontSize: "12px",
    color: "#A1A2AE"
  };
  const textAlignEnd = { textAlign: "end" };
  const waiverFlag = { color: "#DF4970" };
  const redFlag = { position: "absolute", right: "5px", top: "0px", zIndex: "400" };
  const clientNameText = {
    display: "flex",
    padding: "4px 0px 2px"
  };
  const calendarContainer = { width: "100%", backgroundColor: "#fff", position: "relative" };
  const trainerPrefText = {
    padding: "4px 9px",
    background: "rgba(255, 255, 255, 0.5)",
    border: "0.6px solid #FFFFFF",
    borderRadius: "55px",
    height: "20px",
    color: "#737485",
    fontSize: "10px",
    fontWeight: "600",
    lineHeight: "12px",
    marginTop: "3px",
    marginRight: "0px",
    marginLeft: "0px",
    position: "absolute",
    right: "5px"
  };
  const clientTypeText = {
    fontWeight: "400",
    fontSize: "10px",
    lineHeight: "18px",
    textIndent: 0, // Adjust this value based on the desired leading
    color: "#737485",
    marginTop: "8px"
  };
  const serviceText = {
    fontWeight: "400",
    fontSize: "12px",
    lineHeight: "16px",
    textIndent: 0, // Adjust this value based on the desired leading
    color: (theme) => theme.palette.header.titleColor,
    opacity: "80",
    marginTop: "2px"
  };
  const serviceTextNotes = { fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.header.groupText };
  const clientPaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    padding: (theme) => theme.spacing(3, 3),
    postition: "absolute",
    borderRadius: "8px"
  };
  const paymentPaper = {
    backgroundColor,
    padding: (theme) => theme.spacing(3, 3),
    postition: "absolute",
    borderRadius: "8px",
    marginBottom: "16px"
  };
  const paymentSummaryText = {
    fontWeight: "500",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey,
    textTransform: "uppercase",
    marginBottom: "12px"
  };
  const noteButtonSection = {
    textAlign: "end"
  };
  const notesPaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    padding: 0,
    postition: "absolute"
  };
  const notesListPaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    postition: "absolute"
  };

  const root = {
    "flex-direction": "row-reverse"
  };
  const datepickerStyle = {
    width: "100%",
    mt: 2
  };
  const parentBoxList = {
    width: "30%",
    marginRight: "24px"
  };

  const parentBoxMeta = {
    width: "100%",
    marginTop: "15px"
  };
  const errorMessage = {
    color: (theme) => theme.palette.error.main,
    fontWight: "400",
    fontSize: "0.75rem"
  };

  const listItemParentBox = {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    paddingBottom: "12px"
  };

  const profileDataContainer = { marginTop: "16px" };
  const emailDataContainer = { marginTop: "14px" };
  const dateTimeText = { display: "flex", justifyContent: "space-between" };
  const grandTotalDivider = { borderRight: "1px solid", borderColor: "#0000001e" };
  const listHeaderTypograph = {
    color,
    fontWeight: "400",
    paddingLeft: "12px"
  };

  const serviceAutoComplete = {
    maxWidth: "100%",
    width: "100%",
    marginTop: "12px"
  };
  const leftScrollButton = {
    "&:hover": { backgroundColor: "transparent" },
    position: "absolute",
    left: "0px",
    top: "14px",
    zIndex: "1200"
  };

  const rightScrollButton = {
    "&:hover": { backgroundColor: "transparent" },
    position: "absolute",
    right: "-12px",
    top: "14px",
    minWidth: "12px",
    paddingLeft: "0",
    paddingRight: "0"
  };
  const serviceList = {
    justifyContent: "space-around",
    bgcolor: (theme) => theme.palette.background.paper,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    height: "100%",
    overflow: "auto"
  };
  const notesDialogText = {
    fontWeight: "600",
    fontSize: "12px",
    color: (theme) => theme.palette.header.main
  };
  const rolesList = {
    display: "flex",
    justifyContent: "space-around",
    marginLeft: 0,
    marginRight: 0,
    height: "60px",
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
  };
  const listButtonStyle = {
    padding: 0,
    display: "flex",
    justifyContent: "space-between",
    padding: "0 28px",
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    }
  };
  const notesData = {
    fontWeight: "400",
    fontSize: "12px",
    color: "rgba(116, 116, 116, 0.6)"
  };
  const notesListTitle = {
    fontWeight: "600",
    fontSize: "14px",
    color: (theme) => theme.palette.dark.main
  };
  const notesTimeDate = {
    fontWeight: "500",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const notesView = {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "24px"
  };
  const addNote = {
    border: 1,
    borderRadius: "8px 8px 0 8px",
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    width: "320px",
    fontSize: "0.875rem",
    fontWeight: "400",
    padding: "12px",
    color: (theme) => theme.palette.secondary.lightGrey,
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };
  const listItemButton = {
    "&:hover": {
      bgcolor: "transparent",
      cursor: "pointer"
    }
  };

  const addServiceButton = {
    borderColor,
    borderRadius: "4px",
    border: 1,
    bgcolor,
    color,
    borderWidth: "1px",
    width: "100%"
  };
  const memberChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    width: "100px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const nonMemberChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    height: "100%",
    pt: 0.3,
    pb: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const expiredChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.lightRed,
    border: 1,
    borderColor: (theme) => theme.palette.error.lightRed,
    width: "100px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const memberChipMini = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    width: "72px",
    height: "100%",
    padding: "0",
    fontWeight: "500",
    fontSize: "12px"
  };
  const nonMemberChipMini = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    height: "100%",
    pt: 0.3,
    pb: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const expiredChipMini = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.lightRed,
    border: 1,
    borderColor: (theme) => theme.palette.error.lightRed,
    width: "75px",
    height: "100%",
    padding: "0",
    fontWeight: "500",
    fontSize: "12px"
  };
  const product = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    width: "100px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const service = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    height: "100%",
    pt: 0.3,
    pb: 0.3,

    fontWeight: "500",
    fontSize: "12px"
  };
  const servicePackage = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.lightRed,
    border: 1,
    borderColor: (theme) => theme.palette.error.lightRed,
    width: "100px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const serviceBalanceChip = {
    backgroundColor: "transparent",
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    width: "130px",
    height: "100%",
    fontWeight: "600",
    fontSize: "10px",
    p: 0.3,
    mr: 4
  };
  const serviceAvailedChip = {
    backgroundColor: "transparent",
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    width: "130px",
    height: "100%",
    fontWeight: "600",
    fontSize: "10px",
    p: 0.3,
    mr: 4
  };
  const purchaseServicePackage = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.darkRed,
    border: 1,
    borderColor: (theme) => theme.palette.error.darkRed,
    width: "150px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const purchaseProduct = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.semanticYellow,
    border: 1,
    borderColor: (theme) => theme.palette.error.semanticYellow,
    width: "150px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };
  const purchaseService = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.semanticBlue,
    border: 1,
    borderColor: (theme) => theme.palette.error.semanticBlue,
    width: "150px",
    height: "100%",
    p: 0.3,
    fontWeight: "500",
    fontSize: "12px"
  };

  const reorderButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize",
    ml: 1,
    mt: 1,
    mb: 1
  };

  const userHeaderBoxContent = {
    display: "flex",
    justifyContent: "start"
  };

  const userHeaderBoxContentEdit = {
    display: "flex",
    justifyContent: "space-around"
  };

  const profileImageStyle = {
    width: "55px",
    height: "55px",
    marginRight: "12px",
    borderRadius: "50%"
  };
  const userHeaderContent = {
    color: "rgba(132, 133, 143, 1)",
    paddingRight: "8px",
    fontWeight: "400",
    fontSize: "12px"
  };

  const tableHead = {
    fontWeight: "700"
  };

  const tableBody = {
    color: "#737485",
    fontWeight: "500"
  };
  const paymentValue = {
    color: "#232429",
    fontSize: "12px",
    fontWeight: "400"
  };
  const profileDataTitle = {
    fontSize: "14px",
    fontWeight: "600",
    color: (theme) => theme.palette.header.groupText
  };
  const profileDataLabel = {
    color: (theme) => theme.palette.secondary.grey,
    mb: 1,
    fontWeight: "400"
  };
  const profileTypography = { fontWeight: "700", fontSize: "14px", marginTop: "9px" };
  const checkInText = {
    display: "flex",
    gap: "8px",
    marginRight: "10px",
    fontWeight: "500",
    fontSize: "14px",
    color: "#8C71DF",
    cursor: "pointer",
    lineHeight: "1"
  };
  const popOverCloseIcon = { left: "8px", bottom: "3px", "&:hover": { backgroundColor: "transparent" } };
  const checkedInText = {
    display: "flex",
    gap: "8px",
    fontWeight: "500",
    fontSize: "14px",
    marginTop: "24px",
    cursor: "pointer",
    color: (theme) => theme.palette.success.accentGreen
  };
  const cancelledApptText = {
    display: "flex",
    gap: "8px",
    fontWeight: "500",
    fontSize: "14px",
    marginTop: "9px",
    color: "#E56D8D"
  };
  const checkInIcon = {
    marginRight: "4px"
  };

  const profileChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    height: "90%",
    fontWeight: "600",
    fontSize: "10px",
    p: 0.3
  };
  const paidFlag = {
    position: "absolute",
    top: 0,
    left: 0
  };
  const profileChipNonMember = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.warning.main,
    border: 1,
    borderColor: (theme) => theme.palette.warning.main,
    height: "90%",
    fontWeight: "600",
    fontSize: "10px",
    p: 0.3
  };
  const profileChipExpired = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.main,
    border: 1,
    borderColor: (theme) => theme.palette.error.main,
    height: "90%",
    fontWeight: "600",
    fontSize: "10px",
    p: 0.3
  };
  const notesPaperDetails = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    padding: (theme) => theme.spacing(2, 2),
    postition: "absolute"
  };
  const filterButton = {
    backgroundColor: (theme) => theme.palette.background.backgroundFilter,
    color: (theme) => theme.palette.background.filterColor,
    width: "145px",
    height: "38px",
    justifyContent: "space-between",
    alignItems: "center",
    textTransform: "capitalize",
    marginRight: "8px"
  };

  const filterListBg = {
    backgroundColor: (theme) => theme.palette.button.backgroundFilterList
  };
  const roleListNewNote = {
    display: "flex",
    justifyContent: "space-around",
    marginLeft: 0,
    marginRight: 0,
    height: "60px",
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    backgroundColor: "rgba(140, 113, 223, 0.1)"
  };
  const tuneIcon = { color: (theme) => theme.palette.button.main, marginLeft: "8px" };
  const blueChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: "#6391FC",
    border: 1,
    borderColor: "#6391FC",
    height: "90%",
    fontWeight: "600",
    fontSize: "10px",
    p: 0.3
  };
  const keyBoardArrowDown = { color: (theme) => theme.palette.background.filterColor };
  const visaTextField = { width: "90%" };
  const profileData = { fontWeight: "500" };
  const dialogBox = { backgroundColor: (theme) => theme.palette.primary.contrastText, ml: 5, mr: 5, mt: 2, mb: 2 };
  const dialogTitle = { display: "flex", justifyContent: "space-between", marginTop: "4px", marginLeft: "8px" };
  const dialogTextField = { width: "100%" };
  const cardTitle = { fontWeight: "600", fontSize: "15px", color: (theme) => theme.palette.header.groupText };
  const cardSubTitle = { marginTop: "24px", fontWeight: "600", fontSize: "14px" };
  const preferencesDataLabel = {
    color: (theme) => theme.palette.secondary.grey,
    fontWeight: "400",
    fontSize: "12px",
    marginTop: "8px"
  };
  const tabPanelPaper = {
    marginLeft: "15px",
    marginTop: "15px"
  };
  const homeIcon = { height: "25px", width: "25px", marginLeft: "2px", paddingBottom: 7 };

  const activeServiceGroup = {
    minWidth: "40px",
    border: 1,
    borderColor: (theme) => theme.palette.primary.main,
    borderRadius: "4px",
    marginRight: "8px",
    color: "#545454",
    bgcolor: (theme) => theme.palette.button.active
  };

  const deactiveServiceGroup = {
    minWidth: "40px",
    border: 1,
    borderColor: (theme) => theme.palette.button.active,
    borderRadius: "4px",
    marginRight: "8px",
    bgcolor: (theme) => theme.palette.button.contrastText
  };

  const preferencesData = { fontWeight: "500", fontSize: "12px", mt: 1 };
  const addNotesTitle = { fontWeight: "700", fontSize: "14px", color: (theme) => theme.palette.header.titleColor };
  const addNotesDesc = {
    fontWeight: "500",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText,
    marginTop: "18px",
    marginLeft: "24px",
    marginBottom: "18px"
  };
  const notesDialogBox = { width: "520px", margin: "auto" };

  const addNewCloseButton = { color: (theme) => theme.palette.secondary.main, mt: 3, mr: 4 };

  const notesCloseButton = { color: (theme) => theme.palette.secondary.main, marginTop: "15px", marginRight: "20px" };
  const notesDevider = { marginLeft: "24px", marginRight: "24px" };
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
  const selectPractitionerDesc = {
    marginBottom: "24px",
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const anyPractitioner = { fontWeight: "500", fontSize: "12px", color: (theme) => theme.palette.header.groupText };
  const radioGroupTitle = {
    fontWeight: "700",
    fontSize: "13px",
    color: (theme) => theme.palette.header.groupText,
    marginBottom: "10px"
  };
  const preferenceRadioLabel = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText
  };
  const checkBoxStyle = {
    color: "#E4E4E4",
    "&:hover": { backgroundColor: "transparent" },
    "&.Mui-checked": {
      color: "#8C71DF"
    }
  };
  const radioButtonStyle = {
    color: "#BBBBBB",
    "&.Mui-checked": {
      color: "#8C71DF"
    }
  };
  const doneSuccessModuleButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    marginBottom: "25px",
    marginRight: "5px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const operationDialogMsg = {
    marginTop: "30px",
    marginBottom: "30px",
    fontWeight: "600",
    fontSize: "18px",
    color: (theme) => theme.palette.header.groupText
  };
  const notesSaveButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    marginLeft: "190px",
    marginBottom: "24px",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const notesBorder = {
    borderBottom: "1px solid #EDEDED",
    width: "100%"
  };

  const saveButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: "#ffff",
    backgroundColor: (theme) => theme.palette.button.main,
    border: 1,
    textTransform: "capitalize",
    paddingRight: "14px",
    paddingLeft: "14px",
    "&:hover": { backgroundColor: "#8c71df" }
  };
  const timeIcon = { color: "#8c71df", width: "20px" };
  const autoCompleteTextFeild = {
    cursor: "pointer"
  };
  const disabledButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: "#ffff",
    backgroundColor: "#d0d1d6",
    border: 1,
    textTransform: "capitalize"
  };
  const changeTrainerCalendarViewText = {
    color: "#84858F",
    fontSize: "15px",
    fontWeight: "400"
  };
  const changeTrainerCalendarViewSubText = {
    color: "#232429",
    fontSize: "12px",
    fontWeight: "400"
  };
  const boxContentStyle = { width: "100%", height: "inherit", typography: "body1" };
  const boxContentChildStyle = { display: "block" };
  const dateCalender = {
    width: "276px",
    maxHeight: "290px",
    "& .MuiDateCalendar-root": {}
  };
  const checkboxStyle = {
    borderRadius: 0,
    color: "#E4E4E4",
    "&.Mui-checked": { color: "#8C71DF" }
  };
  const baseCalendarButtonUnselected = {
    backgroundColor: (theme) => theme.palette.background.backgroundFilter,
    color: (theme) => theme.palette.background.filterColor,
    width: "160px",
    height: "38px",
    justifyContent: "space-between",
    alignItems: "center",
    textTransform: "capitalize"
  };
  
  const onlyMyCalendarButtonUnselected = {
    ...baseCalendarButtonUnselected,
    width: "160px"
  };

  const stretchCalendarButtonUnselected = {
    ...baseCalendarButtonUnselected,
    width: "100px"
  };

  const wordWrap = {
    wordBreak: "break-word"
  };
  const clientDetailsBox = {
    paddingLeft: "10px"
  };
  const paidClientDetailsBox = {
    paddingTop: "2px",
    paddingLeft: "15px"
  };
  const isCheckedInOverlay = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    zIndex: 1,
  };
  const recurringIcon = { paddingRight: "3px", paddingBottom: "5px" };
  const cancelBarBox = { backgroundColor: "#ffdae1", color: "#fc7693", marginTop: "10px", marginBottom: "-10px" };
  const cancelCount = {
    width: "100%",
    backgroundColor: "#ffdae1",
    marginBottom: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    textAlign: "center",
    color: "#fc7693"
  };
  const cancelCountText = { width: "100%", color: "#fc7693", fontWeight: "bold", cursor: "pointer" };
  const cardOnFileContainer = {
    // padding: "18px"
    margin: "0px 10px"
  };
  const paymentCardPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "260px",
    maxHeight: "100vh",
    overflowY: "auto",
    border: 1,
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    borderRadius: "8px"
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

  const addNewCard = {
    border: "1px solid rgba(235, 235, 237, 1)",
    borderRadius: "4px",
    padding: 1,
    marginTop: "24px",
    marginBottom: "10px",
    fontWeight: "400",
    fontSize: "12px",
    textAlign: "center",
    cursor: "pointer",
    color: "#84858F",
    display: "flex",
    justifyContent: "center"
  };

  const saveCardButton = {
    display: "flex",
    justifyContent: "flex-end",
    padding: "10px"
  };

  const paymentCardContainer = {
    margin: "0px 10px"
  };

  const notesTitle = {
    fontWeight: "600",
    fontSize: "14px",
    color: (theme) => theme.palette.dark.main,
    marginBottom: "10px"
  };
  const notesDescription = {
    marginTop: "5px",
    marginBottom: "10px"
  };
  const cardTypeImg = { height: "24px", width: "24px", alignSelf: "center" };
  const markAsPaidBox = { display: "flex", justifyContent: "space-between", paddingBottom: "8px" };
  const markAsColumn = { display: "flex", flexDirection: "column", gap: "12px" };
  const markAsPaidDetailLabel = {
    fontSize: "12px",
    color: (theme) => theme.palette.header.titleColor,
    fontWeight: "400",
    textTransform: "capitalize"
  };
  const markAsPaidDetails = {
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText,
    fontWeight: "600",
    textTransform: "capitalize",
    marginLeft: "2.3px"
  };

  const appointmentCancelledBox = { display: "flex", flexDirection: "column", gap: "6px" };
  const appointmentCancelledText = {
    fontSize: "12px",
    textAlign: "end",
    fontWeight: "400",
    color: (theme) => theme.palette.header.groupText
  };
  const appointmentCancelledSpan = {
    fontSize: "12px",
    fontWeight: "400",
    color: "#84858F"
  };
  const appointmentReasonBox = {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginTop: "10px"
  };
  const appointmentReasonSpan = { fontSize: "12px", fontWeight: "600", color: "#232429", marginLeft: "9px" };
  const appointmentReasonText = {
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => theme.palette.header.titleColor
  };
  const penaltyChargesText = {
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => "#DF4970"
  };
  const editBookingGreyText = {
    color: (theme) => theme.palette.secondary.grey,
    fontSize: "12px",
    fontWeight: "400"
  };
  const editBookingInfoText = {
    color: (theme) => theme.palette.secondary.grey,
    fontSize: "12px",
    fontWeight: "400",
    textAlign: "end"
  };
  const editBookingBoldText = {
    color: (theme) => theme.palette.header.groupText,
    fontSize: "12px",
    fontWeight: "600"
  };
  const editBookingDigitStyle = {
    color: (theme) => theme.palette.header.groupText,
    fontSize: "12px",
    fontWeight: "400",
    textAlign: "end"
  };
  const editBookingDataLabel = {
    color: (theme) => theme.palette.header.groupText,
    fontSize: "12px",
    fontWeight: "400"
  };
  const servicePackageIcon = { width: "12px", marginLeft: "12px" };
  const editBookingInfoLine = { color: (theme) => theme.palette.header.groupText, fontSize: "10px", fontWeight: "400" };
  const editBookingGrandTotalValue = {
    color: (theme) => theme.palette.header.groupText,
    fontSize: "12px",
    fontWeight: "700",
    textAlign: "end"
  };
  const editBookingTextEnd = { textAlign: "end" };

  const spaWaiverLabelStyle = {
    fontSize: "14px",
    color: (theme) => theme.palette.text.primary,
    mb: 1
  };

  const spaWaiverHeadingStyle = {
    fontWeight: 700,
    fontSize: "14px",
    color: (theme) => theme.palette.text.primary,
  };

  const spaWaiverLabelKey = {
    fontSize: "12px",
    color: "#737485",
    fontWeight: 500,
    textTransform: "capitalize"
  };

  const spaWaiverLabelValue = {
    fontSize: "12px",
    color: "#1a1a1a",
    fontWeight: 400,
    wordBreak: "break-word",
    mt: "4px"
  };

  const spaWaiverWrapperBox = {
    p: 3,
    bgcolor: "#fff",
    borderRadius: 2,
    boxShadow: 2
  };

  const spaWaiverButtonStyle = {
    padding: "6px 16px",
    fontSize: "13px",
    fontWeight: 500,
    minWidth: "120px",
    height: "36px",
    borderRadius: "4px",
    color: (theme) => theme.palette.primary.main,
    border: (theme) => `1px solid ${theme.palette.primary.main}`,
    textTransform: "capitalize",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: (theme) => theme.palette.primary.main,
      color: (theme) => theme.palette.primary.contrastText,
    },
    "&:disabled": {
      opacity: 0.6,
      cursor: "not-allowed"
    }
  };

  const spaWaiverButtonContainer = {
    display: "flex",
    flexWrap: "wrap",
    gap: 2,
    mt: 2
  };

  return {
    notesDescription,
    editBookingInfoText,
    editBookingGrandTotalValue,
    editBookingTextEnd,
    servicePackageIcon,
    editBookingInfoLine,
    editBookingBoldText,
    editBookingDataLabel,
    editBookingDigitStyle,
    markAsPaidDetails,
    editBookingGreyText,
    notesTitle,
    cancelBarBox,
    penaltyChargesText,
    cancelCount,
    cancelCountText,
    markAsPaidDetailLabel,
    markAsColumn,
    markAsPaidBox,
    changeTrainerCalendarViewText,
    appointmentReasonSpan,
    appointmentReasonText,
    appointmentReasonBox,
    changeTrainerCalendarViewSubText,
    appointmentCancelledSpan,
    appointmentCancelledText,
    popOverContainer,
    appointmentCancelledBox,
    popOverContent,
    popOverHeader,
    popOverInitials,
    popOverCustomerIdSpan,
    popOverMemberText,
    popOverCustomerIdText,
    popOverHeaderText,
    paymentSummaryText,
    clientPaper,
    paymentPaper,
    paymentValue,
    leftScrollButton,
    rightScrollButton,
    checkedInText,
    listItemParentBox,
    listHeaderTypograph,
    serviceList,
    serviceAutoComplete,
    collapseTableTitle,
    collapseTableBody,
    collapseTableBodyData,
    collapseTablePurchaseBold,
    collapseTablePurchaseText,
    collapseTablePurchaseTotal,
    chargeCardNowContainer,
    chargeCardNowMessage,
    notesDialogText,
    noteButtonSection,
    anyPractitioner,
    notesListPaper,
    rolesList,
    notesView,
    roleListNewNote,
    filterButton,
    tuneIcon,
    blueChip,
    keyBoardArrowDown,
    notesPaperDetails,
    notesData,
    notesListTitle,
    notesTimeDate,
    listButtonStyle,
    listItemButton,
    addServiceButton,
    parentBoxList,
    notesPaper,
    parentBoxMeta,
    memberChip,
    memberChipMini,
    userHeaderBoxContent,
    profileImageStyle,
    userHeaderContent,
    nonMemberChip,
    expiredChip,
    nonMemberChipMini,
    expiredChipMini,
    serviceBalanceChip,
    serviceAvailedChip,
    tableHead,
    tableBody,
    dialogBox,
    dialogTitle,
    dialogTextField,
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    datepickerStyle,
    addNote,
    profileDataTitle,
    profileDataLabel,
    popOverCloseIcon,
    profileData,
    visaTextField,
    cardTitle,
    cardSubTitle,
    preferencesDataLabel,
    preferencesData,
    tabPanelPaper,
    profileTypography,
    checkInText,
    checkInIcon,
    profileChip,
    homeIcon,
    errorMessage,
    product,
    service,
    servicePackage,
    userHeaderBoxContentEdit,
    addNotesTitle,
    addNotesDesc,
    notesDialogBox,
    serviceTextNotes,
    checkBoxStyle,
    activeServiceGroup,
    deactiveServiceGroup,
    profileChipNonMember,
    profileChipExpired,
    addNewCloseButton,
    notesCloseButton,
    notesDevider,
    purchaseServicePackage,
    purchaseProduct,
    purchaseService,
    reorderButton,
    preferenceDialogTitle,
    selectLocDesc,
    selectPractitionerDesc,
    radioGroupTitle,
    preferenceRadioLabel,
    radioButtonStyle,
    doneSuccessModuleButton,
    operationDialogMsg,
    notesSaveButton,
    notesBorder,
    filterListBg,
    popOverCheckInText,
    popOverMainBox,
    datePickerPopoverBox,
    appointmentPopoverBox,
    closeIcon,
    loginIcon,
    divider,
    autoCompleteText,
    datePicker,
    serviceContainer,
    serviceText,
    serviceTitles,
    footerButtons,
    viewDetails,
    calendarHeaderContainer,
    totalAppointmentsText,
    calendarDateContainer,
    leftArrowImg,
    yearText,
    filterContainer,
    resourceHeader,
    resourceTitle,
    resourceSkills,
    textAlignEnd,
    clientNameText,
    trainerPrefText,
    clientTypeText,
    eventServiceText,
    eventDurationText,
    shuffelIcon,
    popOverMainContainer,
    saveButton,
    RightArrowImg,
    customerIdText,
    customerIdContainer,
    profileDataContainer,
    emailDataContainer,
    dateAndTimeText,
    waiverFlag,
    redFlag,
    calendarContainer,
    markAsPaidButton,
    pauseJobButton,
    jobpausedButton,
    warningIcon,
    warningTitle,
    warningIconContainer,
    confirmDialog,
    warningText,
    gridAlignStart,
    gridAlignEnd,
    editIcon,
    gratuityText,
    selectedCardText,
    updateDialog,
    fullWidth,
    flexSpaceBetween,
    flexStart,
    userProfileImg,
    dialogTitleText,
    paidButton,
    warningConfirmContainer,
    noButton,
    yesButton,
    grandTotalText,
    dateTimeText,
    invoiceText,
    updateYesButton,
    updateNoButton,
    paymentSummaryContainer,
    grandTotalDivider,
    paidFlag,
    backButtonContainer,
    smallFont,
    buttonAppointment,
    buttonAppointmentOther,
    warningTextViewDetails,
    boxContentStyle,
    boxContentChildStyle,
    dateCalender,
    checkboxStyle,
    onlyMyCalendarButtonUnselected,
    stretchCalendarButtonUnselected,
    disabledButton,
    timeIcon,
    autoCompleteTextFeild,
    gratuitySelected,
    gratuityCustomBox,
    gratuityCollapseBox,
    customGratuityDropdown,
    wordWrap,
    cashGratuitySelected,
    cashGratuityCollapseBox,
    paymentGridPadding,
    textCaptilize,
    validationText,
    clientDetailsBox,
    paidClientDetailsBox,
    isCheckedInOverlay,
    recurringIcon,
    cancelledApptText,
    cardOnFileContainer,
    paymentCardBox,
    paymentCardPaper,
    addNewGiftCard,
    addNewCard,
    saveCardButton,
    paymentCardContainer,
    cardTypeImg,
    spaWaiverLabelStyle,
    spaWaiverHeadingStyle,
    spaWaiverButtonStyle,
    spaWaiverWrapperBox,
    spaWaiverButtonContainer,
    spaWaiverLabelValue,
    spaWaiverLabelKey
  };
};

export default CalendarStyles;

const ClientStyles = () => {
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
  const backButton = {
    color: "#84858F",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    textTransform: "capitalize",
    marginLeft: "8px",
    "&:hover": {
      backgroundColor: "transparent"
    }
  };
  const cardOnRadio = { "&.MuiFormControlLabel-root": { marginLeft: "0px", marginRight: "0px" } };
  const collapseTableBody = {
    color: (theme) => theme.palette.info.greyText,
    fontWeight: "400",
    fontSize: "12px"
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
  const clientPaper = {
    backgroundColor,
    overflowY: "auto",
    padding: (theme) => theme.spacing(3, 3),
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    postition: "absolute",
    borderRadius: "8px"
  };

  const noteButtonSection = {
    textAlign: "end"
  };
  const notesPaper = {
    backgroundColor,
    overflowY: "auto",
    postition: "absolute",
    borderRadius: "8px",
    minHeight: "436px",
    height: "436px"
  };
  const notesListPaper = {
    backgroundColor,
    height: "100%",
    overflowY: "auto",
    minHeight: "436px",
    postition: "absolute"
  };

  const dataGridHeightWidth = { height: "70%", width: "100%" };
  const dropdownInputStyle = {
    width: "100%"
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

  const listHeaderTypograph = {
    color,
    fontWeight: "400",
    paddingLeft: "12px"
  };

  const serviceListHeaderCountBadge = {
    color,
    marginRight: "12px"
  };

  const serviceAutoComplete = {
    maxWidth: "100%",
    width: "100%",
    marginTop: "12px"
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
    height: "88px",
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
  };
  const listButtonStyle = {
    padding: "0 16px 0 28px",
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
    width: "110px",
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
    width: "65px",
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
    fontWeight: "700",
    fontSize: "14px",
    color: (theme) => theme.palette.header.titleColor
  };

  const tableBody = {
    color: "#737485",
    fontWeight: "500"
  };
  const profileDataTitle = {
    fontSize: "14px",
    fontWeight: "600",
    color: (theme) => theme.palette.header.groupText
  };
  const cardOnFileText = {
    fontSize: "14px",
    fontWeight: "600",
    alignSelf: "center",
    color: (theme) => theme.palette.header.groupText
  };
  const profileDataLabel = {
    color: (theme) => theme.palette.secondary.grey,
    mb: 1,
    fontWeight: "400"
  };
  const profileTypography = { fontWeight: "700", fontSize: "14px", marginTop: "12px" };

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
  const orangeChip = {
    backgroundColor: "transparent",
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
    height: "436px",
    minHeight: "436px",
    overflowY: "auto",
    borderRadius: "8px",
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
    marginRight: "24px"
  };
  const filterListBg = {
    backgroundColor: (theme) => theme.palette.button.backgroundFilterList
  };
  const roleListNewNote = {
    display: "flex",
    justifyContent: "space-around",
    marginLeft: 0,
    marginRight: 0,
    height: "88px",
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    backgroundColor: "rgba(140, 113, 223, 0.1)"
  };
  const tuneIcon = { color: (theme) => theme.palette.button.main };
  const blueChip = {
    backgroundColor: "transparent",
    color: "#6391FC",
    border: 1,
    borderColor: "#6391FC",
    height: "90%",
    fontWeight: "600",
    fontSize: "10px",
    p: "2px 12px"
  };
  const keyBoardArrowDown = { color: (theme) => theme.palette.background.filterColor };
  const visaTextField = { width: "90%" };
  const profileData = { fontWeight: "400" };
  const dialogBox = { ml: 3, mr: 3, mt: 4, mb: 2 };
  const dialogTitle = { display: "flex", justifyContent: "space-between", marginTop: "4px", marginLeft: "8px" };
  const dialogTextField = {
    width: "100%"
  };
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

  const addNewCloseButton = { color: (theme) => theme.palette.secondary.main, mt: 3, mr: 2.5 };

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
  const addNotesButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    marginBottom: "24px",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const canceNotesButton = {
    marginRight: "8px",
    border: 1,
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    padding: "8px 28px",
    marginBottom: "24px",
    textTransform: "capitalize"
  };
  const notesBorder = {
    borderBottom: "1px solid #EDEDED",
    width: "100%",
    fontWeight: "600",
    fontSize: "12px",
    color: "#232429",
    paddingBottom: "10px"
  };
  const deleteOkayBtn = {
    width: "80px",
    marginBottom: "8px",
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const deleteOkayNo = {
    border: "1px solid",
    marginRight: "20px",
    width: "150px",
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    textTransform: "capitalize",
    "&:hover": {
      borderColor: (theme) => theme.palette.button.main
    }
  };
  const profileSuccessDone = {
    marginTop: "14px",
    fontWeight: "600",
    fontSize: "18px",
    color: (theme) => theme.palette.header.groupText
  };
  const profileSuccessMsg = {
    marginTop: "11px",
    marginBottom: "37px",
    fontWeight: "400",
    fontSize: "14px",
    color: (theme) => theme.palette.secondary.grey
  };
  const areYouSureText = {
    marginBottom: "16px",
    fontWeight: "600",
    fontSize: "19px",
    marginTop: " 20px",
    color: "#232429"
  };
  const deleteAreYouSureMesg = {
    marginBottom: "16px",
    fontWeight: "500",
    fontSize: "14px",
    marginTop: " 20px",
    color: "#737485"
  };
  const deleteYouwantToMesg = { marginBottom: "16px", fontWeight: "200", marginTop: " 20px", color: "#242424" };
  const deletetitletyle = { fontWeight: "bold", display: "inline-block", marginLeft: "5px" };
  const DeleteDialogYesClickBtn = {
    width: "150px",
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const DeleteSuccesNote = {
    marginBottom: "19px",
    fontWeight: "600",

    fontSize: "14px",

    color: "#84858F"
  };
  const DeleteSuccesOkayNote = {
    marginBottom: "9px",
    marginTop: "16px",
    fontWeight: "600",

    fontSize: "18px",

    color: "#232429"
  };
  const defaultContent = {
    fontWeight: "500",
    fontSize: "12px",
    color: "#84858F"
  };
  const listBoxProps = {
    style: {
      backgroundColor: "#fff",
      paddingTop: "12px",
      "&:hover": {
        backgroundColor: "transparent"
      }
    }
  };
  const clientUpdateDialogContent = { textAlign: "center", marginTop: "13px" };
  const clientUpdateDialog = { ".MuiPaper-root": { borderRadius: "10px", maxWidth: "390px", textAlign: "center" } };
  const mainContent = { display: "flex", justifyContent: "space-between", marginTop: "18px", marginBottom: "26px" };
  const servicePackagePaymentInfo = {
    height: "100%",
    overflow: "auto",
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "column"
  };
  const servicePackagesBox = {
    display: "flex",
    justifyContent: "space-between"
  };
  const grandTotalGrid = {
    paddingLeft: "36px",
    marginTop: "50px",
    paddingBottom: "24px"
  };

  const dropdownBackground = {
    MenuProps: {
      PaperProps: {
        style: {
          background: "#fff",
          paddingTop: "12px",
          maxHeight: "40vh"
        }
      }
    }
  };

  const selectList = {
    MenuProps: {
      PaperProps: {
        style: {
          background: "#fff",
          paddingTop: "12px",
          maxHeight: "20vh"
        }
      }
    }
  };
  const notesTypoLabel = { color: "#44455D", fontSize: "12px", fontWeight: "500", marginLeft: "8px" };
  const fiberManualRecordRoundedIcon = {
    marginLeft: "4px",
    marginRight: "4px",
    color: "#D9D9D9",
    height: "8px",
    width: "8px",
    marginTop: "5px"
  };
  const appointmentHistoryTableHead = { borderBottom: "1px solid rgba(224, 224, 224, 1)" };
  const appointmentHistoryTable = { minWidth: 500, marginLeft: "0px", marginRight: "0px", backgroundColor: "#fafafa" };
  const engagementDataInfo = { display: "flex", justifyContent: "space-between", marginTop: "32px" };
  const cardType = {
    paddingTop: "4px",
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => theme.palette.header.groupText
  };
  const paymentCardBox = {
    display: "flex",
    pr: 1,
    pl: 1,
    justifyContent: "space-between",
    border: 1,
    borderColor: "#EBEBED",
    borderRadius: "4px",
    mr: 2
  };
  const dottedGreyCircle = {
    color: (theme) => theme.palette.secondary.main,
    width: "0.9em",
    height: "0.9em"
  };

  const noPractitionerText = {
    padding: "10px"
  };

  const cardTypeImg = { height: "24px", alignSelf: "center" };

  const deleteNoteSuccessDialog = { ".MuiPaper-root": { borderRadius: "10px", maxWidth: "400px" } };
  const anatomicalGridBox = { display: "flex", flexDirection: "column", gap: "24px" };
  const anatomicalTextAreaWidth = { width: "79%" };
  const anatomicalImages = { height: "350px", marginBottom: "55px" };
  const deleteAnatomicalNote = {
    color: (theme) => theme.palette.header.groupText,
    textAlign: "center",
    fontSize: "14px",
    fontWeight: "600"
  };
  const toggleShowText = {
    fontSize: "14px",
    "&:hover": { backgroundColor: "transparent" },
    textTransform: "capitalize",
    padding: "0px 0px 0px 3px"
  };

  const anatomicalNotesButton = {
    fontSize: "14px",
    fontWeight: "500",
    color: "#8C71DF",
    paddingTop: "4px",
    fontFamily: "Poppins",
    cursor: "pointer"
  };
  const anatomicalHeader = {
    color: (theme) => theme.palette.header.groupText,
    fontSize: "19px",
    fontWeight: "600",
    lineHeight: "36px",
    paddingTop: "24px",
    paddingBottom: "1px"
  };
  const viewAnatomicalTextBox = { display: "flex", flexDirection: "column", gap: "5px" };
  const viewAnatomicalLabel = { fontWeight: "600" };
  const anatomicalReadNoteBox = { height: "100%", minHeight: { lg: "11.5vh", md: "14vh !important" } };
  return {
    clientPaper,
    listItemParentBox,
    viewAnatomicalLabel,
    anatomicalReadNoteBox,
    anatomicalNotesButton,
    viewAnatomicalTextBox,
    anatomicalHeader,
    deleteAnatomicalNote,
    anatomicalGridBox,
    listHeaderTypograph,
    deleteNoteSuccessDialog,
    serviceListHeaderCountBadge,
    anatomicalTextAreaWidth,
    anatomicalImages,
    toggleShowText,
    serviceList,
    serviceAutoComplete,
    collapseTableTitle,
    collapseTableBody,
    collapseTableBodyData,
    collapseTablePurchaseBold,
    collapseTablePurchaseText,
    collapseTablePurchaseTotal,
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
    clientUpdateDialog,
    clientUpdateDialogContent,
    keyBoardArrowDown,
    notesPaperDetails,
    notesData,
    notesListTitle,
    notesTimeDate,
    listButtonStyle,
    listItemButton,
    addServiceButton,
    dataGridHeightWidth,
    parentBoxList,
    notesPaper,
    parentBoxMeta,
    memberChip,
    orangeChip,
    userHeaderBoxContent,
    profileImageStyle,
    userHeaderContent,
    nonMemberChip,
    expiredChip,
    serviceBalanceChip,
    serviceAvailedChip,
    tableHead,
    tableBody,
    dialogBox,
    dialogTitle,
    dialogTextField,
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    dropdownInputStyle,
    addNote,
    profileDataTitle,
    profileDataLabel,
    profileData,
    visaTextField,
    cardTitle,
    cardSubTitle,
    preferencesDataLabel,
    preferencesData,
    tabPanelPaper,
    profileTypography,
    profileChip,
    homeIcon,
    errorMessage,
    product,
    listBoxProps,
    service,
    servicePackage,
    userHeaderBoxContentEdit,
    addNotesTitle,
    addNotesDesc,
    addNotesButton,
    canceNotesButton,
    areYouSureText,
    notesDialogBox,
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
    deleteOkayBtn,
    filterListBg,
    profileSuccessDone,
    profileSuccessMsg,
    deleteAreYouSureMesg,
    deleteYouwantToMesg,
    deletetitletyle,
    deleteOkayNo,
    DeleteDialogYesClickBtn,
    DeleteSuccesNote,
    DeleteSuccesOkayNote,
    defaultContent,
    mainContent,
    servicePackagePaymentInfo,
    grandTotalGrid,
    servicePackagesBox,
    backButton,
    dropdownBackground,
    appointmentHistoryTable,
    appointmentHistoryTableHead,
    selectList,
    notesTypoLabel,
    fiberManualRecordRoundedIcon,
    engagementDataInfo,
    cardType,
    cardOnRadio,
    paymentCardBox,
    dottedGreyCircle,
    noPractitionerText,
    cardOnFileText,
    cardTypeImg
  };
};

export default ClientStyles;

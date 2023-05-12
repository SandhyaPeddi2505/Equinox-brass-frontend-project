const ServiceStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;
  const dialogBoxMaxWidth = "lg";
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };

  const servicePaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    padding: (theme) => theme.spacing(2, 2),
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    postition: "absolute"
  };
  const noteButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    marginBottom: "12px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const noteButtonSection = {
    textAlign: "end"
  };
  const notesPaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    padding: (theme) => theme.spacing(2, 2),
    postition: "absolute"
  };
  const notesListPaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",

    postition: "absolute"
  };
  const parentBoxList = {
    width: "30%",
    marginRight: "24px"
  };

  const parentBoxMeta = {
    width: "100%",
    marginRight: "24px"
  };

  const listItemParentBox = {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    paddingBottom: "12px"
  };

  const listHeaderTypograph = {
    color,
    fontWeight: "bold",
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
    marginLeft: "16px",
    marginRight: "16px",
    height: "60px",
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
  };
  const listButtonStyle = {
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
    width: "100px"
  };
  const nonMemberChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    width: "100px"
  };
  const expiredChip = {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.lightRed,
    border: 1,
    borderColor: (theme) => theme.palette.error.lightRed,
    width: "100px"
  };
  const serviceBalanceChip = {
    backgroundColor: "transparent",
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    width: "130px"
  };
  const serviceAvailedChip = {
    backgroundColor: "transparent",
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    width: "130px"
  };
  const userHeaderBoxContent = {
    display: "flex",
    justifyContent: "start"
  };
  const profileImageStyle = {
    width: "65px",
    marginRight: "12px"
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

  const dialogBox = { backgroundColor: (theme) => theme.palette.primary.contrastText, ml: 5, mr: 5, mt: 4, mb: 2 };
  const dialogTitle = { display: "flex", justifyContent: "space-between", ml: 5, mr: 5 };
  const dialogPaper = { margin: "24px", backgroundColor: (theme) => theme.palette.primary.contrastText };
  const dialogTextField = { width: "100%" };
  return {
    servicePaper,
    listItemParentBox,
    listHeaderTypograph,
    serviceListHeaderCountBadge,
    serviceList,
    serviceAutoComplete,
    notesDialogText,
    noteButtonSection,
    noteButton,
    notesListPaper,
    rolesList,
    notesView,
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
    dialogPaper,
    dialogTitle,
    dialogTextField,
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    addNote
  };
};

export default ServiceStyles;

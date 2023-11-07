const DialogStyles = () => {
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };
  const dialogSuccessBoxPaperProps = { sx: { minHeight: "40vh" } };
  const appointmentDialogContent = { paddingTop: "0px" };
  const appointmentBox = { backgroundColor: "#FAFAFA", borderRadius: 10, marginLeft: "0", marginRight: "0" };
  const appointmentDialogWrapper = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "4px",
    marginLeft: "0",
    marginRight: "0"
  };
  const appointmentCloseBtn = { color: (theme) => theme.palette.secondary.main, mt: 3, mr: 2.5, cursor: "pointer" };
  const appointmentTypographyWrapper = { mt: 2, mb: 2, textAlign: "center" };
  const appointmentAlertWrapper = { mt: 2, mb: 2, textAlign: "left" };
  const appointmentDoneTypography = {
    marginTop: "16px",
    marginBottom: "32px",
    color: "#232429",
    fontSize: "18px",
    fontWeight: "600"
  };
  const appointmentnameTypography = { marginBottom: "24px", color: "#232429", fontSize: "16px", fontWeight: "600" };
  const appointmentContentTypography = { marginBottom: "12px", color: "#84858F", fontSize: "14px", fontWeight: "400" };
  const appointmentDataBox = {
    mt: 2,
    mb: 2,
    textAlign: "center",
    border: "1px #8C71DF solid",
    borderRadius: "4px"
  };
  const appointmentClientName = {
    marginBottom: "24px",
    color: "#232429",
    opacity: "0.70",
    fontSize: "14px",
    fontWeight: "500"
  };
  const appointmentSuccessData = {
    marginBottom: "24px",
    color: "#737485",
    fontSize: "14px",
    fontWeight: "500"
  };
  const appointmentSuccessSubtitle = {
    marginBottom: "16px",
    color: "#44455D",
    fontSize: "14px",
    fontWeight: "500"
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
  const appointmentCancelBtn = {
    bgcolor: "#DF4970",
    color: "#fff !important",

    padding: "8px 26px",
    fontSize: "14px",
    fontWeight: "500",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: "#DF4970"
    },
    display: "flex",
    marginLeft: "auto",
    marginRight: "auto"
  };
  const disableappointmentCancelBtn = {
    borderColor: (theme) => theme.palette.button.main,
    color: "#ffff",
    backgroundColor: "#d0d1d6",
    border: 1,
    textTransform: "capitalize",
    padding: "8px 26px",
    fontSize: "14px",
    fontWeight: "500",
    display: "flex",
    marginLeft: "auto",
    marginRight: "auto"
  };

  const appointmentCancelBtnBorder = {
    bgcolor: "transparent",
    color: "#E25B7E",
    border: 1,
    borderColor: "#E25B7E",
    padding: "8px 26px",
    fontSize: "12px",
    fontWeight: "500",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: "#DF4970",
      color: "#fff"
    },
    display: "flex"
  };
  const proceedButtons = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize",
    ml: 1
  };
  const checkBoxStyle = {
    color: "#E4E4E4",
    "&:hover": { backgroundColor: "transparent" },
    "&.Mui-checked": {
      color: "#8C71DF"
    }
  };
  const commentTextBox = { marginBottom: "21px", marginTop: "24px", bgcolor: "#fff" };
  const radioLabel = { ".MuiFormControlLabel-label": { color: "#44455D", fontSize: "12", fontWeight: "500" } };
  const appointmentDivider = { ml: 3, mr: 3 };
  const appointmentCancelOutlinedBtn = {
    bgcolor: (theme) => theme.palette.button.contrastText,
    border: "1px solid #DF4970",
    color: "#DF4970",
    padding: "8px 26px",
    fontSize: "14px",
    fontWeight: "500",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.contrastText
    },
    display: "flex"
  };
  const appointmentFooter = { display: "flex", justifyContent: "flex-end" };
  const validationText = {
    color: "red",
    fontSize: "12px"
  };
  const cancelDialog = { width: "660px", margin: "auto" };
  const cancelDialogPaper = { backgroundColor: (theme) => theme.palette.primary.contrastText };
  const cancelDialogBox = { display: "flex", justifyContent: "center", marginLeft: "4px", marginRight: "1px" };
  const cancelTypography = { color: "#232429", fontSize: "18px", fontWeight: "600" };
  const cancelCloseIcon = { color: (theme) => theme.palette.secondary.main, right: "22px", position: "absolute" };
  const textAlignCenter = { textAlign: "center" };
  const cancelBoxTypography = { color: "#84858F", fontSize: "14px", fontWeight: "400" };
  const cancelSubmitBtn = {
    textTransform: "Capitalize",
    padding: "0",
    lineHeight: "0",
    color: "#8C71DF",
    fontSize: "12px",
    fontWeight: "400"
  };
  const cancelDialogContent = { backgroundColor: (theme) => theme.palette.primary.contrastText };
  const cancelDialogContentBox = { color: "#232429", fontSize: "12px", fontWeight: "600" };
  const cancelClientType = { color: "#737485", fontSize: "10px", fontWeight: "400", marginBottom: "14px" };
  const cancelServiceName = { color: "#44455D", fontSize: "12px", fontWeight: "400" };
  const cancelTime = { display: "flex", justifyContent: "space-between" };
  const cancelTimeContent = { color: "#44455D", fontSize: "12px", fontWeight: "400" };
  const cancelOkBtn = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    mt: 4,
    mb: 3,
    pl: 3,
    pr: 3,
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize"
  };
  const penaltyCancelText = { marginTop: "-16px", marginLeft: "-9px", marginBottom: "2px" };
  const cancelActionBtn = { display: "flex", justifyContent: "center" };
  const cancelImgDir = { marginLeft: "8px" };
  const notesListTitle = {
    fontWeight: "600",
    fontSize: "14px",
    color: (theme) => theme.palette.dark.main
  };
  const staffNameContainer = { padding: "10px 0px" };
  return {
    cancelDialog,
    cancelDialogPaper,
    cancelDialogBox,
    cancelCloseIcon,
    cancelTypography,
    cancelBoxTypography,
    cancelTime,
    cancelImgDir,
    cancelActionBtn,
    cancelTimeContent,
    cancelOkBtn,
    cancelServiceName,
    cancelDialogContent,
    cancelClientType,
    cancelDialogContentBox,
    cancelSubmitBtn,
    textAlignCenter,
    appointmentDivider,
    dialogSuccessBoxPaperProps,
    dialogBoxPaperProps,
    appointmentDialogContent,
    appointmentBox,
    appointmentDialogWrapper,
    appointmentTypographyWrapper,
    appointmentDoneTypography,
    checkBoxStyle,
    radioLabel,
    penaltyCancelText,
    disableappointmentCancelBtn,
    commentTextBox,
    appointmentAlertWrapper,
    appointmentSuccessData,
    appointmentSuccessSubtitle,
    appointmentnameTypography,
    appointmentContentTypography,
    appointmentDataBox,
    appointmentDataboxTypography,
    appointmentDoneBtn,
    appointmentCancelBtn,
    appointmentCancelBtnBorder,
    proceedButtons,
    appointmentCloseBtn,
    appointmentClientName,
    appointmentCancelOutlinedBtn,
    appointmentFooter,
    validationText,
    notesListTitle,
    staffNameContainer
  };
};
export default DialogStyles;

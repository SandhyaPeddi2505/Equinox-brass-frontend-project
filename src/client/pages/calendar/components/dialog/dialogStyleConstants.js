const DialogStyles = () => {
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };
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
  const appointmentDoneTypography = { marginBottom: "12px", color: "#232429", fontSize: 18, fontWeight: "600" };
  const appointmentContentTypography = { marginBottom: "12px", color: "#84858F", fontSize: 14, fontWeight: "400" };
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
  return {
    dialogBoxPaperProps,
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
    appointmentClientName
  };
};
export default DialogStyles;

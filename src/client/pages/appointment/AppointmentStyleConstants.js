const AppointmentStyles = () => {
  const dialogBoxMaxWidth = "lg";
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };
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
  const customerServiceContent = {
    fontWeight: "500",
    fontSize: "16px",
    color: "#55565E"
  };
  return {
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    preferenceDialogTitle,
    customerServiceContent,
    selectLocDesc
  };
};
export default AppointmentStyles;

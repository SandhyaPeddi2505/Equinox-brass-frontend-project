const CommonStyleConstants = () => {
  const gridContainer = { height: "350px", overflow: "auto", mt: 2 };
  const checkBoxGroupName = {
    fontWeight: "700",
    alignItems: "center",
    fontSize: "13px",
    color: (theme) => theme.palette.header.groupText,
    marginBottom: "16px"
  };
  const stepperGridBorderRight = { borderRight: "1px solid rgba(0, 0, 0, 0.04)" };
  const stepperStepsColumn = { minWidth: "md", maxWidth: "lg" };

  const stepperCloseButtonsRight = {
    display: "flex",
    justifyContent: "flex-end"
  };

  const stepperButtonsRight = {
    position: "absolute",
    bottom: 32,
    right: 32,
    Button: {
      bgcolor: (theme) => theme.palette.button.main,
      color: (theme) => theme.palette.button.contrastText,
      "&:hover": {
        bgcolor: (theme) => theme.palette.button.main
      },
      m: 1,
      textTransform: "capitalize",
      padding: "8px 28px"
    }
  };

  const saveChangesButton = {
    justifyContent: "flex-end",
    position: "sticky",
    bottom: "0",
    backgroundColor: "white",
    width: "100%"
  };

  const stepperBox = {
    margin: "16px 0",
    border: "1px solid rgba(0, 0, 0, 0.04)",
    minWidth: 660
  };

  return {
    gridContainer,
    checkBoxGroupName,
    saveChangesButton,
    stepperBox,
    stepperGridBorderRight,
    stepperStepsColumn,
    stepperButtonsRight,
    stepperCloseButtonsRight
  };
};

export default CommonStyleConstants;

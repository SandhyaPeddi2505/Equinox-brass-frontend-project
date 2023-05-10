const CommonStyleConstants = () => {
  const gridContainer = { height: "350px", overflow: "auto", mt: 2 };
  const checkBoxGroupName = { fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" };
  const stepperGridBorderRight = { borderRight: "1px solid rgba(0, 0, 0, 0.04)" };
  const stepperStepsColumn = { minWidth: "md", maxWidth: "lg" };
  const stepperButtonsRight = { display: "flex", justifyContent: "flex-end" };

  const saveChangesButton = {
    justifyContent: "flex-end",
    position: "sticky",
    bottom: "0",
    backgroundColor: "white",
    width: "100%"
  };

  const stepperBox = {
    m: 2,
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
    stepperButtonsRight
  };
};

export default CommonStyleConstants;

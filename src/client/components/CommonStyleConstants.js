const CommonStyleConstants = () => {
  const gridContainer = { height: "350px", overflow: "auto", mt: 2 };
  const checkBoxGroupName = { fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" };
  const saveChangesButton = {
    justifyContent: "flex-end",
    position: "absolute",
    bottom: "0",
    backgroundColor: "white",
    width: "100%"
  };
  return {
    gridContainer,
    checkBoxGroupName,
    saveChangesButton
  };
};

export default CommonStyleConstants;

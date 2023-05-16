const CommonStyleConstants = () => {
  const gridContainer = { height: "350px", overflow: "auto", mt: 2 };
  const checkBoxGroupName = {
    fontWeight: "700",
    alignItems: "center",
    size: "13px",
    marginBottom: "16px",
    color: (theme) => theme.palette.header.groupText
  };
  const stepperGridBorderRight = { borderRight: "1px solid rgba(0, 0, 0, 0.04)" };
  const stepperStepsColumn = { minWidth: "md", maxWidth: "lg" };

  const stepperCloseButtonsRight = {
    display: "flex",
    justifyContent: "flex-end",
    marginRight: "20px",
    marginTop: "10px"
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
      m: 1
    }
  };

  const saveChangesButtonDiv = {
    justifyContent: "flex-end",
    position: "sticky",
    bottom: "0",
    backgroundColor: "white",
    width: "100%"
  };

  const saveChangesButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1
  };

  const cancelButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1
  };

  const stepperBox = {
    minWidth: 660,
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };

  const filterButton = {
    backgroundColor: (theme) => theme.palette.background.backgroundFilter,
    color: (theme) => theme.palette.background.filterColor,
    width: "145px",
    height: "38px",
    justifyContent: "space-between",
    alignItems: "center",
    textTransform: "capitalize"
  };

  const filterButtonCheckBox = { borderRadius: 0, color: "#E4E4E4", "&.Mui-checked": { color: "#8C71DF" } };

  const groupwiseCheckbox = {
    borderRadius: "0px",
    color: "#E4E4E4",
    "&.Mui-checked": { color: "#8C71DF" }
  };

  const chipsAddRemoveCircleIcon = {
    "& .MuiChip-deleteIcon": {
      color: "#EFEFEF !important"
    }
  };

  const chipAssignButton = {
    mr: 1,
    mb: 1,
    border: 1,
    borderColor: (theme) => theme.palette.chip.main,
    color: (theme) => theme.palette.chip.contrastText,
    bgcolor: (theme) => theme.palette.primary.contrastText,
    "&:hover": {
      backgroundColor: (theme) => theme.palette.primary.contrastText
    }
  };
  const assignedText = {
    fontWeight: "700",
    fontSize: "14px",
    mt: 6,
    mb: 2,
    color: (theme) => theme.palette.header.titleColor
  };

  const stepperContentBox = { border: "1px solid rgba(0, 0, 0, 0.04)", m: 2 };

  return {
    gridContainer,
    checkBoxGroupName,
    saveChangesButtonDiv,
    saveChangesButton,
    cancelButton,
    stepperBox,
    stepperGridBorderRight,
    stepperStepsColumn,
    stepperButtonsRight,
    stepperCloseButtonsRight,
    filterButton,
    filterButtonCheckBox,
    groupwiseCheckbox,
    chipsAddRemoveCircleIcon,
    chipAssignButton,
    assignedText
  };
};

export default CommonStyleConstants;

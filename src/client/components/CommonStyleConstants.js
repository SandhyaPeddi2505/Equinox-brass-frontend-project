const CommonStyleConstants = () => {
  const gridContainer = { overflow: "auto", mt: 2 };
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
    textAlign: "right",
    marginRight: "30px",
    marginBottom: "24px"
  };
  const confirmNoButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    marginRight: "8px",
    textTransform: "capitalize"
  };
  const confirmYesButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    padding: "8px 16px",
    textTransform: "capitalize"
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
  const backButtons = {
    color: (theme) => theme.palette.button.main,
    backgroundColor: (theme) => theme.palette.button.contrastText,
    border: 1,
    padding: "8px 28px",
    borderColor: (theme) => theme.palette.button.main,
    textTransform: "capitalize"
  };
  const borderBlueButtons = {
    color: "#6391FC",
    backgroundColor: (theme) => theme.palette.button.contrastText,
    border: 1,
    padding: "8px 28px",
    borderColor: "#6391FC",
    textTransform: "capitalize"
  };
  const borderBlueButtonsSmall = {
    color: "#6391FC",
    backgroundColor: (theme) => theme.palette.button.contrastText,
    border: 1,
    padding: "8px 20px",
    fontSize: "12px",
    borderColor: "#6391FC",
    textTransform: "capitalize"
  };
  const saveChangesButtonDiv = {
    justifyContent: "flex-end",
    position: "sticky",
    bottom: "0",
    backgroundColor: "white",
    width: "100%"
  };

  const saveChangesButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };

  const cancelButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    m: 1
  };

  const stepperBox = {
    margin: "16px 0",
    border: "1px solid rgba(0, 0, 0, 0.04)",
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
  const dropdownBackground = { sx: { background: "#fff" } };
  const selectDropDownBG = {
    PaperProps: {
      style: {
        background: "#fff"
      }
    }
  };

  const headerMenuDropdown = { sx: { background: "#fff", width: "20.5ch" } };

  const headerMenuItem = {
    borderBottom: "0.6px solid #EDEDED",
    paddingLeft: "0px",
    marginLeft: "8px",
    paddingTop: "12px",
    paddingBottom: "12px",
    marginRight: "8px",
    fontWeight: "600",
    fontSize: "12px"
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
    height: "26px",
    fontWeight: "500",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText,
    mr: 1,
    mb: 1,
    border: 1,
    borderColor: (theme) => theme.palette.chip.main,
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

  const headerButtonLoading = {
    margin: "5px 50px"
  };
  const headerButton = {
    padding: { lg: "7px 28px", md: "7px 8px", sm: "4px 8px" },
    textTransform: "capitalize",
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    marginLeft: { lg: "16px", md: "4px", sm: "4px" },
    marginRight: { lg: "0", md: "6px", sm: "4px" }
  };
  const getButtonStyles = (buttonAlign) => {
    let justifyContent = buttonAlign === "center" ? "center" : "flex-end";
    let marginTop = 4;

    return {
      display: "flex",
      justifyContent: justifyContent,
      marginTop: marginTop
    };
  };
  return {
    gridContainer,
    checkBoxGroupName,
    saveChangesButtonDiv,
    saveChangesButton,
    cancelButton,
    stepperBox,
    headerMenuDropdown,
    selectDropDownBG,
    stepperGridBorderRight,
    stepperStepsColumn,
    stepperButtonsRight,
    headerMenuItem,
    stepperCloseButtonsRight,
    stepperContentBox,
    filterButton,
    dropdownBackground,
    filterButtonCheckBox,
    groupwiseCheckbox,
    chipsAddRemoveCircleIcon,
    chipAssignButton,
    backButtons,
    borderBlueButtonsSmall,
    borderBlueButtons,
    proceedButtons,
    assignedText,
    confirmNoButton,
    confirmYesButton,
    headerButton,
    headerButtonLoading,
    getButtonStyles
  };
};

export default CommonStyleConstants;

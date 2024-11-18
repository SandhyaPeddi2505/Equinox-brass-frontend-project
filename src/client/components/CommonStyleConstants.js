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
  const stepperGridBorderRightAppointment = {
    borderRight: "1px solid rgba(0, 0, 0, 0.04)",
    backgroundColor: "#fff !important"
  };

  const stepperStepsColumn = {
    minWidth: "md",
    maxWidth: "lg",
    height: { xxxl: "1000px", xxl: "729px", xl: "550px", lg: "518px", md: "518px", sm: "113px" },
    overflowY: "auto"
  };

  const stepperCloseButtonsRight = {
    display: "flex",
    justifyContent: "flex-end",
    marginRight: "20px",
    marginTop: "10px"
  };

  const stepperButtonsRightAppointment = {
    position: "absolute",
    right: "0px",
    bottom: "0px",
    marginRight: "35px",
    marginBottom: "15px",
    backgroundColor: "#fafafa"
  };
  const stepperButtonsRight = { textAlign: "right", marginRight: "30px", marginBottom: "24px" };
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
    padding: "5px 32px",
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
  const EditDeleteHover = {
    "&:hover": {
      backgroundColor: "transparent"
    }
  };
  const proceedButtonsAppointment = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize",
    ml: 1
  };
  const proceedButtonsAppointmentNew = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize",
    ml: 2
  };
  const backButtons = {
    color: (theme) => theme.palette.button.main,
    backgroundColor: (theme) => theme.palette.button.contrastText,
    border: 1,
    padding: "8px 28px",
    borderColor: (theme) => theme.palette.button.main,
    textTransform: "capitalize"
  };
  const backButtonsAppointment = {
    color: (theme) => theme.palette.button.main,
    backgroundColor: "transparent",
    border: 1,
    padding: "7px 28px",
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
  const borderBlueButtonsAppointment = {
    color: "#6391FC",
    backgroundColor: "transparent",
    border: 1,
    padding: "8px 28px",
    borderColor: "#6391FC",
    textTransform: "capitalize"
  };
  const borderBlueButtonsSmall = {
    color: "#6391FC",
    backgroundColor: "#FAFAFA",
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
    m: 1,
    textTransform: "capitalize"
  };

  const stepperBox = {
    margin: "16px 0",
    border: "1px solid rgba(0, 0, 0, 0.04)",
    minWidth: 660,
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };
  const stepperBoxAppointment = {
    margin: 0,
    padding: "4px 0",
    minWidth: 660,
    backgroundColor: "#fafafa"
  };
  const newAppoinmentStepperbg = {
    backgroundColor: "#fafafa"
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
  const dropdownBackground = {
    sx: { background: "#fff", paddingTop: "12px", maxHeight: "50vh", width: "20.5ch", overflow: "auto" }
  };
  const selectDropDownBG = {
    PaperProps: {
      style: {
        background: "#fff",
        paddingTop: "12px",
        maxHeight: "40vh"
      }
    }
  };

  const headerMenuItem = {
    fontWeight: "500",
    fontSize: "13px",
    color: (theme) => theme.palette.header.groupText,
    borderBottom: "0.6px solid #EDEDED",
    paddingLeft: "0px",
    marginLeft: "8px",
    paddingTop: "14px",
    paddingBottom: "14px",
    marginRight: "12px",
    "&:hover": {
      backgroundColor: "transparent",
      fontWeight: "600",
      fontSize: "14px"
    }
  };
  const selectListItem = {
    fontWeight: "500",
    fontSize: "13px",
    color: (theme) => theme.palette.header.groupText,
    borderBottom: "0.6px solid #EDEDED",
    paddingLeft: "0px !important",
    marginLeft: "15px !important",
    paddingTop: "14px !important",
    paddingBottom: "14px !important",
    marginRight: "12px !important",
    backgroundColor: "transparent !important",
    "&:hover": {
      backgroundColor: "transparent !important",
      fontWeight: "600",
      fontSize: "14px"
    }
  };
  const selectListItemAppointment = {
    fontWeight: "600",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText,
    borderBottom: "0.6px solid #EDEDED",
    paddingLeft: "0px",
    marginLeft: "15px",
    paddingTop: "14px",
    paddingBottom: "14px",
    marginRight: "10px",
    width: 510,
    backgroundColor: "transparent"
  };

  const calendarViewButton = {
    backgroundColor: "#F5F6FA",
    width: "145px",
    height: "38px",
    justifyContent: "space-between",
    alignItems: "center",
    textTransform: "capitalize",
    border: "none !important",
    color: "#565656",
    fontSize: "12px",
    fontWeight: "600",
    ".MuiMenu-paper": {
      backgroundColor: "#fff"
    }
  };
  const baseCalendarButton = {
    backgroundColor: (theme) => theme.palette.background.backgroundFilter,
    color: (theme) => theme.palette.background.filterColor,
    height: "38px",
    justifyContent: "space-between",
    alignItems: "center",
    textTransform: "capitalize",
    border: 1,
    borderColor: (theme) => theme.palette.primary.main
  };
  const onlyMyCalendarButton = {
    ...baseCalendarButton,
    width: "160px"
  };
  const stretchCalendarButton = {
    ...baseCalendarButton,
    width: "100px"
  };
  const filterButtonCalendar = {
    backgroundColor: (theme) => theme.palette.background.backgroundFilter,
    color: (theme) => theme.palette.background.filterColor,
    padding: "10px 21px",
    height: "38px",
    justifyContent: "space-between",
    alignItems: "center",
    textTransform: "capitalize",
    marginRight: "8px"
  };
  const filterButtonCheckBox = { borderRadius: 0, color: "#E4E4E4", "&.Mui-checked": { color: "#8C71DF" } };

  const groupwiseCheckbox = {
    borderRadius: "0px",
    color: "#E4E4E4",
    "&:hover": { backgroundColor: "transparent" },
    "&.Mui-checked": { color: "#8C71DF" }
  };

  const groupwiseCheckboxTreeView = {
    borderRadius: "0px",
    color: "#E4E4E4",
    fontSize: "0.95rem",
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
  const switchBtnStyle = {
    width: 50,
    marginRight: "12px",
    ".Mui-checked": {
      ".MuiSwitch-thumb": {
        color: "#8C71DF"
      },
      ".MuiSwitch-track": {
        backgroundColor: "rgba(132, 133, 143, 0.8)"
      }
    }
  };
  const standardNoButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    bordercolor: (theme) => theme.palette.button.main,
    padding: "8px 28px",
    textTransform: "capitalize",
    mr: 2,
    width: "136px",
    "&:hover": { backgroundColor: "transparent" }
  };
  const standardYesButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    width: "136px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const confirmDialogRadius = { ".MuiPaper-root": { borderRadius: "10px" } };
  const showStandardButtonBox = { textAlign: "center", marginBottom: "2px", marginTop: "-13px !important" };
  const getButtonStyles = (buttonAlign) => {
    const justifyContent = buttonAlign === "center" ? "center" : "flex-end";
    const marginTop = 4;
    return {
      display: "flex",
      justifyContent,
      marginTop
    };
  };

  const confirmSaveButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    padding: "5px 32px",
    textTransform: "capitalize"
  };

  return {
    confirmSaveButton,
    gridContainer,
    checkBoxGroupName,
    saveChangesButtonDiv,
    saveChangesButton,
    cancelButton,
    stepperBox,
    selectListItemAppointment,
    selectListItem,
    standardYesButton,
    confirmDialogRadius,
    selectDropDownBG,
    stepperBoxAppointment,
    newAppoinmentStepperbg,
    stepperGridBorderRight,
    showStandardButtonBox,
    standardNoButton,
    stepperStepsColumn,
    stepperButtonsRight,
    headerMenuItem,
    stepperButtonsRightAppointment,
    stepperCloseButtonsRight,
    stepperGridBorderRightAppointment,

    stepperContentBox,
    filterButton,
    dropdownBackground,
    filterButtonCalendar,
    filterButtonCheckBox,
    groupwiseCheckbox,
    groupwiseCheckboxTreeView,
    chipsAddRemoveCircleIcon,
    chipAssignButton,
    backButtons,
    backButtonsAppointment,
    onlyMyCalendarButton,
    stretchCalendarButton,
    borderBlueButtonsAppointment,
    borderBlueButtonsSmall,
    borderBlueButtons,
    proceedButtons,
    proceedButtonsAppointment,
    proceedButtonsAppointmentNew,
    assignedText,
    confirmNoButton,
    EditDeleteHover,
    confirmYesButton,
    headerButton,
    headerButtonLoading,
    calendarViewButton,
    switchBtnStyle,
    getButtonStyles
  };
};

export default CommonStyleConstants;

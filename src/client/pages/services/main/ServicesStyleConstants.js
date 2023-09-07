const ServiceStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;

  const servicePaper = {
    backgroundColor,
    maxHeight: "100vh",
    overflowY: "auto",
    borderRadius: "8px"
  };
  const profileTitle = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.secondary.grey
  };
  const profileContent = {
    fontWeight: "600",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText,
    marginTop: "2px"
  };
  const parentBoxList = {
    width: "30%",
    marginRight: "32px"
  };

  const listItemParentBox = {
    marginLeft: "24px",
    marginRight: "24px",
    marginBottom: "16px"
  };

  const listHeaderBox = { display: "flex", justifyContent: "space-between", margin: "24px" };

  const listHeaderTypograph = { color: (theme) => theme.palette.header.contrastText, fontWeight: "700" };

  const serviceListHeaderCountBadge = {
    color: (theme) => theme.palette.secondary.grey,
    fontWeight: "400",
    fontSize: "12px"
  };

  const serviceAutoComplete = {
    maxWidth: "100%",
    width: "100%",
    marginTop: "12px",
    padding: (theme) => theme.spacing(1, 2)
  };

  const serviceList = {
    bgcolor: (theme) => theme.palette.background.default,
    paddingTop: "0px",
    paddingBottom: "0px"
  };

  const serviceListItem = {
    borderColor,
    bgcolor,
    paddingBottom: "0",
    paddingTop: "0",

    "&::after": {
      content: '""',
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: "1px",
      width: "90%",
      borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
      marginLeft: "24px"
    }
  };
  const serviceListItemCollapse = {
    display: "unset",
    borderColor,

    bgcolor,
    "&::after": {
      content: '""',
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: "1px",
      width: "90%",

      borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
      marginLeft: "24px"
    }
  };
  const listItemButton = {
    color: "#737485",

    fontSize: "14",
    fontWeight: "600",
    textTransform: "capitalize",
    padding: "14px 26px",
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    },
    "&.Mui-selected": {
      color: (theme) => theme.palette.dark.main
    }
  };
  const listItemButtonCollapseSub = {
    color: "#1A1B3B",

    fontSize: "12",
    borderBottom: "0.35px solid #D0D1D6",
    fontWeight: "500",
    textTransform: "capitalize",
    marginLeft: "23px",
    marginRight: "22px",
    padding: "14px 0px",
    "&:hover": {
      cursor: "pointer",
      backgroundColor: "transparent"
    },
    "&.Mui-selected": {
      backgroundColor: "transparent !important",
      fontWeight: "700",
      color: (theme) => theme.palette.header.groupText
    }
  };
  const listItemButtonCollapse = {
    color: "#737485",

    fontSize: "14",
    fontWeight: "600",
    textTransform: "capitalize",
    justifyContent: "space-between",
    padding: "14px 26px",
    "&:hover": {
      cursor: "pointer",
      backgroundColor: "transparent"
    },
    "&.Mui-selected": {
      color: (theme) => theme.palette.header.groupText
    }
  };
  const listItemButtonCollapseSubGroup = {
    color: "#1A1B3B",
    borderBottom: "0.35px solid #D0D1D6",
    fontSize: "14",
    fontWeight: "500",

    textTransform: "capitalize",
    justifyContent: "space-between",
    marginLeft: "23px",
    marginRight: "22px",
    padding: "14px 0px",
    "&:hover": {
      cursor: "pointer",
      backgroundColor: "transparent"
    },
    "&.Mui-selected": {
      borderBottom: "none",
      fontWeight: "700",
      backgroundColor: "transparent !important",

      color: (theme) => theme.palette.header.groupText
    }
  };
  const listItemButtonChildrenCollapse = {
    color: "#1A1B3B",

    fontSize: "12",
    fontWeight: "500",
    textTransform: "capitalize",
    paddingLeft: "0",
    borderBottom: "0.35px solid #D0D1D6",
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    },
    "&:last-child": {
      borderBottom: "none"
    },
    "&.Mui-selected": {
      backgroundColor: "transparent",
      "&:hover": {
        backgroundColor: "transparent"
      }
    }
  };

  const addServiceButton = {
    borderColor,
    borderRadius: "4px",
    border: 1,
    bgcolor,
    color,
    borderWidth: "1px",
    width: "85%",
    marginBottom: "24px",
    alignSelf: "center",
    padding: (theme) => theme.spacing(1, 2),
    marginLeft: "2px",
    marginTop: "100px",
    textTransform: "capitalize"
  };
  const groupServiceChip = { ml: 1, height: "26px", paddingTop: "2px" };

  const addSubServiceButton = {
    borderColor,
    borderRadius: "4px",
    border: 1,
    bgcolor,
    color,
    borderWidth: "1px",
    marginBottom: "20px",
    marginRight: "24px",
    alignSelf: "center",
    padding: "5px 32px",
    marginTop: "100px",
    textTransform: "capitalize",
    position: "absolute",
    bottom: "0px",
    right: "0px"
  };
  const switchStyle = {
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
  const selectedServiceListItemButton = {
    backgroundColor: "#f7f5fd",
    fontWeight: 600
  };
  const tabStyle = {
    paddingLeft: "0",
    float: "left",
    alignItems: "start"
  };

  const serviceGroupTab = {
    flexGrow: 1,
    maxWidth: { xs: 700, sm: 700, lg: "100%" },
    paddingTop: "0",
    paddingBottom: "0"
  };
  const stepperTitle = {
    fontWeight: "700",
    fontSize: "14px",
    color: "#44455D",
    marginBottom: "8px"
  };
  const serviceSummaryLabel = {
    fontWeight: "700",
    fontSize: "13px",
    marginTop: "6px",
    color: (theme) => theme.palette.header.groupText
  };
  const serviceSummaryLabelInfo = {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText
  };
  const errorMessage = {
    color: (theme) => theme.palette.error.main,
    fontWight: "400",
    fontSize: "0.75rem"
  };

  const checkBoxStyle = {
    color: "#E4E4E4",
    "&.Mui-checked": {
      color: "#8C71DF"
    },
    "&:hover": { backgroundColor: "transparent" }
  };
  const serviceListPaper = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };
  const createServiceHeaderBox = { display: "flex", justifyContent: "space-between", paddingTop: "10px" };
  const createServiceTitle = {
    fontWeight: "700",
    fontSize: "14px",
    color: "#44455D",

    paddingTop: "10px"
  };
  const createServiceDivider = { marginTop: "4px", marginBottom: "4px" };
  const createServiceIconClose = { left: "17px", "&:hover": { backgroundColor: "transparent" } };
  const createServiceClose = { fontSize: 25, color: (theme) => theme.palette.secondary.main };
  const createServiceSwitchText = {
    color: "#2C2E48",
    fontSize: "12px",
    fontWeight: "400"
  };
  return {
    servicePaper,
    stepperTitle,
    listItemParentBox,
    listHeaderTypograph,
    serviceListHeaderCountBadge,
    serviceList,
    serviceListItemCollapse,
    serviceAutoComplete,
    serviceListItem,
    listItemButton,
    listItemButtonCollapse,
    listItemButtonChildrenCollapse,
    listItemButtonCollapseSub,
    switchStyle,
    addServiceButton,
    addSubServiceButton,
    parentBoxList,
    selectedServiceListItemButton,
    tabStyle,
    serviceGroupTab,
    profileTitle,
    profileContent,
    listHeaderBox,
    serviceSummaryLabel,
    serviceSummaryLabelInfo,
    errorMessage,
    checkBoxStyle,
    serviceListPaper,
    createServiceHeaderBox,
    createServiceTitle,
    createServiceDivider,
    groupServiceChip,
    createServiceClose,
    createServiceIconClose,
    createServiceSwitchText,
    listItemButtonCollapseSubGroup
  };
};

export default ServiceStyles;

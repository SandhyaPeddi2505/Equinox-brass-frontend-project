const UserStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;
  const paddingRight8Px = { paddingRight: "8px" };
  const fontBold = { fontWeight: "bold" };

  const borderBottomStyle07Solid = {
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.1)",
    padding: "18px 24px"
  };
  const addLocationButton = {
    mt: 3,
    padding: "8px 28px",
    textTransform: "capitalize",
    "&:hover": { backgroundColor: "transparent" }
  };
  const dataGridHeightWidth = { height: "76%", width: "100%" };

  const listItemButton = {
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    }
  };

  const locationHeader = {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "700",
    marginTop: "12px",
    marginBottom: "12px",
    marginLeft: "22px"
  };
  const addNewLocationText = {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "700",
    marginBottom: "19px"
  };
  const locationHeaderAdd = {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "700",
    marginTop: "28px",
    marginBottom: "12px"
  };
  const locationDetailTitle = {
    color: "rgba(0,0,0, 0.3)",
    fontWeight: "500",
    fontSize: "13px",
    paddingRight: "8px"
  };
  const userHeaderContent = {
    color: "rgba(132, 133, 143, 1)",
    paddingRight: "8px",
    fontWeight: "400",
    fontSize: "12px",
    marginRight: "16px",
    marginBottom: "6px",
    lineHeight: 3
  };
  const userHeaderBoxInfo = { fontWeight: "600", fontSize: "16px" };
  const userHeaderBoxSubInfo = { display: "flex", mt: 0 };
  const userHeaderDataLabel = { color: "rgba(35, 36, 41, 1)", paddingLeft: "8px" };
  const locationDetailData = {
    color: "#44455D",
    fontWeight: "700",
    fontSize: "14px"
  };

  const flexEnd = {
    justifyContent: "flex-start"
  };

  const backGroundColorTheme = {
    backgroundColor
  };

  const addNewButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    borderRadius: "4px",
    borderWidth: "1px",
    width: "100%",
    textTransform: "Capitalize",
    marginTop: "120px",

    padding: "8px 12px"
  };

  const userDialogPaper = {
    padding: "24px",
    paddingBottom: "0px",
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    backgroundColor,
    borderRadius: "8px"
  };

  const locationsMetaData = {
    display: "flex",
    marginBottom: "12px",
    justifyContent: "normal"
  };

  const userDetailsHeader = {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor,
    paddingLeft: "36px",
    paddingTop: "26px"
  };

  const profileImageStyle = {
    width: "55px",
    height: "55px",
    marginRight: "12px"
  };

  const userHeaderBoxContent = {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between"
  };

  const userHeaderBoxContentPadding = {
    m: 2
  };

  const activeCheckBox = {
    color: "#E4E4E4",
    "&.Mui-checked": {
      color: (theme) => theme.palette.primary.checkBoxColor
    }
  };

  const inActiveCheckBox = { color: (theme) => theme.palette.primary.checkBoxInActive };

  const closeButton = {
    color: (theme) => theme.palette.secondary.main,
    left: "18px",
    bottom: "27px",

    "&:hover": { backgroundColor }
  };

  const dialogActions = {
    display: "flex",
    justifyContent: "end",
    mt: 2,
    padding: "14px 18px"
  };

  const cancelButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    bordercolor: (theme) => theme.palette.button.main,
    padding: "8px 28px",
    textTransform: "capitalize",
    mr: 1
  };

  const proceedButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    textTransform: "capitalize",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };

  const subHeaderBox = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 4,
    mt: 2
  };

  const subHeaderTextField = {
    width: "32%",
    height: "100%",
    fontWeight: "300",
    fontSize: "12px",
    color: "grey",
    lineHeight: "18px "
  };
  const subHeaderButtonBox = {
    display: "flex",
    width: "12rem",
    float: "right",
    gap: "10px",
    justifyContent: "end",
    flexDirection: "revert"
  };

  const inActiveUsersButton = {
    backgroundColor: (theme) => theme.palette.button.active,
    color: (theme) => theme.palette.background.filterColor,
    fontWeight: "600",
    fontSize: "12px",
    height: "80%",
    "&:hover": { bgcolor: (theme) => theme.palette.button.active, cursor: "pointer" },
    padding: "8px 28px",
    textTransform: "capitalize"
  };
  const activeUsersButton = {
    border: 1,
    backgroundColor: (theme) => theme.palette.button.active,
    color: (theme) => theme.palette.dark.main,
    borderColor: (theme) => theme.palette.primary.main,
    height: "80%",
    "&:hover": { bgcolor: (theme) => theme.palette.button.active, cursor: "pointer" },
    padding: "8px 28px",
    textTransform: "capitalize"
  };
  const tuneIcon = { color: (theme) => theme.palette.button.main };
  const keyBoardArrowDown = { color: (theme) => theme.palette.background.filterColor };
  const divider = { width: "955px" };
  const addLocationTitle = {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "700",
    paddingLeft: "2px",
    fontSize: "14px",
    mb: 2
  };
  const addLocationTextfield = {
    maxWidth: { lg: "314px", md: "50px", sm: "50px" },
    marginRight: "auto",
    width: "88%",
    mb: 2
  };
  const locationList = {
    bgcolor: (theme) => theme.palette.background.default,
    paddingTop: "0px",
    paddingBottom: "0px"
  };
  const activeChip = {
    height: "21px",
    width: "80px",
    backgroundColor: (theme) => theme.palette.success.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    paddingTop: "3px",
    paddingBottom: "0.2px"
  };
  const inactiveChip = {
    height: "21px",
    width: "80px",
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.main,
    border: 1,
    borderColor: (theme) => theme.palette.error.main,
    paddingTop: "3px",
    paddingBottom: "0.2px"
  };
  const locationListPaper = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    backgroundColor,
    borderRadius: "8px"
  };
  const checkBoxStyleLocation = {
    color: "#D0D1D6",
    paddingTop: "0px !important",
    "&.Mui-checked": {
      color: "#D0D1D6"
    },
    ".MuiTouchRipple-root": {
      paddingTop: "0px !important"
    }
  };
  const userLocationList = {
    bgcolor: (theme) => theme.palette.background.default,
    paddingTop: "0px",
    paddingBottom: "0px"
  };
  const userAddress = {
    marginLeft: "50px",
    fontWeight: "500",
    fontSize: "13px",
    color: (theme) => theme.palette.info.greyText
  };
  const tableHead = { fontWeight: "700", fontSize: "14px", color: (theme) => theme.palette.header.titleColor };
  const tableContent = { fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.info.greyText };
  const locationListButton = {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.1)",
    padding: "18px 24px"
  };
  const selectionLocationItem = {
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

  return {
    locationHeaderAdd,
    locationHeader,
    locationDetailTitle,
    checkBoxStyleLocation,
    userHeaderContent,
    locationDetailData,
    borderBottomStyle07Solid,
    flexEnd,
    backGroundColorTheme,
    addNewButton,
    userDialogPaper,
    locationsMetaData,
    paddingRight8Px,
    fontBold,
    userDetailsHeader,
    profileImageStyle,
    userHeaderBoxContent,
    activeCheckBox,
    userHeaderBoxContentPadding,
    listItemButton,
    closeButton,
    dialogActions,
    cancelButton,
    proceedButton,
    inActiveCheckBox,
    subHeaderBox,
    subHeaderTextField,
    subHeaderButtonBox,
    inActiveUsersButton,
    activeUsersButton,
    tuneIcon,
    keyBoardArrowDown,
    divider,
    userHeaderBoxInfo,
    userHeaderBoxSubInfo,
    userHeaderDataLabel,
    addLocationButton,
    addLocationTitle,
    addLocationTextfield,
    locationList,
    locationListPaper,
    dataGridHeightWidth,
    userLocationList,
    userAddress,
    tableHead,
    tableContent,
    activeChip,
    inactiveChip,
    locationListButton,
    selectionLocationItem,
    addNewLocationText
  };
};

export default UserStyles;

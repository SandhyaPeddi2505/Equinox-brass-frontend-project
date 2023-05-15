const UserStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;
  const paddingRight8Px = { paddingRight: "8px" };
  const fontBold = { fontWeight: "bold" };

  const borderBottomStyle07Solid = {
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
  };

  const listItemButton = {
    borderBottomStyle07Solid,
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    }
  };

  const locationHeader = {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "700",
    paddingLeft: "24px",
    fontSize: "14px",
    marginTop: "15px",
    marginLeft: "10px"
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
    marginRight: "16px"
  };
  const locationDetailData = {
    color: "#44455D",
    fontWeight: "700",
    fontSize: "14px"
  };
  const userLocationListItems = {
    borderColor,
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main
  };

  const flexEnd = {
    alignContent: "flex-end"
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
    marginTop: "40px"
  };

  const userDialogPaper = {
    padding: "24px",
    height: "100%",
    backgroundColor
  };

  const locationsMetaData = {
    display: "flex",
    marginBottom: "12px"
  };

  const userDetailsHeader = {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor
  };

  const profileImageStyle = {
    width: "55px",
    marginRight: "12px"
  };

  const userHeaderBoxContent = {
    display: "flex",
    justifyContent: "space-between"
  };

  const userHeaderBoxContentPadding = {
    m: 2 
  };

  const activeCheckBox = { color: (theme) => theme.palette.primary.checkBoxColor };

  const inActiveCheckBox = { color: (theme) => theme.palette.primary.checkBoxInActive };

  const closeButton = { color: (theme) => theme.palette.secondary.main, mt: 2, mr: 1 };

  const dialogActions = {
    display: "flex",
    justifyContent: "end",
    mr: 2
  };

  const cancelButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    bordercolor: (theme) => theme.palette.button.main
  };

  const proceedButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText
  };

  return {
    locationHeader,
    locationDetailTitle,
    userHeaderContent,
    locationDetailData,
    userLocationListItems,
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
    proceedButton
  };
};

export default UserStyles;

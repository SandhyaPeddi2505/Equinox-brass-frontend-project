const ServiceStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;

  const servicePaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between"
  };
  const profileTitle = {
    fontWeight: "400",
    fontSize: "12px",
    color: "#84858F"
  };
  const profileContent = {
    fontWeight: "600",
    fontSize: "12px",
    color: (theme) => theme.palette.header.groupText
  };
  const parentBoxList = {
    width: "30%",
    marginRight: "24px"
  };

  const parentBoxMeta = {
    width: "70%",
    marginRight: "24px"
  };

  const listItemParentBox = {
    display: "flex",
    justifyContent: "space-between",
    paddingBottom: "12px",
    padding: (theme) => theme.spacing(1, 4)
  };

  const listHeaderTypograph = {
    color,
    fontWeight: "bold",
    paddingLeft: "12px"
  };

  const serviceListHeaderCountBadge = {
    color,
    marginRight: "12px"
  };

  const serviceAutoComplete = {
    maxWidth: "100%",
    width: "100%",
    marginTop: "12px",
    padding: (theme) => theme.spacing(1, 2)
  };

  const serviceList = {
    justifyContent: "space-around",
    bgcolor: (theme) => theme.palette.background.default,
    height: "100%",
    overflow: "auto"
  };

  const serviceListItem = {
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
      margin: "auto"
    }
  };

  const listItemButton = {
    "&:hover": {
      bgcolor: "transparent",
      cursor: "pointer"
    }
  };

  const addServiceButton = {
    borderColor,
    borderRadius: "4px",
    border: 1,
    bgcolor,
    color,
    borderWidth: "1px",
    width: "90%",
    alignSelf: "center",
    padding: (theme) => theme.spacing(1, 2),
    marginTop: "10px",
    marginBottom: "10px",
    textTransform: "capitalize"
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
  return {
    servicePaper,
    stepperTitle,
    listItemParentBox,
    listHeaderTypograph,
    serviceListHeaderCountBadge,
    serviceList,
    serviceAutoComplete,
    serviceListItem,
    listItemButton,
    addServiceButton,
    parentBoxList,
    parentBoxMeta,
    selectedServiceListItemButton,
    tabStyle,
    serviceGroupTab,
    profileTitle,
    profileContent
  };
};

export default ServiceStyles;

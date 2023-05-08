const ServiceStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;
  const paddingRight8Px = { paddingRight: "8px" };
  const fontBold = { fontWeight: "bold" };

  const servicePaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    padding: (theme) => theme.spacing(2, 2),
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between"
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
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    paddingBottom: "12px"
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
    marginTop: "12px"
  };

  const serviceList = {
    justifyContent: "space-around",
    bgcolor: (theme) => theme.palette.background.paper,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    height: "100%",
    overflow: "auto"
  };

  const serviceListItem = {
    borderColor,
    bgcolor,
    color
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
    width: "100%"
  };

  const checkBoxRadioLabel = {
    fontWeight: "400",
    alignItems: "center",
    size: "12px",
    lineHeight: "16px",
    marginTop: "5px",
    textEdge: "cap"
  };
  const checkBoxRadioListTitle = {
    fontWeight: "700",
    alignItems: "center",
    size: "13px",
    lineHeight: "16px"
  };

  const serviceGroupDialogButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    margin: "auto",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };

  const activeServiceGroup = {
    minWidth: "40px",
    border: 1,
    borderColor: (theme) => theme.palette.primary.main,
    borderRadius: "4px",
    marginRight: "8px",
    bgcolor: (theme) => theme.palette.button.active
  };

  const deactiveServiceGroup = {
    minWidth: "40px",
    border: 1,
    borderColor:(theme) => theme.palette.button.active,
    borderRadius: "4px",
    marginRight: "8px",
    bgcolor: (theme) => theme.palette.button.contrastText
  };


  return {
    servicePaper,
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
    checkBoxRadioLabel,
    checkBoxRadioListTitle,
    serviceGroupDialogButton,
    activeServiceGroup,
    deactiveServiceGroup
  };
};

export default ServiceStyles;

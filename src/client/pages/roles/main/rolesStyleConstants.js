const RolesStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;

  const rolesPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "100%",
    maxHeight: "500px"
  };

  const rolesBox = {
    display: "flex",
    justifyContent: "space-between",
    paddingBottom: "8px",
    marginTop: "15px"
  };

  const rolesTypography = {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "bold",
    paddingLeft: "24px"
  };

  const rolesTextField = {
    marginLeft: "20px",
    maxWidth: { lg: "314px", md: "50px", sm: "50px" },
    marginRight: "auto",
    marginTop: "8px",
    width: "88%"
  };

  const rolesPaperGrid = {
    padding: "24px",
    maxHeight: "500px",
    overflowY: "auto",
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };

  const badgeStyle = {
    color: (theme) => theme.palette.secondary.grey,
    marginRight: "18px",
    marginTop: "4px",
    fontWeight: "400",
    fontSize: "12px"
  };
  const listButtonStyle = {
    marginLeft: "10px",
    width: "257px",
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    }
  };

  const assignPermissionLbl = {
    fontWeight: "500",
    fontSize: "14px",
    color: (theme) => theme.palette.header.titleColor,
    mt: 4,
    mb: 1
  };
  const assignPermissionAtleastOne = { color: (theme) => theme.palette.error.main, fontSize: "11px" };

  const assignPermissionAtleastLbl = {
    fontWeight: "400",
    fontSize: "12px",
    color: "rgba(68, 69, 93, 0.4)"
  };
  const divider = { borderBottomWidth: 1, width: "720px", margin: "0 16px" };
  const subTitle = { fontWeight: "700", fontSize: "14px", mb: 0.2, color: (theme) => theme.palette.header.titleColor };
  const subTitleDesc = { fontWeight: "500", fontSize: "12px", color: (theme) => theme.palette.info.greyText };
  const description = { fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.info.greyText };
  const cancelButton = {
    color: (theme) => theme.palette.button.main,
    borderColor: (theme) => theme.palette.button.main,
    "&:hover": {
      borderColor: (theme) => theme.palette.button.main
    },
    padding: "8px 28px",
    textTransform: "capitalize"
  };

  const saveButton = {
    ml: 2,
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    textTransform: "capitalize",
    padding: "8px 28px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };

  const dialogSize = { width: "700px", margin: "auto" };
  const dialogBorder = { border: "1px solid #EEE", m: 3 };
  const dialogTitle = { fontSize: "14px", fontWeight: "bold", color: (theme) => theme.palette.header.titleColor };
  const listNoData = { fontWeight: "bold", ml: "15px", p: 2, textAlign: "center" };
  const dialogClose = { color: (theme) => theme.palette.secondary.main, float: "right", mt: 0.5 };
  const dialogDivider = { ml: 2, mr: 2, mb: 1 };
  const cancelRoleButton = {
    borderColor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.main,
    border: 1,
    mt: 4,
    mb: 3,
    pl: 3,
    pr: 3,
    textTransform: "capitalize"
  };
  const addRoleButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    mt: 4,
    mb: 3,
    pl: 3,
    pr: 3,
    textTransform: "capitalize"
  };
  const deleteLocationIcon = {
    "&:hover": {
      backgroundColor: "transparent"
    }
  };
  return {
    rolesPaper,
    rolesBox,
    rolesTypography,
    rolesTextField,

    rolesPaperGrid,
    badgeStyle,
    listButtonStyle,
    assignPermissionLbl,
    assignPermissionAtleastLbl,
    subTitle,
    description,
    cancelButton,
    saveButton,
    listNoData,
    dialogSize,
    dialogBorder,
    dialogTitle,
    dialogClose,
    dialogDivider,
    assignPermissionAtleastOne,
    cancelRoleButton,
    addRoleButton,
    deleteLocationIcon,
    subTitleDesc
  };
};

export default RolesStyles;

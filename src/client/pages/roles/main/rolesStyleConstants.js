const RolesStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;

  const rolesPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "100%",
    maxHeight: "500px",
    borderRadius: "8px",
    overflowY: "auto"
  };

  const rolesBox = {
    display: "flex",
    justifyContent: "space-between",
    margin: "24px"
  };

  const rolesTypography = {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "700"
  };

  const rolesTextFieldBox = {
    display: "flex",
    justifyContent: "space-between",
    marginLeft: "24px",
    marginRight: "24px",
    marginBottom: "16px"
  };

  const rolesPaperGrid = {
    padding: "24px",
    height: "100%",
    maxHeight: "500px",
    overflowY: "auto",
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    borderRadius: "8px"
  };

  const badgeStyle = {
    color: (theme) => theme.palette.secondary.grey,
    fontWeight: "400",
    fontSize: "12px"
  };
  const listButtonStyle = {
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    }
  };
  const listStyle = {
    bgcolor: (theme) => theme.palette.background.default,
    paddingTop: "0px",
    paddingBottom: "0px"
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
  const divider = { borderBottomWidth: 1 };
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
  const dialogBorder = { border: "1px solid #EEE", borderRadius: "8px", m: 3 };
  const dialogTitle = { fontSize: "14px", fontWeight: "bold", color: (theme) => theme.palette.header.titleColor };
  const dialogTitleAddRole = {
    fontSize: "14px",
    fontWeight: "bold",
    color: (theme) => theme.palette.header.titleColor,
    borderRadius: "8px"
  };
  const listNoData = { fontWeight: "bold", ml: "15px", p: 2, textAlign: "center" };
  const dialogClose = { color: (theme) => theme.palette.secondary.main, float: "right" };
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
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize"
  };
  const deleteLocationIcon = {
    "&:hover": {
      backgroundColor: "transparent"
    }
  };
  const dialogBackground = { backgroundColor: (theme) => theme.palette.primary.contrastText };
  const dialogActionBox = { display: "flex", justifyContent: "center !important", gap: "13px" };
  return {
    backgroundColor,
    rolesPaper,
    rolesBox,
    rolesTypography,
    rolesTextFieldBox,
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
    subTitleDesc,
    listStyle,
    dialogBackground,
    dialogActionBox,
    dialogTitleAddRole
  };
};

export default RolesStyles;

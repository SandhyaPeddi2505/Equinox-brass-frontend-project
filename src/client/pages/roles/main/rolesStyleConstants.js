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
    marginTop: "12px",
    width: "88%"
  };

  const rolesList = {
    display: "flex",
    justifyContent: "space-around",
    marginLeft: "19px",
    width: "294px",
    height: "60px",
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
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

  const assignPermissionAtleastLbl = {
    fontWeight: "400",
    fontSize: "12px",
    color: "rgba(68, 69, 93, 0.4)"
  };
  const divider = { borderBottomWidth: 1, width: "720px", margin: "0 16px" };
  const subTitle = { fontWeight: "700", fontSize: "14px", mb: 1.5, color: (theme) => theme.palette.header.titleColor };
  const description = { fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.info.greyText };
  const cancelButton = {
    color: (theme) => theme.palette.button.main,
    borderColor: (theme) => theme.palette.button.main,
    "&:hover": {
      borderColor: (theme) => theme.palette.button.main
    }
  };
  const saveButton = {
    ml: 2,

    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };
  const listNoData = { fontWeight: "bold", ml: "15px", p: 2, textAlign: "center" };
  return {
    rolesPaper,
    rolesBox,
    rolesTypography,
    rolesTextField,
    rolesList,
    rolesPaperGrid,
    badgeStyle,
    listButtonStyle,
    assignPermissionLbl,
    assignPermissionAtleastLbl,
    subTitle,
    description,
    cancelButton,
    saveButton,
    listNoData
  };
};

export default RolesStyles;

const RolesStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;

  const rolesPaper = {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "100%",
    maxHeight: "500px",
    overflowY: "auto"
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
    marginLeft: "15px",
    maxWidth: { lg: "314px", md: "50px", sm: "50px" },
    marginRight: "auto",
    marginTop: "12px"
  };

  const rolesList = {
    display: "flex",
    justifyContent: "space-around",
    marginLeft: "20px",
    width: "300px",
    height: "60px",
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
  };

  const rolesPaperGrid = {
    padding: "24px",
    height: "100%",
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
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    }
  };

  const assignPermissionLbl = { fontWeight: "bold", marginBottom: "5px", marginTop: "24px" };

  const assignPermissionAtleastLbl = {
    fontWeight: "400",
    fontSize: "12px",
    color: "rgba(68, 69, 93, 0.4)"
  };

  const divider = { borderBottomWidth: 1, width: "720px", margin: "0 16px" };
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
    assignPermissionAtleastLbl
  };
};

export default RolesStyles;

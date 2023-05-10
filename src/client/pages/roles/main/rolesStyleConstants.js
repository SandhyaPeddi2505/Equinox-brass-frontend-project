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
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    paddingBottom: "12px"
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
    bgcolor: (theme) => theme.palette.background.paper,
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
  };

  const rolesPaperGrid = {
    padding: "24px",
    height: "100%",
    maxHeight: "500px",
    overflowY: "auto",
    backgroundColor: (theme) => theme.palette.primary.contrastText
  };

  return {
    rolesPaper,
    rolesBox,
    rolesTypography,
    rolesTextField,
    rolesList,
    rolesPaperGrid
  };
};

export default RolesStyles;
